'use client'

import { OrderCount } from "@/lib/types/ShopOrder";
import Link from "next/link";

export default function OrderNav({
  status,
  ordersCount
}:{
  status: string;
  ordersCount: OrderCount | null;
}) {
  // console.log(ordersCount)
  return (
    <nav className='flex gap-4 mb-4'>
      <Link href="/account/orders/1" 
        className={`${status === '1' ? 'font-bold border-black' : 'border-transparent'} p-2 border-b-2 border-solid`}
      >
        Pending {ordersCount && ordersCount.pending > 0 && `(${ordersCount.pending})`}
      </Link>
      <Link href="/account/orders/2" 
        className={`${status === '2' ? 'font-bold border-black' : 'border-transparent'} p-2 border-b-2 border-solid`}
      >
        Processing {ordersCount && ordersCount.processing > 0 && `(${ordersCount.processing})`}
      </Link>
      <Link href="/account/orders/3" 
        className={`${status === '3' ? 'font-bold border-black' : 'border-transparent'} p-2 border-b-2 border-solid`}
      >
        Shipped {ordersCount && ordersCount.shipped > 0 && `(${ordersCount.shipped})`}
      </Link>
      <Link href="/account/orders/4" 
        className={`${status === '4' ? 'font-bold border-black' : 'border-transparent'} p-2 border-b-2 border-solid`}
      >
        Delivered {ordersCount && ordersCount.delivered > 0 && `(${ordersCount.delivered})`}
      </Link>
      <Link href="/account/orders/5" 
        className={`${status === '5' ? 'font-bold border-black' : 'border-transparent'} p-2 border-b-2 border-solid`}
      >
        Cancelled {ordersCount && ordersCount.cancelled > 0 && `(${ordersCount.cancelled})`}
      </Link>
    </nav>
  )
}