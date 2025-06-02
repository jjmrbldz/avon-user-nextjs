'use client'

import { UserAddress } from "@/lib/types";
import { useRouter } from "next/navigation";

export default function DefaultAddress({address}: {address?: UserAddress[]}) {
  const router = useRouter();
  const defaultAddress = address?.filter(item => item.isDefault == true)[0];

  return (
    <div className="border-b pb-4 mb-4">
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-xl font-semibold ">Delivery Address</h2>
        <button className="text-blue-600 hover:underline" onClick={() => router.push('/account/address')} >Change</button>
      </div>
      {defaultAddress && (
        <p className="text-gray-700">{defaultAddress?.unitNumber} {defaultAddress?.street}, {defaultAddress?.adressLine1} {defaultAddress?.adressLine2}, {defaultAddress?.city}, {defaultAddress?.region}, {defaultAddress?.postalCode}, {defaultAddress?.countryName}</p>
      )}
    </div>
  )
}