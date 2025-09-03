// Small, realistic subset of the RouteEgy API responses we use

export interface IdName {
  _id: string;
  name: string;
}

export interface Product {
  _id: string;
  title: string;
  price: number;
  imageCover: string;
  category?: IdName;
  brand?: IdName;
}

export interface ProductsResponse {
  data: Product[];
}

export interface WishlistResponse {
  data: Product[];
}

export interface CartItem {
  _id: string;          // cart line id
  count: number;
  price: number;
  product: Product;
}

export interface CartData {
  _id: string;          // cart id
  totalCartPrice: number;
  products: CartItem[];
}

export interface CartResponse {
  status: string;
  numOfCartItems: number;
  data: CartData;
}
