export interface VariantInterface {
  id?: number | null;
  name: string | null;
  category_id: number | null;
  category_name: string;
  options: VariantOptionInterface[];
}

export interface VariantOptionInterface {
  id: VariantInterface['id'];
  value: string;
}