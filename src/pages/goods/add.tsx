import { useState, useEffect } from 'react';
import { Form, Input, InputNumber, Button, Select, message, Upload, Image } from 'antd';
import { PlusOutlined, LoadingOutlined } from '@ant-design/icons';
import { PageContainer } from '@ant-design/pro-components';
import { useNavigate } from 'react-router-dom';
import { addGoods, getCategories, uploadImage, type Category } from '@/services/goods';
import type { UploadChangeParam, UploadFile } from 'antd/es/upload';

const { TextArea } = Input;

export default function GoodsAddPage() {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const [categories, setCategories] = useState<Category[]>([]);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  // 加载分类列表
  useEffect(() => {
    getCategories()
      .then((res) => {
        const data = res.data.data || [];
        // 过滤出顶级分类，平铺展示
        setCategories(data);
      })
      .catch(() => {
        message.error('获取分类列表失败');
      });
  }, []);

  const handleUpload = async (file: File): Promise<boolean> => {
    setUploading(true);
    try {
      const res = await uploadImage(file);
      const url = res.data.data?.url;
      if (url) {
        setImageUrl(url);
        form.setFieldsValue({ img: url });
        message.success('图片上传成功');
      }
    } catch {
      message.error('图片上传失败');
    } finally {
      setUploading(false);
    }
    return false; // 阻止默认上传行为
  };

  const handleUploadChange = (info: UploadChangeParam<UploadFile>) => {
    if (info.file.status === 'uploading') {
      setUploading(true);
    }
  };

  const handleSubmit = async (values: Record<string, unknown>) => {
    try {
      const params = {
        name: values.name as string,
        img: values.img as string || undefined,
        sellPrice: Number(values.sellPrice),
        marketPrice: values.marketPrice ? Number(values.marketPrice) : undefined,
        costPrice: values.costPrice ? Number(values.costPrice) : undefined,
        storeNums: Number(values.storeNums),
        sort: values.sort ? Number(values.sort) : undefined,
        keywords: values.keywords as string,
        content: values.content as string,
        categoryId: values.categoryId ? Number(values.categoryId) : undefined,
      };
      await addGoods(params);
      message.success('添加成功');
      navigate('/goods/list');
    } catch {
      // 错误已由拦截器处理
    }
  };

  return (
    <PageContainer>
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        style={{ maxWidth: 600 }}
        autoComplete="off"
      >
        <Form.Item label="商品图片" extra="建议尺寸 800x800 像素，支持 JPG/PNG/GIF 格式">
          <Upload
            listType="picture-card"
            showUploadList={false}
            beforeUpload={handleUpload}
            onChange={handleUploadChange}
            accept="image/jpeg,image/png,image/gif,image/webp"
          >
            {imageUrl ? (
              <Image
                src={imageUrl}
                alt="商品图片"
                width={100}
                height={100}
                style={{ objectFit: 'cover' }}
                preview={false}
              />
            ) : (
              <div>
                {uploading ? <LoadingOutlined /> : <PlusOutlined />}
                <div style={{ marginTop: 8 }}>上传图片</div>
              </div>
            )}
          </Upload>
          <Form.Item name="img" hidden>
            <Input />
          </Form.Item>
        </Form.Item>

        <Form.Item
          label="商品名称"
          name="name"
          rules={[{ required: true, message: '请输入商品名称' }]}
        >
          <Input placeholder="请输入商品名称" />
        </Form.Item>

        <Form.Item
          label="销售价格"
          name="sellPrice"
          rules={[
            { required: true, message: '请输入销售价格' },
            { type: 'number', min: 0.01, message: '价格必须大于0' },
          ]}
        >
          <InputNumber
            prefix="¥"
            placeholder="0.00"
            min={0.01}
            precision={2}
            style={{ width: '100%' }}
          />
        </Form.Item>

        <Form.Item label="市场价" name="marketPrice">
          <InputNumber
            prefix="¥"
            placeholder="0.00"
            min={0}
            precision={2}
            style={{ width: '100%' }}
          />
        </Form.Item>

        <Form.Item
          label="库存数量"
          name="storeNums"
          rules={[
            { required: true, message: '请输入库存数量' },
            { type: 'number', min: 0, message: '库存不能小于0' },
          ]}
        >
          <InputNumber placeholder="0" min={0} precision={0} style={{ width: '100%' }} />
        </Form.Item>

        <Form.Item label="商品分类" name="categoryId">
          <Select placeholder="请选择分类" allowClear>
            {categories.map((cat) => (
              <Select.Option key={cat.id} value={cat.id}>
                {cat.name}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item label="排序" name="sort">
          <InputNumber placeholder="默认 99，越小越靠前" min={0} style={{ width: '100%' }} />
        </Form.Item>

        <Form.Item label="关键词" name="keywords">
          <Input placeholder="多个关键词用逗号分隔" />
        </Form.Item>

        <Form.Item label="商品描述" name="content">
          <TextArea rows={4} placeholder="请输入商品描述" />
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" style={{ marginRight: 8 }}>
            提交
          </Button>
          <Button onClick={() => navigate('/goods/list')}>取消</Button>
        </Form.Item>
      </Form>
    </PageContainer>
  );
}