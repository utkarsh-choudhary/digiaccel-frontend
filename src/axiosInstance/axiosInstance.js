import axios from 'axios';
import { toast } from 'react-hot-toast';

const apiInstance = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL || 'http://localhost:3000/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

apiInstance.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Add response interceptor
apiInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // Clear all auth-related data
            localStorage.removeItem('token');
            localStorage.removeItem('email');
            localStorage.removeItem('userLimits');
            
            // Show error message
            toast.error("Your session has expired. Please login again.");
            
            // Redirect to login page
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export default apiInstance;