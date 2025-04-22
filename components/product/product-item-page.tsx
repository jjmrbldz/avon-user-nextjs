'use client'

import AddToCardForm from "@/app/product/[id]/form";
import { ImageGallery } from "../image-gallery";
import { ProductDetailReviews } from "../product-detail-reviews";
import { ProductHeading } from "../product-heading";
import { ProductDetails } from "../product-details";
import { Reviews } from "../reviews";
import { RelatedProducts } from "../related-products";
import { ProductInterface } from "@/lib/types/Product";
import { useState } from "react";

interface Props {
  data: ProductInterface;
}

export default function ProductItemPage({data}: Props) {
  const [selectedPrice, setSelectedPrice] = useState<number>(0)
  return (
    <div className="bg-white">
      <div className="lg:grid lg:auto-rows-min lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-5 lg:col-start-8">
          <ProductHeading name={data.name} price={data.productItems[0].price} selectedPrice={selectedPrice} createdByFName={data.createdByFName} />
          <ProductDetailReviews />
        </div>

        <ImageGallery image={data.image} description={data.description} />

        <div className="mt-8 lg:col-span-5">
          <AddToCardForm data={data} setSelectedPrice={setSelectedPrice} />

          <ProductDetails description={data.description} />
          {/* <Materials /> */}
          {/* <Policies /> */}
        </div>
      </div>

      <Reviews />
      <RelatedProducts />
    </div>
  )
}