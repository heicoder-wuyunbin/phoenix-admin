import { Form, Input, InputNumber, Button, message, Space, Card, Select } from 'antd';
import { PageContainer } from '@ant-design/pro-components';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { addGoods, type GoodsAddParams } from '@/services/goods';

const { TextArea } = Input;

export default function GoodsAddPage() {
  const [form] = Form.useForm<GoodsAddParams>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values: GoodsAddParams) => {
    setLoading(true);
    try {
      await addGoods(values);
      message.success('商品添加成功');
      navigate('/goods/list');
    } catch (error) {
      // API 调用失败（后端未启动或网络错误），仅提示不跳转
      console.error('添加商品失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate('/goods/list');
  };

  return (
    <PageContainer>
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        autoComplete="off"
        initialValues={{
          storeNums: 0,
          sort: 99,
        }}
      >
        <Card title="基础信息" style={{ marginBottom: 16 }}>
          <Form.Item
            label="商品名称"
            name="name"
            rules={[
              { required: true, message: '请输入商品名称' },
              { max: 100, message: '商品名称不能超过100个字符' },
            ]}
          >
            <Input placeholder="请输入商品名称" />
          </Form.Item>

          <Form.Item label="所属分类" name="categoryId">
            <Select
              placeholder="请选择分类（可选）"
              allowClear
              options={[]}
            />
          </Form.Item>

          <Form.Item label="关键词" name="keywords">
            <Input placeholder="请输入关键词，多个用逗号分隔（可选）" />
          </Form.Item>

          <Form.Item label="商品图片" name="img">
            <Input placeholder="请输入商品图片URL（可选）" />
          </Form.Item>
        </Card>

        <Card title="价格库存" style={{ marginBottom: 16 }}>
          <Form.Item
            label="售价"
            name="sellPrice"
            rules={[
              { required: true, message: '请输入售价' },
              { type: 'number', min: 0.01, message: '售价必须大于0' },
            ]}
          >
            <InputNumber
              placeholder="请输入售价"
              precision={2}
              min={0.01}
              style={{ width: '100%' }}
              prefix="¥"
            />
          </Form.Item>

          <Form.Item label="市场价" name="marketPrice">
            <InputNumber
              placeholder="请输入市场价（可选）"
              precision={2}
              min={0}
              style={{ width: '100%' }}
              prefix="¥"
            />
          </Form.Item>

          <Form.Item label="成本价" name="costPrice">
            <InputNumber
              placeholder="请输入成本价（可选）"
              precision={2}
              min={0}
              style={{ width: '100%' }}
              prefix="¥"
            />
          </Form.Item>

          <Form.Item
            label="库存"
            name="storeNums"
            rules={[
              { required: true, message: '请输入库存' },
              { type: 'number', min: 0, message: '库存不能小于0' },
            ]}
          >
            <InputNumber
              placeholder="请输入库存数量"
              precision={0}
              min={0}
              style={{ width: '100%' }}
            />
          </Form.Item>

          <Form.Item label="排序" name="sort">
            <InputNumber
              placeholder="排序值，越小越靠前"
              precision={0}
              min={0}
              style={{ width: '100%' }}
            />
          </Form.Item>
        </Card>

        <Card title="商品描述" style={{ marginBottom: 16 }}>
          <Form.Item label="商品描述" name="content">
            <TextArea
              placeholder="请输入商品描述（可选）"
              rows={6}
              maxLength={2000}
              showCount
            />
          </Form.Item>
        </Card>

        <Card>
          <Space>
            <Button type="primary" htmlType="submit" loading={loading}>
              提交
            </Button>
            <Button onClick={handleCancel}>
              取消
            </Button>
          </Space>
        </Card>
      </Form>
    </PageContainer>
  );
}
