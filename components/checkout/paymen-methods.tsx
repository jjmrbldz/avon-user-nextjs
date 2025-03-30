'use client'

import { UserPaymentMethod } from "@/lib/types";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function PaymentMethods({data}:{data: UserPaymentMethod[]}) {
  const router = useRouter();

  const [selectedPayment, setSelectedPayment] = useState<number | null>(
    data.find(item => item.isDefault)?.paymentMethodID || null
  );

  const handleChange = (paymentMethodID: number) => {
    setSelectedPayment(paymentMethodID);
    console.log("Selected Payment Method ID:", paymentMethodID);
  };

  return (
    <>
      <div className="flex justify-between">
        <h2 className="text-xl font-semibold mb-2">Payment Method</h2>
        <button className="text-blue-600 hover:underline" onClick={() => router.push('/account/payment-methods')} >Change</button>
      </div>
      <div className="space-y-2">
        {data && data.map(item => (
          <label key={item.paymentMethodID} className="flex items-center space-x-2 cursor-pointer">
            <input 
              type="radio" 
              name="payment" 
              className="form-radio" 
              checked={selectedPayment === item.paymentMethodID} 
              onChange={() => handleChange(item.paymentMethodID)}
            />
            <span>{item.value}</span>
          </label>
        ))}
      </div>
    </>
  )
}