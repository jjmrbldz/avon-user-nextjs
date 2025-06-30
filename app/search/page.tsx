import { ProductCard } from "@/components/product-card";
import { GetAIProductSearch } from "@/lib/actions";
import Link from "next/link";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ query: string }>
}) {
  const {query} = await searchParams;
  if (!query) return;
  const products = await GetAIProductSearch(query);
  return (
    <div className="bg-white">
      <main className="mx-auto mt-8 max-w-2xl px-4 pb-16 sm:px-6 sm:pb-24 lg:max-w-7xl lg:px-8">
        {products ? (
          <p>Here's the result based on your query: "<span className="font-bold">{query}</span>", please check it out!</p>
        ) : (
          <p>Sorry I cannot find products based on your query: "<span className="font-bold">{query}</span>"</p>
        )}
        <ul className="grid grid-cols-3 small:grid-cols-3 gap-x-6 gap-y-24 small:gap-y-36 mt-8">
          {products && products.map((item, index) => (
            <li key={index}>
              <Link href={`/product/${item.id}`} className="group">
                <ProductCard item={item} />
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </div>
  )
}