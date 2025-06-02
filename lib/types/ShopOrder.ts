import { Users } from "../types";
import { CartItem } from "./Cart";
import { ProductItemData } from "./Product";

export interface ShopOrderType {
  paymentMethodID?: number;
  shippingAddress: string;
  shippingMethodID: number;
  orderTotal: number;
  orderStatusID: number;
  paymentStatusID: number;
  orderLine: CartItem[];
}

export interface BuyerInfo extends Omit<Users, 'id' | 'role' | 'password' | 'confirmPassword'> {
  userID: Users['id']
}

export interface PaymentInfo {
  accountNumber: string;
  method: string;
  methodID: number;
  status: string;
  statusID: number;
  provider: string | null;
  typeID: number;
}

export interface ShippingInfo {
  address: string;
  methodID: number;
  method: string;
  statusID: number;
  status: string;
}

export interface OrderItems extends ProductItemData {
  orderID: Order['id'];
  quantity: number;
  description: string;
}

export interface Order {
  id: number;
  buyerInfo: BuyerInfo;
  shippingInfo: ShippingInfo;
  paymentInfo: PaymentInfo;
  orderTotal: number;
  productItems: OrderItems[];
  createdByFName: string | null;
  createdByLName: string | null;
  placedAt: string;
  updatedAt: string;
}

export interface OrderCount {
  pending: number;
  processing: number;
  shipped: number;
  delivered: number;
  cancelled: number;
}

export interface OrderRowType {
  order_status_id: number;
}