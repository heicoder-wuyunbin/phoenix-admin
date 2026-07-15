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

/** 新增商品 */
export async function addGoods(params: GoodsAddParams) {
  return request.post('/goods', params);
}

/** 获取商品分类列表 */
export async function getCategories() {
  return request.get('/goods/categories');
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
