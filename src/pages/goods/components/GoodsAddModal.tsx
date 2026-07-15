import { Modal, Form, Input, InputNumber, message } from 'antd';
import { useEffect } from 'react';
import { addGoods, type GoodsAddParams } from '@/services/goods';

interface GoodsAddModalProps {
  open: boolean;
  onCancel: () => void;
  onSuccess: () => void;
}

export default function GoodsAddModal({ open, onCancel, onSuccess }: GoodsAddModalProps) {
  const [form] = Form.useForm<GoodsAddParams>();

  useEffect(() => {
    if (open) {
      form.resetFields();
    }
  }, [open, form]);

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      await addGoods(values);
      message.success('商品添加成功');
      onSuccess();
      onCancel();
    } catch (error) {
      // 表单验证失败或 API 调用失败，错误已由 request 拦截器处理
    }
  };

  return (
    <Modal
      title="新增商品"
      open={open}
      onOk={handleOk}
      onCancel={onCancel}
      destroyOnClose
      width={600}
      okText="确定"
      cancelText="取消"
    >
      <Form
        form={form}
        layout="vertical"
        autoComplete="off"
        initialValues={{ storeNums: 0 }}
      >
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

        <Form.Item
          label="商品图片"
          name="img"
        >
          <Input placeholder="请输入商品图片URL（可选）" />
        </Form.Item>
      </Form>
    </Modal>
  );
}
