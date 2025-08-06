import Link from "next/link";
import NumberFormatter from "./number-formatter";
import { cookies } from "next/headers";
import PoweredByAI from "./poweredby-ai";
import { getProduct } from "@/app/actions";
import { ProductInterface } from "@/lib/types/Product";

export default async function RelatedProducts({catID}: {catID: string}) {
  const relatedProducts = await getProduct({catID}) as ProductInterface[];
  // console.log('RElated products', relatedProducts)
  if (!relatedProducts) return;

  return (
    <section aria-labelledby="related-heading" className="mt-16 sm:mt-24">
      <div className="flex items-center gap-2">
          <h2 id="related-heading" className="text-lg font-medium text-gray-900">
            Related Products
          </h2>
      </div>
      
      <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
        {relatedProducts?.map((item) => (
          <div key={item.id} className="group relative">
            <div className="aspect-h-1 aspect-w-1 w-full overflow-hidden rounded-md lg:aspect-none group-hover:opacity-75 lg:h-80">
              <img
                src={`${process.env.NEXT_PUBLIC_UPLOAD_URL}${item.image[0]}`}
                alt={item.description}
                className="h-full w-full object-cover object-center lg:h-full lg:w-full"
              />
            </div>
            <div className="mt-4 flex justify-between">
              <div>
                <h3 className="text-sm text-gray-700">
                  <Link href={`/product/${item.id}`}>
                    <span aria-hidden="true" className="absolute inset-0" />
                    {item.name}
                  </Link>
                </h3>
              </div>
              <div className="text-sm font-medium text-gray-900 whitespace-nowrap">
                <NumberFormatter prefix="₱ " value={item.price} onlyNumber  />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}