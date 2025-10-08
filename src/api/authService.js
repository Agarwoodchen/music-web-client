import axios from 'axios';
import config from './config';

const apiClient = axios.create({
  baseURL: config.API_BASE_URL,
  headers: { 'Content-Type': 'application/json' }
});

// 用户登录 API
export const loginApi = async (email, password) => {
  try {
    const response = await apiClient.post('/user/client/login', { email, password });

    // 后端返回 { message: "登录成功", token }
    return {
      success: true,
      token: response.data.token,
      message: response.data.message
    };
  } catch (error) {
    console.error('Login API Error:', error);

    return {
      success: false,
      message: error.response?.data?.error || '登录失败'
    };
  }
};
