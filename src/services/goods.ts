import request from '@/utils/request';

export interface GoodsAddParams {
  name: string;
  img?: string;
  sellPrice: number;
  marketPrice?: number;
  costPrice?: number;
  storeNums: number;
  sort?: number;
  keywords?: string;
  content?: string;
  categoryId?: number;
}

export interface Category {
  id: number;
  name: string;
  parentId: number;
  sort: number;
}

export interface GoodsItem {
  id: number;
  name: string;
  image: string;
  price: number;
  categoryName: string;
  sales: number;
  stock: number;
  isDel: boolean;
}

/** 新增商品 */
export async function addGoods(params: GoodsAddParams) {
  return request.post('/goods', params);
}

/** 获取商品分类列表（前端展示） */
export async function getCategories() {
  return request.get('/category/list');
}

/** 获取全部分类列表（后台管理树形展示） */
export async function getAllCategories() {
  return request.get('/category/all');
}

/** 保存分类（新增/编辑） */
export async function saveCategory(params: Category) {
  return request.post('/category/save', params);
}

/** 删除分类 */
export async function deleteCategory(id: number) {
  return request.post('/category/del', null, { params: { id } });
}

/** 获取商品列表 */
export async function getGoodsList(params: {
  categoryId?: number;
  pageNum?: number;
  pageSize?: number;
}) {
  return request.get('/goods/list', { params });
}

/** 商品上架 */
export async function putOnSale(id: number) {
  return request.put(`/goods/${id}/on`);
}

/** 商品下架 */
export async function putOffSale(id: number) {
  return request.put(`/goods/${id}/off`);
}

/** 上传图片 */
export async function uploadImage(file: File) {
  const formData = new FormData();
  formData.append('file', file);
  return request.post('/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
}
