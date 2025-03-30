import { UserAddress, UserPaymentMethod } from "../types";

export interface ActionResult {
  message: string;
  success: boolean;
}

export interface UpdateDefaultAddressAction extends Pick<UserAddress, | "addressID" | "isDefault"> {}
export interface UpdateDefaultPaymentMethodAction extends Pick<UserPaymentMethod, | "paymentMethodID" | "isDefault"> {}