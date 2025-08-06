'use client'

import { UserPaymentMethod } from "@/lib/types";
import { useRouter } from "next/navigation";
import { Dispatch, SetStateAction, useState } from "react";

export default function PaymentMethods({
  data,
  setSelectedPayment,
  selectedPayment
}:{
  data: UserPaymentMethod[];
  setSelectedPayment: Dispatch<SetStateAction<number | undefined>>;
  selectedPayment: number | undefined;
}) {
  const router = useRouter();

  const handleChange = (paymentMethodID: number) => {
    setSelectedPayment(paymentMethodID);
    // console.log("Selected Payment Method ID:", paymentMethodID);
  };

  return (
    <>
      <div className="flex justify-between">
        <h2 className="text-xl font-semibold mb-2">Payment Method</h2>
        <button className="text-blue-600 hover:underline" onClick={() => router.push('/account/payment-methods')} >Change</button>
      </div>
      <div className="space-y-2">
        {data && data.map(item => (
          <label key={item.paymentMethodID} className={`flex items-center space-x-2 ${item.paymentTypeStatusID == 1 ? 'cursor-not-allowed text-slate-500' : 'cursor-pointer'} `}>
            <input 
              type="radio" 
              name="payment" 
              className="form-radio" 
              checked={selectedPayment === item.paymentMethodID} 
              onChange={() => handleChange(item.paymentMethodID)}
              disabled={item.paymentTypeStatusID == 1}
            />
            <span>{item.value}</span>
            {item.paymentTypeStatusID == 1 && (
              <span className="text-red-500 text-sm"> [{item.paymentTypeStatusValue}]</span>
            )}
          </label>
        ))}
      </div>
    </>
  )
}