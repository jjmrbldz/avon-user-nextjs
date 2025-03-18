import { UserAddress } from "../types";

export interface ActionResult {
  message: string;
  success: boolean;
}

export interface UpdateDefaultAddressAction extends Pick<UserAddress, | "addressID" | "isDefault"> {}