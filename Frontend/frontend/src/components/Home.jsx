import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { logout } from '../redux/authSlice';
import { useEffect } from 'react';


function Home() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAdmin,user } = useSelector((state) => state.auth);
  
  const handleLogout = () => {
    dispatch(logout());
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    navigate('/login');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-blue-950 bg-[length:200%_200%] animate-gradient-shift">
      <div className="bg-white/15 backdrop-blur-xl p-10 rounded-3xl shadow-2xl w-full max-w-md border border-white/30 transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,255,255,0.2)]">
        <h1 className="text-5xl font-black mb-10 text-center text-transparent bg-clip-text bg-gradient-to-r from-white/95 to-blue-300/95 tracking-tighter drop-shadow-xl font-[Inter] transition-all duration-500 hover:drop-shadow-2xl hover:scale-110">
            {user?.username}
          </h1>
          <h1 className="text-5xl font-black mb-10 text-center text-transparent bg-clip-text bg-gradient-to-r from-white/95 to-blue-300/95 tracking-tighter drop-shadow-xl font-[Inter] transition-all duration-500 hover:drop-shadow-2xl hover:scale-110">
            Welcome to the Home Page
          </h1>
        <div className="flex justify-center space-x-6">
          <Link
            to="/profile"
            className="bg-gradient-to-r from-blue-800 to-gray-800 text-white px-6 py-3 rounded-xl hover:from-blue-900 hover:to-gray-900 focus:outline-none focus:ring-2 focus:ring-white/60 focus:ring-offset-2 focus:ring-offset-transparent transition-all duration-300 font-semibold hover:scale-105"
          >
            Go to Profile
          </Link>
          <button
            onClick={handleLogout}
            className="bg-gradient-to-r from-red-700 to-gray-700 text-white px-4 py-3 rounded-lg hover:from-red-800 hover:to-gray-800 focus:outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-transparent transition font-medium"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Home;