import { useState, useEffect } from "react"
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { logout } from '../redux/authSlice'
import { getUsers, blockUser } from '../services/api'

export default function AdminUserList() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { accessToken } = useSelector((state) => state.auth);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await getUsers(search);
        setUsers(response.data);
      } catch (error) {
        setError('Failed to load users');
      }
    };
    if (accessToken) fetchUsers();
  }, [accessToken, search]);

  const handleSearch = (e) => {
    setSearch(e.target.value);
  };

  const handleBlockUnblock = async (userId, isActive) => {
    try {
      const response = await blockUser(userId, !isActive);
      setUsers(users.map(user =>
        user.id === userId ? { ...user, is_active: response.data.data.is_active } : user
      ));
    } catch (error) {
      setError(error.response?.data?.error || 'Failed to update user status');
    }
  };

  const handleLogout = () => {
    dispatch(logout())
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    navigate('/admin/login');
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-blue-950 bg-[length:200%_200%] animate-gradient-shift">
      <div className="bg-white/15 backdrop-blur-xl p-10 rounded-3xl shadow-2xl w-full max-w-4xl border border-white/30 transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,255,255,0.2)]">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-white/95 to-blue-300/95 tracking-tighter drop-shadow-xl font-[Inter] transition-all duration-500 hover:drop-shadow-2xl hover:scale-105">
            Admin Dashboard
          </h1>
          <button
            onClick={handleLogout}
            className="bg-gradient-to-r from-red-700 to-gray-700 text-white px-6 py-3 rounded-xl hover:from-red-800 hover:to-gray-800 focus:outline-none focus:ring-2 focus:ring-white/60 focus:ring-offset-2 focus:ring-offset-transparent transition-all duration-300 font-semibold hover:scale-105 font-[Inter]"
          >
            Logout
          </button>
        </div>
        <div className="mb-6">
          <input
            type="text"
            value={search}
            onChange={handleSearch}
            placeholder="Search by username or email..."
            className="w-full p-3 bg-white/15 border border-white/20 text-white placeholder-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/60 transition font-[Inter] text-sm"
          />
        </div>
        {error && error !== '' && (
          <p className="text-red-300 mb-5 text-sm text-center bg-red-500/20 p-3 rounded-lg font-[Inter]">
            {error}
          </p>
        )}
        <div className="overflow-x-auto rounded-lg">
          <table className="w-full text-white/90 font-[Inter] text-sm">
            <thead>
              <tr className="bg-white/10 text-left">
                <th className="p-4 font-semibold rounded-tl-lg">ID</th>
                <th className="p-4 font-semibold">Username</th>
                <th className="p-4 font-semibold">Email</th>
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4 font-semibold rounded-tr-lg">Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.id} className="border-b border-white/20 hover:bg-white/10 transition-all duration-200">
                  <td className="p-4">{user.id}</td>
                  <td className="p-4">{user.username}</td>
                  <td className="p-4">{user.email}</td>
                  <td className="p-4">{user.is_active ? 'Active' : 'Blocked'}</td>
                  <td className="p-4">
                    {user.is_superuser ? (
                    <span className="px-4 py-2 rounded-xl font-semibold font-[Inter] bg-gray-500 text-white opacity-70 cursor-not-allowed">
                        Superuser
                    </span>
                    ) : (
                    <button
                        onClick={() => handleBlockUnblock(user.id, user.is_active)}
                        className={`px-4 py-2 rounded-xl font-semibold font-[Inter] transition-all duration-300 hover:scale-105 text-white ${
                        user.is_active
                            ? 'bg-gradient-to-r from-red-700 to-gray-700 hover:from-red-800 hover:to-gray-800'
                            : 'bg-gradient-to-r from-green-700 to-gray-700 hover:from-green-800 hover:to-gray-800'
                        }`}
                    >
                        {user.is_active ? 'Block' : 'Unblock'}
                    </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}