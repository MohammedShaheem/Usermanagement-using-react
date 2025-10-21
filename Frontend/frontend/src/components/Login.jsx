import { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setCredentials } from '../redux/authSlice';
import { login, getProfile } from '../services/api';
import { Link } from 'react-router-dom';

function Login() {

  const [formData, setFormData] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await login(formData);
      const accessToken = response.data.access;
      const refreshToken = response.data.refresh;

      localStorage.setItem('accessToken', accessToken);
      localStorage.setItem('refreshToken', refreshToken);
      const profileResponse = await getProfile();
    


      const isAdmin = profileResponse.data.is_staff || profileResponse.data.is_superuser;
      dispatch(setCredentials({
        user: { username: profileResponse.data.username, email: profileResponse.data.email },
        accessToken,
        refreshToken,
        isAdmin: profileResponse.data.is_staff || profileResponse.data.is_superuser,
      }));
      console.log("isAdmin:", profileResponse.data.is_staff || profileResponse.data.is_superuser);
      console.log("reaching navigate to admin users");

      if(isAdmin){
        navigate("/admin/users")
      }else{
        navigate("/home")
      }
    } catch (err) {
      if (err.response?.status === 401 && err.response?.config?.url.includes('profile')) {
        setError('Failed to fetch profile. Please try logging in again.');
      } else {
        setError(err.response?.data?.error || 'Invalid username or password');
      }
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-blue-900">
      <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-xl w-full max-w-md border border-white/20">
        <h2 className="text-3xl font-bold mb-6 text-center text-white">Sign In</h2>
        {error && <p className="text-red-300 mb-5 text-sm text-center bg-red-500/20 p-3 rounded-lg">{error}</p>}
        <form onSubmit={handleSubmit}>
          <div className="mb-5">
            <label className="block text-white/90 text-sm font-medium mb-2">Username</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              className="w-full p-3 bg-white/10 border border-white/20 text-white placeholder-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/50 transition"
              required
            />
          </div>
          <div className="mb-6">
            <label className="block text-white/90 text-sm font-medium mb-2">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full p-3 bg-white/10 border border-white/20 text-white placeholder-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/50 transition"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-700 to-gray-700 text-white p-3 rounded-lg hover:from-blue-800 hover:to-gray-800 focus:outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-transparent transition font-medium"
          >
            Sign In
          </button>
        </form>
        <p className="mt-6 text-center text-white/80 text-sm">
          Don't have an account?{' '}
          <Link to="/register" className="text-white font-medium hover:text-blue-300 transition">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;