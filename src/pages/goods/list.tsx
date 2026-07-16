import { Tag, Button, Space, message } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import type { ProColumns, ActionType } from '@ant-design/pro-components';
import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getGoodsList, putOnSale, putOffSale, type GoodsItem } from '@/services/goods';

export default function GoodsListPage() {
  const actionRef = useRef<ActionType>(null);
  const navigate = useNavigate();
  const [statusLoading, setStatusLoading] = useState<Record<number, boolean>>({});

  const handleToggleStatus = async (id: number, currentStatus: boolean) => {
    setStatusLoading((prev) => ({ ...prev, [id]: true }));
    try {
      if (currentStatus) {
        await putOffSale(id);
        message.success('下架成功');
      } else {
        // 状态为 false 表示已下架/已删除，调用上架接口
        await putOnSale(id);
        message.success('上架成功');
      }
      actionRef.current?.reload();
    } catch {
      // 错误已由拦截器处理
    } finally {
      setStatusLoading((prev) => ({ ...prev, [id]: false }));
    }
  };

  const handleDelete = () => {
    // TODO: 实现回收站删除功能
    message.info('回收站功能待实现');
  };

  const columns: ProColumns<GoodsItem>[] = [
    { title: 'ID', dataIndex: 'id', width: 60, search: false },
    { title: '商品名称', dataIndex: 'name', ellipsis: true },
    { title: '分类', dataIndex: 'categoryName', width: 120, search: false },
    {
      title: '价格', dataIndex: 'price', width: 100, search: false,
      render: (_, r) => `¥${r.price.toFixed(2)}`,
    },
    { title: '销量', dataIndex: 'sales', width: 70, search: false },
    { title: '库存', dataIndex: 'stock', width: 70, search: false },
    {
      title: '状态', dataIndex: 'isDel', width: 80, search: false,
      render: (_, r) => {
        // isDel = false 表示上架, true 表示下架/删除
        const isOnSale = !r.isDel;
        return <Tag color={isOnSale ? 'green' : 'default'}>{isOnSale ? '上架' : '下架'}</Tag>;
      },
    },
    {
      title: '操作', width: 180, search: false,
      render: (_, r) => (
        <Space>
          <Button
            type="link"
            size="small"
            loading={statusLoading[r.id]}
            onClick={() => handleToggleStatus(r.id, !r.isDel)}
          >
            {r.isDel ? '上架' : '下架'}
          </Button>
          <Button type="link" size="small" disabled>
            编辑
          </Button>
          <Button type="link" size="small" danger onClick={handleDelete}>
            删除
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <PageContainer>
      <ProTable<GoodsItem>
        columns={columns}
        actionRef={actionRef}
        request={async (params) => {
          const res = await getGoodsList({
            pageNum: params.current,
            pageSize: params.pageSize,
          });
          const pageData = res.data.data;
          return {
            data: pageData.records || [],
            success: true,
            total: pageData.total || 0,
          };
        }}
        rowKey="id"
        search={false}
        pagination={{ pageSize: 10 }}
        toolBarRender={() => [
          <Button
            key="add"
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => navigate('/goods/add')}
          >
            新增商品
          </Button>,
        ]}
      />
    </PageContainer>
  );
}