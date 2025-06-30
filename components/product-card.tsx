import clsx from "clsx";
import Image from "next/image";
import product0 from "../public/product-page-0.jpg";
import { ProductInterface } from "@/lib/types/Product";



export function ProductCard({item}: {item: ProductInterface}) {
  return (
    <div className="">
      <div className="rounded-lg relative overflow-hidden bg-neutral-50 shadow-elevation-card-rest rounded-large hover:shadow-lg transition-shadow ease-in-out duration-150 aspect-[4/6] w-full">
      <img
        className="object-cover w-full h-full"
        src={`${process.env.NEXT_PUBLIC_UPLOAD_URL}${item.image[0]}`}
        alt={item.description}
        // className={clsx(
        //   true ? 'lg:col-span-2 lg:row-span-2' : 'hidden lg:block',
        //   'rounded-lg',
        // )}
        style={{objectFit: 'cover'}}
      />
      </div>
      <div className="flex txt-compact-medium mt-4 justify-between">
        <p className="font-normal font-sans text-md text-neutral-700/70 overflow-hidden text-ellipsis max-w-[280px] whitespace-nowrap">{item.name}</p>
        <div className="flex items-center gap-x-2">
          <p className="font-bold font-sans text-md text-ui-fg-muted">₱ {item?.productItems ? item?.productItems[0]?.price ?? '-' : (item?.price || '-')}</p>
        </div>
      </div>
    </div>
  )
}