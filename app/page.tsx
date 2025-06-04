import { RelatedProducts } from "@/components/related-products";
import { ProductCard } from "@/components/product-card";
import getProducts from "@/lib/swr/products";
import { ProductInterface } from "@/lib/types/Product";
import { getProduct } from "./actions";
import Link from "next/link";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ catID?: string }>
}) {
  const query = await searchParams;
  const data = await getProduct(query) as unknown as ProductInterface[];
  console.log('PRODUCTS', data);
  return (
    <div className="bg-white">

      <main className="mx-auto mt-8 max-w-2xl px-4 pb-16 sm:px-6 sm:pb-24 lg:max-w-7xl lg:px-8">
        <ul className="grid grid-cols-3 small:grid-cols-3 gap-x-6 gap-y-24 small:gap-y-36">
          {data && data.map((item, index) => (
            <li key={index}>
              <Link href={`/product/${item.id}`} className="group">
                <ProductCard item={item} />
              </Link>
            </li>
          ))}
        </ul>
        <RelatedProducts />
      </main>

    </div>
  );
}
