import { Tag } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { Button } from 'antd';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import type { ProColumns } from '@ant-design/pro-components';
import type { AdminUser } from '@/types';

// TODO: 对接后端 API
const mockAdmins: AdminUser[] = [
  {
    id: 1, adminName: 'admin', roleId: 0, roleName: '超级管理员',
    email: 'admin@phoenix.com', lastLoginTime: '2026-07-14 10:00:00', lastLoginIp: '127.0.0.1',
  },
  {
    id: 2, adminName: 'editor', roleId: 1, roleName: '编辑员',
    email: 'editor@phoenix.com', lastLoginTime: '2026-07-13 15:30:00', lastLoginIp: '192.168.1.100',
  },
];

const columns: ProColumns<AdminUser>[] = [
  { title: 'ID', dataIndex: 'id', width: 60, search: false },
  { title: '管理员名称', dataIndex: 'adminName', width: 140 },
  { title: '角色', dataIndex: 'roleName', width: 120, search: false },
  { title: '邮箱', dataIndex: 'email', width: 200, search: false },
  { title: '最后登录时间', dataIndex: 'lastLoginTime', width: 180, search: false },
  { title: '最后登录IP', dataIndex: 'lastLoginIp', width: 140, search: false },
  {
    title: '操作', width: 150, search: false,
    render: (_, r) => (
      <span>
        <a style={{ marginRight: 8 }}>编辑</a>
        {r.id !== 1 && <a style={{ color: '#ff4d4f' }}>删除</a>}
      </span>
    ),
  },
];

export default function AdminListPage() {
  return (
    <PageContainer>
      <ProTable<AdminUser>
        columns={columns}
        request={async (params) => ({
          data: mockAdmins.filter((a) => !params.adminName || a.adminName.includes(params.adminName)),
          total: mockAdmins.length,
          success: true,
        })}
        rowKey="id"
        search={{ labelWidth: 'auto' }}
        pagination={{ pageSize: 10 }}
        toolBarRender={() => [
          <Button key="add" type="primary" icon={<PlusOutlined />}>
            新增管理员
          </Button>,
        ]}
      />
    </PageContainer>
  );
}
