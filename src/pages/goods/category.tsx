import { useEffect, useState } from 'react';
import { Table, Button, Modal, Form, Input, InputNumber, Space, message, Popconfirm } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { PageContainer } from '@ant-design/pro-components';
import { getAllCategories, saveCategory, deleteCategory, type Category } from '@/services/goods';

/** 将扁平分类列表转为树形结构 */
function buildTree(list: Category[]): Category[] {
  const map = new Map<number, Category & { children?: Category[] }>();
  const tree: (Category & { children?: Category[] })[] = [];

  list.forEach((item) => {
    map.set(item.id, { ...item, children: [] });
  });

  list.forEach((item) => {
    const node = map.get(item.id)!;
    if (item.parentId === 0) {
      tree.push(node);
    } else {
      const parent = map.get(item.parentId);
      if (parent) {
        parent.children = parent.children || [];
        parent.children.push(node);
      } else {
        tree.push(node);
      }
    }
  });

  return tree;
}

export default function CategoryPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [form] = Form.useForm<Category & { parentName?: string }>();

  const loadCategories = async () => {
    setLoading(true);
    try {
      const res = await getAllCategories();
      setCategories(res.data.data || []);
    } catch {
      // 错误已由拦截器处理
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const handleAdd = (parentId: number = 0) => {
    setEditingCategory(null);
    form.resetFields();
    form.setFieldsValue({ parentId, sort: 99 });
    setModalOpen(true);
  };

  const handleEdit = (record: Category) => {
    setEditingCategory(record);
    form.setFieldsValue(record);
    setModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteCategory(id);
      message.success('删除成功');
      loadCategories();
    } catch {
      // 错误已由拦截器处理
    }
  };

  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      if (editingCategory) {
        values.id = editingCategory.id;
      }
      await saveCategory(values as Category);
      message.success(editingCategory ? '编辑成功' : '添加成功');
      setModalOpen(false);
      loadCategories();
    } catch {
      // 表单验证失败或 API 调用失败
    }
  };

  const columns = [
    { title: '分类名称', dataIndex: 'name', key: 'name' },
    { title: '排序', dataIndex: 'sort', key: 'sort', width: 100 },
    {
      title: '操作', key: 'action', width: 200,
      render: (_: unknown, record: Category) => (
        <Space>
          <Button type="link" size="small" icon={<EditOutlined />} onClick={() => handleEdit(record)}>
            编辑
          </Button>
          <Button type="link" size="small" icon={<PlusOutlined />} onClick={() => handleAdd(record.id)}>
            添加子分类
          </Button>
          <Popconfirm title="确定删除此分类吗？" onConfirm={() => handleDelete(record.id)} okText="确定" cancelText="取消">
            <Button type="link" size="small" danger icon={<DeleteOutlined />}>
              删除
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const treeData = buildTree(categories);

  return (
    <PageContainer>
      <Button type="primary" icon={<PlusOutlined />} onClick={() => handleAdd(0)} style={{ marginBottom: 16 }}>
        添加顶级分类
      </Button>

      <Table
        columns={columns}
        dataSource={treeData}
        rowKey="id"
        loading={loading}
        pagination={false}
        indentSize={24}
      />

      <Modal
        title={editingCategory ? '编辑分类' : '添加分类'}
        open={modalOpen}
        onOk={handleSave}
        onCancel={() => setModalOpen(false)}
        destroyOnClose
        okText="确定"
        cancelText="取消"
      >
        <Form form={form} layout="vertical" autoComplete="off">
          <Form.Item
            label="分类名称"
            name="name"
            rules={[{ required: true, message: '请输入分类名称' }]}
          >
            <Input placeholder="请输入分类名称" />
          </Form.Item>

          <Form.Item label="排序" name="sort">
            <InputNumber placeholder="排序值，越小越靠前" min={0} style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item name="parentId" hidden>
            <InputNumber />
          </Form.Item>
        </Form>
      </Modal>
    </PageContainer>
  );
}