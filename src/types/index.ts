// 通用响应结构（对接后端 Result<T>）
export interface Result<T> {
  code: number;
  message: string;
  data: T;
}

// 分页响应
export interface PageResult<T> {
  records: T[];
  total: number;
}

// 管理员用户
export interface AdminUser {
  id: number;
  adminName: string;
  roleId: number;
  roleName: string;
  email: string;
  lastLoginTime: string;
  lastLoginIp: string;
}

// 商品
export interface Goods {
  id: number;
  name: string;
  categoryId: number;
  categoryName: string;
  brandId: number;
  brandName: string;
  price: number;
  store: number;
  status: number;
  createTime: string;
}

// 订单
export interface Order {
  id: number;
  orderNo: string;
  userId: number;
  username: string;
  orderAmount: number;
  status: number;
  payStatus: number;
  deliveryStatus: number;
  createTime: string;
}

// 会员
export interface Member {
  id: number;
  username: string;
  email: string;
  mobile: string;
  groupId: number;
  groupName: string;
  balance: number;
  point: number;
  status: number;
  createTime: string;
}
