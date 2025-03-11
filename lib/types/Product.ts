import { CategoryInterface } from "./Category";
import { VariantInterface, VariantOptionInterface } from "./Variants";

export interface ProductItemData extends ProductItemInterface {
  variationOptionID: VariantOptionInterface['id'];
  variationOptionValue: VariantOptionInterface['value'];
  productItemID: ProductItemInterface['id'];
  variantName: VariantInterface['name'];
  productID: ProductInterface['id'];
  categoryID: ProductInterface['categoryID'];
  name: ProductInterface['name'];
}

export interface ProductInterface {
  id?: number;
  categoryName: CategoryInterface['name'];
  categoryID: CategoryInterface['id'];
  name: string;
  description: string;
  image: string[];
  productItems: ProductItemData[];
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