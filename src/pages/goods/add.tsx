import { Form, Input, InputNumber, Button, message, Space, Card, Select, Upload, Tooltip } from 'antd';
import { PlusOutlined, BoldOutlined, ItalicOutlined, OrderedListOutlined, UnorderedListOutlined, LinkOutlined, PictureOutlined } from '@ant-design/icons';
import { PageContainer } from '@ant-design/pro-components';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState, useRef } from 'react';
import { addGoods, getCategories, type GoodsAddParams, type Category } from '@/services/goods';
import type { UploadFile, RcFile } from 'antd/es/upload/interface';

export default function GoodsAddPage() {
  const [form] = Form.useForm<GoodsAddParams>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [editorHtml, setEditorHtml] = useState('');
  const editorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const res = await getCategories();
      setCategories(res.data.data || []);
    } catch (error) {
      console.error('加载分类失败:', error);
    }
  };

  const handleSubmit = async (values: GoodsAddParams) => {
    setLoading(true);
    try {
      await addGoods({ ...values, content: editorHtml });
      message.success('商品添加成功');
      navigate('/goods/list');
    } catch (error) {
      console.error('添加商品失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate('/goods/list');
  };

  // 图片上传：转 base64（TODO: 后端上传接口就绪后改为真实上传）
  const handleUpload = (file: RcFile): string | false => {
    const isImage = file.type.startsWith('image/');
    if (!isImage) {
      message.error('只能上传图片文件');
      return false;
    }
    const isLt2M = file.size / 1024 / 1024 < 2;
    if (!isLt2M) {
      message.error('图片大小不能超过2MB');
      return false;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      const base64 = e.target?.result as string;
      form.setFieldValue('img', base64);
      setFileList([{ uid: '-1', name: file.name, status: 'done', url: base64 }]);
    };
    reader.readAsDataURL(file);
    return false; // 阻止默认上传
  };

  const handleRemove = () => {
    setFileList([]);
    form.setFieldValue('img', undefined);
    return true;
  };

  // 富文本编辑器操作
  const execCommand = (command: string, value?: string) => {
    editorRef.current?.focus();
    document.execCommand(command, false, value);
    editorRef.current?.focus();
    syncEditorContent();
  };

  const syncEditorContent = () => {
    if (editorRef.current) {
      setEditorHtml(editorRef.current.innerHTML);
    }
  };

  const handleInsertLink = () => {
    const url = prompt('请输入链接地址：');
    if (url) {
      execCommand('createLink', url);
    }
  };

  const handleInsertImage = () => {
    const url = prompt('请输入图片URL：');
    if (url) {
      execCommand('insertImage', url);
    }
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
              options={categories.map((cat) => ({ label: cat.name, value: cat.id }))}
            />
          </Form.Item>

          <Form.Item label="关键词" name="keywords">
            <Input placeholder="请输入关键词，多个用逗号分隔（可选）" />
          </Form.Item>

          <Form.Item label="商品图片" name="img">
            <Upload
              listType="picture-card"
              fileList={fileList}
              beforeUpload={handleUpload}
              onRemove={handleRemove}
              maxCount={1}
            >
              {fileList.length < 1 && (
                <div>
                  <PlusOutlined />
                  <div style={{ marginTop: 8 }}>上传图片</div>
                </div>
              )}
            </Upload>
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

        <Card
          title="商品描述"
          style={{ marginBottom: 16 }}
          extra={
            <Space>
              <Tooltip title="加粗">
                <Button icon={<BoldOutlined />} size="small" onClick={() => execCommand('bold')} />
              </Tooltip>
              <Tooltip title="斜体">
                <Button icon={<ItalicOutlined />} size="small" onClick={() => execCommand('italic')} />
              </Tooltip>
              <Tooltip title="有序列表">
                <Button icon={<OrderedListOutlined />} size="small" onClick={() => execCommand('insertOrderedList')} />
              </Tooltip>
              <Tooltip title="无序列表">
                <Button icon={<UnorderedListOutlined />} size="small" onClick={() => execCommand('insertUnorderedList')} />
              </Tooltip>
              <Tooltip title="插入链接">
                <Button icon={<LinkOutlined />} size="small" onClick={handleInsertLink} />
              </Tooltip>
              <Tooltip title="插入图片">
                <Button icon={<PictureOutlined />} size="small" onClick={handleInsertImage} />
              </Tooltip>
            </Space>
          }
        >
          <div
            ref={editorRef}
            contentEditable
            suppressContentEditableWarning
            onInput={syncEditorContent}
            onBlur={syncEditorContent}
            style={{
              border: '1px solid #d9d9d9',
              borderRadius: 6,
              padding: '8px 12px',
              minHeight: 200,
              maxHeight: 400,
              overflowY: 'auto',
              outline: 'none',
              cursor: 'text',
            }}
          />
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
