import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Form, Input, Button, message } from 'antd';
import { UserOutlined, LockOutlined, SafetyCertificateOutlined } from '@ant-design/icons';
import { login } from '@/services/auth';

export default function LoginPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const onFinish = async (values: { username: string; password: string }) => {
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
    <div style={styles.container}>
      <div style={styles.card}>
        {/* 左侧品牌展示区 */}
        <div style={styles.brandSection}>
          <div style={styles.brandContent}>
            <div style={styles.logo}>
              <SafetyCertificateOutlined style={{ fontSize: 48, color: '#fff' }} />
            </div>
            <h1 style={styles.brandTitle}>Phoenix Admin</h1>
            <p style={styles.brandDesc}>Phoenix 电商管理后台</p>
            <div style={styles.brandFeatures}>
              <div style={styles.featureItem}>
                <span style={styles.featureDot} />
                商品管理
              </div>
              <div style={styles.featureItem}>
                <span style={styles.featureDot} />
                订单管理
              </div>
              <div style={styles.featureItem}>
                <span style={styles.featureDot} />
                会员管理
              </div>
              <div style={styles.featureItem}>
                <span style={styles.featureDot} />
                数据统计
              </div>
            </div>
          </div>
        </div>

        {/* 右侧登录表单区 */}
        <div style={styles.formSection}>
          <div style={styles.formWrapper}>
            <h2 style={styles.formTitle}>欢迎登录</h2>
            <p style={styles.formSubtitle}>请输入您的管理员账号</p>
            <Form onFinish={onFinish} size="large" style={{ marginTop: 32 }}>
              <Form.Item name="username" rules={[{ required: true, message: '请输入用户名' }]}>
                <Input prefix={<UserOutlined style={{ color: '#bfbfbf' }} />} placeholder="用户名" />
              </Form.Item>
              <Form.Item name="password" rules={[{ required: true, message: '请输入密码' }]}>
                <Input.Password prefix={<LockOutlined style={{ color: '#bfbfbf' }} />} placeholder="密码" />
              </Form.Item>
              <Form.Item style={{ marginTop: 40 }}>
                <Button type="primary" htmlType="submit" loading={loading} block>
                  登 录
                </Button>
              </Form.Item>
            </Form>
          </div>
        </div>
      </div>

      <div style={styles.footer}>
        Phoenix Admin &copy; 2026
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  },
  card: {
    display: 'flex',
    width: 860,
    minHeight: 480,
    borderRadius: 12,
    overflow: 'hidden',
    boxShadow: '0 24px 80px rgba(0, 0, 0, 0.2)',
  },
  brandSection: {
    flex: '0 0 380px',
    background: 'linear-gradient(180deg, #1677ff 0%, #0958d9 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 48,
  },
  brandContent: {
    textAlign: 'center',
    color: '#fff',
  },
  logo: {
    width: 80,
    height: 80,
    borderRadius: 20,
    background: 'rgba(255, 255, 255, 0.15)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 24px',
  },
  brandTitle: {
    fontSize: 28,
    fontWeight: 700,
    color: '#fff',
    margin: '0 0 8px',
    letterSpacing: 1,
  },
  brandDesc: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.75)',
    margin: '0 0 40px',
  },
  brandFeatures: {
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
    alignItems: 'flex-start',
    paddingLeft: 40,
  },
  featureItem: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.85)',
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  featureDot: {
    width: 6,
    height: 6,
    borderRadius: '50%',
    background: 'rgba(255, 255, 255, 0.6)',
    display: 'inline-block',
  },
  formSection: {
    flex: 1,
    background: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 48,
  },
  formWrapper: {
    width: '100%',
    maxWidth: 320,
  },
  formTitle: {
    fontSize: 24,
    fontWeight: 600,
    color: '#1a1a1a',
    margin: '0 0 8px',
  },
  formSubtitle: {
    fontSize: 14,
    color: '#999',
    margin: 0,
  },
  footer: {
    position: 'absolute',
    bottom: 24,
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 13,
  },
};