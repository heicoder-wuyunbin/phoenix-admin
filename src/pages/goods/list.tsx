import { Tag, Button } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import type { ProColumns, ActionType } from '@ant-design/pro-components';
import type { Goods } from '@/types';
import { useState, useRef } from 'react';
import GoodsAddModal from './components/GoodsAddModal';

// TODO: 对接后端 API
const mockGoods: Goods[] = [
  {
    id: 1, name: '测试商品A', categoryId: 1, categoryName: '电子产品',
    brandId: 1, brandName: '品牌A', price: 299.00, store: 100, status: 1, createTime: '2026-07-10',
  },
  {
    id: 2, name: '测试商品B', categoryId: 2, categoryName: '服装鞋帽',
    brandId: 2, brandName: '品牌B', price: 159.00, store: 50, status: 0, createTime: '2026-07-11',
  },
  {
    id: 3, name: '测试商品C', categoryId: 1, categoryName: '电子产品',
    brandId: 1, brandName: '品牌A', price: 599.00, store: 0, status: 1, createTime: '2026-07-12',
  },
];

const columns: ProColumns<Goods>[] = [
  { title: 'ID', dataIndex: 'id', width: 60, search: false },
  { title: '商品名称', dataIndex: 'name', ellipsis: true },
  { title: '分类', dataIndex: 'categoryName', width: 120, search: false },
  { title: '品牌', dataIndex: 'brandName', width: 100, search: false },
  { title: '价格', dataIndex: 'price', width: 100, search: false, render: (_, r) => `¥${r.price.toFixed(2)}` },
  { title: '库存', dataIndex: 'store', width: 80, search: false },
  {
    title: '状态', dataIndex: 'status', width: 80,
    render: (_, r) => <Tag color={r.status === 1 ? 'green' : 'default'}>{r.status === 1 ? '上架' : '下架'}</Tag>,
  },
  { title: '创建时间', dataIndex: 'createTime', width: 120, search: false },
  {
    title: '操作', width: 120, search: false,
    render: () => <a>编辑</a>,
  },
];

export default function GoodsListPage() {
  const [addModalOpen, setAddModalOpen] = useState(false);
  const actionRef = useRef<ActionType>();

  return (
    <PageContainer>
      <ProTable<Goods>
        columns={columns}
        actionRef={actionRef}
        request={async (params) => ({
          data: mockGoods.filter((g) => !params.name || g.name.includes(params.name)),
          total: mockGoods.length,
          success: true,
        })}
        rowKey="id"
        search={{ labelWidth: 'auto' }}
        pagination={{ pageSize: 10 }}
        toolBarRender={() => [
          <Button
            key="add"
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => setAddModalOpen(true)}
          >
            新增商品
          </Button>,
        ]}
      />
      <GoodsAddModal
        open={addModalOpen}
        onCancel={() => setAddModalOpen(false)}
        onSuccess={() => actionRef.current?.reload()}
      />
    </PageContainer>
  );
}
