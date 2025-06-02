'use client'

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Nav() {
  const pathName = usePathname()
  return (
    <nav className='flex gap-4 mb-4'>
      <Link href="/account/information" className={`${pathName === '/account/information' ? 'font-bold border-black' : 'border-transparent'} p-2 border-b-2 border-solid`}>Information</Link>
      <Link href="/account/address"  className={`${pathName === '/account/address' ? 'font-bold border-black' : 'border-transparent'} p-2 border-b-2 border-solid`}>Address</Link>
      <Link href="/account/payment-methods"  className={`${pathName === '/account/payment-methods' ? 'font-bold border-black' : 'border-transparent'} p-2 border-b-2 border-solid`}>Payment Method</Link>
      <Link href="/account/orders/1"  className={`${pathName.includes('/account/orders') ? 'font-bold border-black' : 'border-transparent'} p-2 border-b-2 border-solid`}>Orders</Link>
    </nav>
  )
}