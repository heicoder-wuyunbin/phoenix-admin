import { Outlet, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { ProLayout } from '@ant-design/pro-components';
import { Dropdown } from 'antd';
import { LogoutOutlined, UserOutlined } from '@ant-design/icons';
import { useAuthStore } from '@/store/useAuthStore';
import { menuData } from './menuData';

export default function BasicLayout() {
  const navigate = useNavigate();
  const { userInfo, clearAuth, token } = useAuthStore();

  useEffect(() => {
    // 如果没有 token，跳转到登录页
    if (!token) {
      navigate('/login');
    }
  }, [token, navigate]);

  const handleLogout = () => {
    clearAuth();
    navigate('/login');
  };

  return (
    <ProLayout
      title="Phoenix Admin"
      logo={false}
      layout="mix"
      fixedHeader
      fixSiderbar
      menuDataRender={() => menuData}
      location={{ pathname: window.location.pathname }}
      menuItemRender={(item, dom) => (
        <a onClick={() => item.path && navigate(item.path)}>{dom}</a>
      )}
      avatarProps={{
        src: undefined,
        icon: <UserOutlined />,
        size: 'small',
        title: userInfo?.adminName || '管理员',
        render: (_props, dom) => (
          <Dropdown
            menu={{
              items: [
                {
                  key: 'logout',
                  icon: <LogoutOutlined />,
                  label: '退出登录',
                  onClick: handleLogout,
                },
              ],
            }}
          >
            {dom}
          </Dropdown>
        ),
      }}
    >
      <Outlet />
    </ProLayout>
  );
}
