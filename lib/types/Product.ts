import { Users } from "../types";
import { CategoryInterface } from "./Category";
import { VariantInterface, VariantOptionInterface } from "./Variants";

export interface ProductItemData extends ProductItemInterface {
  variationOptionID: VariantOptionInterface['id'];
  variationOptionValue: VariantOptionInterface['value'];
  variationOptionHexCode: VariantOptionInterface['hexCode'];
  productItemID: ProductItemInterface['id'];
  variantName: VariantInterface['name'];
  productID: ProductInterface['id'];
  categoryID: ProductInterface['categoryID'];
  name: ProductInterface['name'];
  createdByFName: ProductInterface['createdByFName'];
}

export interface ProductInterface {
  id?: number;
  categoryName: CategoryInterface['name'];
  categoryID: CategoryInterface['id'];
  name: string;
  description: string;
  image: string[];
  createdByFName: string;
  productItems: ProductItemData[];
  price: number;
}

export interface ProductItemInterface {
  id?: number;
  productID?: ProductInterface['id'];
  variantID: VariantInterface['id'];
  // variantOptionID: VariantOptionInterface['id'];
  sku: string;
  inStockQty: number;
  image?: string;
  price: number;
}

export interface ReviewsData extends Pick<Users, "firstName" | "lastName"> {
  reviewID: number;
  reviewByID: Users['id'];
  productItemID: number;
  averageRating: string;
  rating: number;
  comment: string;
}