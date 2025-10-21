import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { getProfile, updateProfile } from "../services/api";
import { setCredentials } from "../redux/authSlice";

export default function Profile() {
  const { user, accessToken,refreshToken  } = useSelector((state) => state.auth);
  const [profile, setProfile] = useState({ username: "", email: "", profile_image: null });
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch()

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await getProfile();
        setProfile(response.data);
      } catch (error) {
        setError("Failed to load profile");
      }
    };
    if (accessToken) fetchProfile();
  }, [accessToken]);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  const formData = new FormData();

  if (file) formData.append("profile_image", file);
  if (profile.username) formData.append("username", profile.username);
  if (profile.email) formData.append("email", profile.email);

  try {
    const response = await updateProfile(formData);
    setProfile(response.data);
    setFile(null);

    const updatedUser = {
      username: response.data.username,
      email: response.data.email,
    };

    dispatch(setCredentials({
      user: updatedUser,
      accessToken,
      refreshToken,
      isAdmin: response.data.is_staff || response.data.is_superuser,
    }));
  } catch (error) {
    console.error("Update profile error:", error);
    setError("Failed to update profile");
  }
};


  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-blue-950">
      <div className="bg-white/15 backdrop-blur-xl p-10 rounded-3xl shadow-2xl w-full max-w-md border border-white/30">
        {profile.profile_image && (
          <img
            src={`http://127.0.0.1:8000${profile.profile_image}`}
            alt="Profile"
            className="w-24 h-24 object-cover rounded-full border border-white/30 mx-auto -mt-16 mb-6 shadow-lg"
          />
        )}
        <h2 className="text-4xl font-extrabold mb-8 text-center text-transparent bg-clip-text bg-gradient-to-r from-white/95 to-blue-300/95 tracking-tighter drop-shadow-xl font-[Inter]">
          Profile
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
              value={profile.username}
              onChange={(e) => setProfile({ ...profile, username: e.target.value })}
              className="w-full p-3 bg-white/10 border border-white/20 text-white placeholder-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/60 transition font-[Inter]"
            />
          </div>
          <div className="mb-5">
            <label className="block text-white/90 text-sm font-medium mb-2 font-[Inter]">
              Email
            </label>
            <input
              type="email"
              value={profile.email}
              onChange={(e) => setProfile({ ...profile, email: e.target.value })}
              className="w-full p-3 bg-white/15 border border-white/20 text-white placeholder-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/60 transition font-[Inter]"
            />
          </div>
          <div className="mb-6">
            <label className="block text-white/90 text-sm font-medium mb-2 font-[Inter]">
              Profile Image
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="w-full p-3 bg-white/15 border border-white/20 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-white/60 transition file:bg-gradient-to-r file:from-blue-800 file:to-gray-800 file:text-white file:border-none file:rounded-lg file:px-4 file:py-2 file:mr-3 hover:file:from-blue-900 hover:file:to-gray-900"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-800 to-gray-800 text-white px-6 py-3 rounded-xl hover:from-blue-900 hover:to-gray-900 focus:outline-none focus:ring-2 focus:ring-white/60 transition font-semibold hover:scale-105 font-[Inter]"
          >
            Update Profile
          </button>
        </form>
        <button
          onClick={() => navigate("/home")}
          className="w-full mt-4 bg-gradient-to-r from-gray-700 to-blue-700 text-white px-6 py-3 rounded-xl hover:from-gray-800 hover:to-blue-800 focus:outline-none focus:ring-2 focus:ring-white/60 transition font-semibold hover:scale-105 font-[Inter]"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}
