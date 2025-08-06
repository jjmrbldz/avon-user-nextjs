import { ProductInterface } from "@/lib/types/Product";
import { getProduct } from "../../actions";
import ProductItemPage from "@/components/product/product-item-page";
import { getProductReviews, logViewProduct } from "./actions";
import RecommendedProducts from "@/components/recommended-products";
import RelatedProducts from "@/components/related-products";

export default async function Product({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const query = await params;
  // const {data, isLoading}: {data: ProductInterface, isLoading: boolean} = getProducts(id);
  const data = await getProduct(query) as ProductInterface;
  const logView = await logViewProduct(query.id);
  const reviews = await getProductReviews(query.id);
  // console.log('PRODUCT DATA', data)
  return (
    <>
      <ProductItemPage data={data} reviews={reviews} />
      <RecommendedProducts />
      <RelatedProducts catID={String(data.categoryID)} />
    </>
  );
}
