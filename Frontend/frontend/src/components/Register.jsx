import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setCredentials } from '../redux/authSlice';
import {Link} from "react-router-dom";
import { register, login } from '../services/api';

function Register() {
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(formData);
      const response = await login({ username: formData.username, password: formData.password });
      dispatch(setCredentials({
        user: { username: formData.username, email: formData.email },
        accessToken: response.data.access,
        refreshToken: response.data.refresh,
      }));
      localStorage.setItem('accessToken', response.data.access);
      localStorage.setItem('refreshToken', response.data.refresh);
      navigate('/home');
    } catch (err) {
      console.error("Registration/Login error:", err.response?.data || err.message);
      setError('Registration failed.');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-blue-950 bg-[length:200%_200%] animate-gradient-shift">
      <div className="bg-white/15 backdrop-blur-xl p-10 rounded-3xl shadow-2xl w-full max-w-md border border-white/30 transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,255,255,0.2)]">
        <h2 className="text-4xl font-extrabold mb-8 text-center text-transparent bg-clip-text bg-gradient-to-r from-white/95 to-blue-300/95 tracking-tighter drop-shadow-xl font-[Inter] transition-all duration-500 hover:drop-shadow-2xl hover:scale-105">
          Register
        </h2>
        {error && (
          <p className="text-red-300 mb-5 text-sm text-center bg-red-500/20 p-3 rounded-lg">
            {error}
          </p>
        )}
        <form onSubmit={handleSubmit}>
          <div className="mb-5">
            <label className="block text-white/90 text-sm font-medium mb-2 font-[Inter]">
              Username
            </label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              className="w-full p-3 bg-white/15 border border-white/20 text-white placeholder-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/60 transition font-[Inter]"
              required
            />
          </div>
          <div className="mb-5">
            <label className="block text-white/90 text-sm font-medium mb-2 font-[Inter]">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-3 bg-white/15 border border-white/20 text-white placeholder-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/60 transition font-[Inter]"
              required
            />
          </div>
          <div className="mb-6">
            <label className="block text-white/90 text-sm font-medium mb-2 font-[Inter]">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full p-3 bg-white/15 border border-white/20 text-white placeholder-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/60 transition font-[Inter]"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-800 to-gray-800 text-white px-6 py-3 rounded-xl hover:from-blue-900 hover:to-gray-900 focus:outline-none focus:ring-2 focus:ring-white/60 focus:ring-offset-2 focus:ring-offset-transparent transition-all duration-300 font-semibold hover:scale-105 font-[Inter]"
          >
            Register
          </button>
        </form>
        <p className="mt-6 text-center text-white/80 text-sm font-[Inter]">
          Already have an account?{' '}
          <Link
            to="/login"
            className="text-white font-medium hover:text-blue-300 transition-all duration-300 hover:scale-105"
          >
            Go to Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;