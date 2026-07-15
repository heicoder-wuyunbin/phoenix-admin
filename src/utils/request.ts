import axios from 'axios';
import { message } from 'antd';
import { getToken } from './auth';
import type { Result } from '@/types';

const request = axios.create({
  baseURL: '/api',
  timeout: 10000,
});

// 请求拦截器：自动附加 Token
request.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// 响应拦截器：统一错误处理
request.interceptors.response.use(
  (response) => {
    const res = response.data as Result<unknown>;
    if (res.code !== 0 && res.code !== 200) {
      message.error(res.message || '请求失败');
      return Promise.reject(new Error(res.message));
    }
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      // TODO: 正式上线后恢复 token 清除和登录跳转
      message.error('请求未授权，请确认后端服务已启动');
    } else {
      message.error(error.message || '网络错误');
    }
    return Promise.reject(error);
  },
);

export default request;
