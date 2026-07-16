import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ConfigProvider } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import BasicLayout from '@/layouts/BasicLayout';
import LoginPage from '@/pages/login';
import DashboardPage from '@/pages/dashboard';
import GoodsListPage from '@/pages/goods/list';
import GoodsAddPage from '@/pages/goods/add';
import CategoryPage from '@/pages/goods/category';
import OrderListPage from '@/pages/order/list';
import MemberListPage from '@/pages/member/list';
import AdminListPage from '@/pages/system/admin';

function App() {
  return (
    <ConfigProvider locale={zhCN}>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/" element={<BasicLayout />}>
            <Route index element={<DashboardPage />} />
            <Route path="goods/list" element={<GoodsListPage />} />
            <Route path="goods/add" element={<GoodsAddPage />} />
            <Route path="goods/category" element={<CategoryPage />} />
            <Route path="order/list" element={<OrderListPage />} />
            <Route path="member/list" element={<MemberListPage />} />
            <Route path="system/admin" element={<AdminListPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ConfigProvider>
  );
}

export default App;
