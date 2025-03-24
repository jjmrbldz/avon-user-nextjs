import { ProductInterface } from "@/lib/types/Product";
import { getProduct } from "../../actions";
import ProductItemPage from "@/components/product/product-item-page";

export default async function Product({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  // const {data, isLoading}: {data: ProductInterface, isLoading: boolean} = getProducts(id);
  const data = await getProduct(id) as ProductInterface;
  
  console.log(data)
  
  return (
    <ProductItemPage data={data} />
  );
}
