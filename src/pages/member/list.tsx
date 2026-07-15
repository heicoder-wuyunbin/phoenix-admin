import { Tag } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { Button } from 'antd';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import type { ProColumns } from '@ant-design/pro-components';
import type { Member } from '@/types';

// TODO: 对接后端 API
const mockMembers: Member[] = [
  {
    id: 1, username: '张三', email: 'zhangsan@example.com', mobile: '13800138001',
    groupId: 1, groupName: '普通会员', balance: 500.00, point: 200, status: 1, createTime: '2026-06-01',
  },
  {
    id: 2, username: '李四', email: 'lisi@example.com', mobile: '13800138002',
    groupId: 2, groupName: 'VIP会员', balance: 1200.00, point: 800, status: 1, createTime: '2026-06-15',
  },
  {
    id: 3, username: '王五', email: 'wangwu@example.com', mobile: '13800138003',
    groupId: 1, groupName: '普通会员', balance: 0, point: 50, status: 0, createTime: '2026-07-01',
  },
];

const columns: ProColumns<Member>[] = [
  { title: 'ID', dataIndex: 'id', width: 60, search: false },
  { title: '用户名', dataIndex: 'username', width: 120 },
  { title: '邮箱', dataIndex: 'email', width: 200, search: false },
  { title: '手机', dataIndex: 'mobile', width: 140, search: false },
  { title: '会员组', dataIndex: 'groupName', width: 100, search: false },
  { title: '余额', dataIndex: 'balance', width: 100, search: false, render: (_, r) => `¥${r.balance.toFixed(2)}` },
  { title: '积分', dataIndex: 'point', width: 80, search: false },
  {
    title: '状态', dataIndex: 'status', width: 80,
    render: (_, r) => <Tag color={r.status === 1 ? 'green' : 'red'}>{r.status === 1 ? '正常' : '禁用'}</Tag>,
  },
  { title: '注册时间', dataIndex: 'createTime', width: 120, search: false },
  {
    title: '操作', width: 120, search: false,
    render: () => <a>编辑</a>,
  },
];

export default function MemberListPage() {
  return (
    <PageContainer>
      <ProTable<Member>
        columns={columns}
        request={async (params) => ({
          data: mockMembers.filter((m) => !params.username || m.username.includes(params.username)),
          total: mockMembers.length,
          success: true,
        })}
        rowKey="id"
        search={{ labelWidth: 'auto' }}
        pagination={{ pageSize: 10 }}
        toolBarRender={() => [
          <Button key="add" type="primary" icon={<PlusOutlined />}>
            新增会员
          </Button>,
        ]}
      />
    </PageContainer>
  );
}
