import { Users } from "../types";
import { ProductInterface, ProductItemData } from "./Product";

export interface CartPayload {
  productItemID: number;
  quantity: number;
}

export interface CartItem extends ProductInterface, Omit<ProductItemData, "image"> {
  cartID: number;
  cartItemID: number;
  quantity: number;
  totalPrice: number;
  grandTotal: number;
}

export interface CartType {
  id: number;
  user_id: number;
}