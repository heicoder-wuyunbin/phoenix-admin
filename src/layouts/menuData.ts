import type { MenuDataItem } from '@ant-design/pro-components';

/** 侧边栏菜单配置 */
export const menuData: MenuDataItem[] = [
  {
    path: '/',
    name: '工作台',
    icon: 'DashboardOutlined',
  },
  {
    path: '/goods',
    name: '商品管理',
    icon: 'ShoppingOutlined',
    children: [
      { path: '/goods/list', name: '商品列表' },
      { path: '/goods/category', name: '商品分类' },
      { path: '/goods/brand', name: '品牌管理' },
    ],
  },
  {
    path: '/order',
    name: '订单管理',
    icon: 'FileTextOutlined',
    children: [
      { path: '/order/list', name: '订单列表' },
      { path: '/order/collection', name: '收款单' },
      { path: '/order/refundment', name: '退款单' },
    ],
  },
  {
    path: '/member',
    name: '会员管理',
    icon: 'TeamOutlined',
    children: [
      { path: '/member/list', name: '会员列表' },
      { path: '/member/group', name: '会员组' },
      { path: '/member/seller', name: '商家管理' },
    ],
  },
  {
    path: '/system',
    name: '系统设置',
    icon: 'SettingOutlined',
    children: [
      { path: '/system/config', name: '基础设置' },
      { path: '/system/admin', name: '管理员管理' },
      { path: '/system/role', name: '角色权限' },
    ],
  },
];
