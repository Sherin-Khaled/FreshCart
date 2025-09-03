import { api } from '@/lib/axios'

export async function getCategories() {
  const { data } = await api.get("/categories");
  return data;
}
export async function getBrands() {
  const { data } = await api.get("/brands");
  return data;
}
export async function getProducts(query = "") {
  const { data } = await api.get("/products", {
    params: { limit: 24, ...(query ? { q: query } : {}) } as any,
  });
  return data;
}
