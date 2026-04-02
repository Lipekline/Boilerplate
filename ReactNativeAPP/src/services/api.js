import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const api = axios.create({
  baseURL: 'https://n01.esplane.com.br',
  timeout: 15000,
});

// 🔹 Interceptor de request (token)
api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('@token');

  if (token) {
    config.headers.Authorization = token;
  }

  return config;
});

// 🔹 Interceptor de response (erro global)
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    return Promise.reject(
      error.response?.data || { message: 'Erro de conexão' }
    );
  }
);

export default api;
