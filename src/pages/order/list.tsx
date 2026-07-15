import { Tag } from 'antd';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import type { ProColumns } from '@ant-design/pro-components';
import type { Order } from '@/types';

// TODO: 对接后端 API
const mockOrders: Order[] = [
  {
    id: 1, orderNo: 'ORD20260710001', userId: 1, username: '张三',
    orderAmount: 299.00, status: 1, payStatus: 1, deliveryStatus: 0, createTime: '2026-07-10',
  },
  {
    id: 2, orderNo: 'ORD20260711002', userId: 2, username: '李四',
    orderAmount: 458.00, status: 2, payStatus: 1, deliveryStatus: 1, createTime: '2026-07-11',
  },
  {
    id: 3, orderNo: 'ORD20260712003', userId: 3, username: '王五',
    orderAmount: 159.00, status: 0, payStatus: 0, deliveryStatus: 0, createTime: '2026-07-12',
  },
];

const statusMap: Record<number, { text: string; color: string }> = {
  0: { text: '待付款', color: 'default' },
  1: { text: '待发货', color: 'processing' },
  2: { text: '已发货', color: 'warning' },
  3: { text: '已完成', color: 'success' },
  4: { text: '已取消', color: 'error' },
};

const columns: ProColumns<Order>[] = [
  { title: 'ID', dataIndex: 'id', width: 60, search: false },
  { title: '订单号', dataIndex: 'orderNo', width: 180 },
  { title: '会员', dataIndex: 'username', width: 100, search: false },
  { title: '金额', dataIndex: 'orderAmount', width: 100, search: false, render: (_, r) => `¥${r.orderAmount.toFixed(2)}` },
  {
    title: '状态', dataIndex: 'status', width: 100,
    render: (_, r) => {
      const s = statusMap[r.status] || { text: '未知', color: 'default' };
      return <Tag color={s.color}>{s.text}</Tag>;
    },
  },
  { title: '创建时间', dataIndex: 'createTime', width: 120, search: false },
  {
    title: '操作', width: 120, search: false,
    render: () => <a>查看</a>,
  },
];

export default function OrderListPage() {
  return (
    <PageContainer>
      <ProTable<Order>
        columns={columns}
        request={async (params) => ({
          data: mockOrders.filter((o) => !params.orderNo || o.orderNo.includes(params.orderNo)),
          total: mockOrders.length,
          success: true,
        })}
        rowKey="id"
        search={{ labelWidth: 'auto' }}
        pagination={{ pageSize: 10 }}
      />
    </PageContainer>
  );
}
