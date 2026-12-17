import { useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router';
import useAuth from './UseAuth';


const axiosSecure = axios.create({
    baseURL: "https://medinhospital.vercel.app/"
});

const useAxiosSecure = () => {
    const navigate = useNavigate();
    // const{token} = use(AuthContext)
    const { logOut, token } = useAuth();
    // console.log("kmkvkxcvnjn", token)

    useEffect(() => {
        // Request Interceptor
        const requestInterceptor = axiosSecure.interceptors.request.use((config) => {
            // const token = localStorage.getItem('token');
            if (token) {
                config.headers.authorization = `Bearer ${token}`;
            }
            return config;
        }, (error) => {
            return Promise.reject(error);
        });

        // Response Interceptor
        const responseInterceptor = axiosSecure.interceptors.response.use((response) => {
            return response;
        }, async (error) => {
            const status = error.response ? error.response.status : null;
            if (status === 401 || status === 403) {
                // await logOut();
                // navigate('/loginPortal');
            }
            return Promise.reject(error);
        });

        return () => {
            axiosSecure.interceptors.request.eject(requestInterceptor);
            axiosSecure.interceptors.response.eject(responseInterceptor);
        };
    }, [navigate, logOut,token]);

    return axiosSecure;
};

export default useAxiosSecure;