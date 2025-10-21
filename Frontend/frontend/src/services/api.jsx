import axios from 'axios'

const api = axios.create({
    baseURL: 'http://127.0.0.1:8000/api/',
});
//adding interceptor to include jwt token in requests
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('accessToken');
    const publicPaths = ['register', 'login'];
    //check if in the url there include any item from the publicpath array
    const isPublic = publicPaths.some(path => config.url.includes(path));
    if (token && !isPublic){
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const register = (data) => api.post('register/', data);
export const login =(data) => api.post('login/', data);
export const adminLogin = (data) => api.post('admin/login/',data);
export const getProfile = () => api.get('profile/');
export const updateProfile = (data) => api.put('profile/', data, {
    headers: {'Content-Type': 'multipart/form-data' },
});

export const getUsers = (search = '') => api.get(`admin/users/?search=${search}`);
export const blockUser = (userId,isActive) => api.put(`admin/users/${userId}/block`,{is_active:isActive});
export default api