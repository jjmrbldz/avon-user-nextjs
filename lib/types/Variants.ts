export interface VariantInterface {
  id: number;
  name: string;
  category_id: number;
  category_name: string;
  options: VariantOptionInterface[];
}

export interface VariantOptionInterface {
  id: VariantInterface['id'];
  value: string;
  hexCode?: string;
}