import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Form, Input, Button, message } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { login } from '@/services/auth';
import { useAuthStore } from '@/store/useAuthStore';

export default function LoginPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const { setAuth } = useAuthStore();

  const onFinish = async (values: { username: string; password: string }) => {
    // 测试账号直接登录（不走后端）
    if (values.username === 'admin' && values.password === 'admin') {
      setAuth('test-token-admin', {
        id: 1,
        adminName: 'admin',
        roleId: 0,
        roleName: '超级管理员',
        email: 'admin@phoenix.com',
        lastLoginTime: new Date().toISOString(),
        lastLoginIp: '127.0.0.1',
      });
      message.success('登录成功（测试账号）');
      navigate('/');
      return;
    }

    setLoading(true);
    try {
      await login(values);
      message.success('登录成功');
      navigate('/');
    } catch {
      // 错误已由拦截器处理
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      }}
    >
      <div
        style={{
          width: 400,
          padding: 40,
          background: '#fff',
          borderRadius: 8,
          boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
        }}
      >
        <h1 style={{ textAlign: 'center', marginBottom: 8, fontSize: 24, color: '#1677ff' }}>
          Phoenix Admin
        </h1>
        <p style={{ textAlign: 'center', color: '#999', marginBottom: 32 }}>
          Phoenix 电商管理后台
        </p>
        <Form onFinish={onFinish} size="large">
          <Form.Item name="username" rules={[{ required: true, message: '请输入用户名' }]}>
            <Input prefix={<UserOutlined />} placeholder="用户名" />
          </Form.Item>
          <Form.Item name="password" rules={[{ required: true, message: '请输入密码' }]}>
            <Input.Password prefix={<LockOutlined />} placeholder="密码" />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" loading={loading} block>
              登 录
            </Button>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
}
