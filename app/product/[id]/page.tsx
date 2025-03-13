import { Reviews } from "@/components/reviews";
import { RelatedProducts } from "@/components/related-products";
import { ProductDetailReviews } from "@/components/product-detail-reviews";
import { ImageGallery } from "@/components/image-gallery";
import { ColorPicker } from "@/components/color-picker";
import { SizePicker } from "@/components/size-picker";
import { Policies } from "@/components/policies";
import { ProductDetails } from "@/components/product-details";
import { Materials } from "@/components/materials";
import { ProductHeading } from "@/components/product-heading";
import { ProductInterface } from "@/lib/types/Product";
import getProducts from "@/lib/swr/products";
import { getProduct } from "../../actions";
import AddToCardForm from "./form";

export default async function Product({
  params,
}: {
  params: { id: string };
}) {
  const { id } = params;
  // const {data, isLoading}: {data: ProductInterface, isLoading: boolean} = getProducts(id);
  const data = await getProduct(id) as ProductInterface;
  
  console.log(data)
  
  return data && (
    <div className="bg-white">
      <div className="lg:grid lg:auto-rows-min lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-5 lg:col-start-8">
          <ProductHeading name={data.name} price={data.productItems[0].price} />
          <ProductDetailReviews />
        </div>

        <ImageGallery image={data.image} description={data.description} />

        <div className="mt-8 lg:col-span-5">
          <AddToCardForm data={data.productItems} />

          <ProductDetails description={data.description} />
          {/* <Materials /> */}
          {/* <Policies /> */}
        </div>
      </div>

      <Reviews />
      <RelatedProducts />
    </div>
  );
}
