export interface Users {
  id: number;
  username: string;
  password?: string | null;
  firstName: string;
  lastName: string;
  emailAddress: string;
  phoneNumber: string;
  address: UserAddress[];
}

export interface UserAddress {
  userID: Users['id'];
  addressID: number;
  isDefault: boolean;
  unitNumber: string;
  street: string;
  adressLine1: string;
  adressLine2: string;
  city: string;
  region: string;
  postalCode: string;
  countryID: number;
  countryName: string;
  label: string;
}

export type InformationFormData = Pick<
  Users,
  | "id"
  | "username"
  | "firstName"
  | "lastName"
  | "emailAddress"
  | "phoneNumber"
  | "password"
>;

export type AddressFormData =  Pick<
  UserAddress,
  // | "isDefault"
  | "label"
  | "unitNumber"
  | "street"
  | "adressLine1"
  | "adressLine2"
  | "city"
  | "region"
  | "postalCode"
  | "countryID"
> & Partial<{
  addressID: UserAddress['addressID'];
}>

export interface UserPaymentMethod {
  paymentMethodID: number;
  userID: Users['id'];
  paymentTypeID: number;
  isDefault: boolean;
  value: string;
  accountNumber: string;
  paymentTypeStatusID: number;
  paymentTypeStatusValue: string;
}

export type PaymentMethodFormData =  Pick<
  UserPaymentMethod,
  // | "isDefault"
  | "paymentTypeID"
  | "accountNumber"
> & Partial<{
  paymentMethodID: UserPaymentMethod['paymentMethodID'];
}>
