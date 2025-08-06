'use client'

import { PaymentMethodFormData, UserPaymentMethod } from "@/lib/types";
import { useState } from "react";
import Input from "../input";
import Button from "../button";
import { toast } from "sonner";
import Select, { SelectProps } from "../select";
import { useRouter } from "next/navigation";
import { updatePaymentMethod } from "@/app/account/payment-methods/[paymentID]/actions";

export default function PaymentMethodForm({
  data, 
  paymentOptions
}: {
  data: UserPaymentMethod | null, 
  paymentOptions: SelectProps['options'];
}) {

  // console.log('payment method', data)
  
  const router = useRouter();
  const [formData, setFormData] = useState<PaymentMethodFormData>(
    data ?? {
      accountNumber: "",
      paymentTypeID: 0,
    }
  );

 

  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    // console.log(e)
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));     
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true)
    // console.log('PAYLOAD', {...formData, paymentMethodID: data?.paymentMethodID})
    const res = await updatePaymentMethod({...formData, paymentMethodID: data?.paymentMethodID});
    toast[res.success ? 'success' : 'error'](res.message);
    if (res.success) router.push('/account/payment-methods');
    setLoading(false);
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid auto-rows-auto grid-cols-1 lg:grid-cols-3 gap-4 mb-4" >
        <div className="">
          <div className="text-sm/6 font-medium mb-3">Payment Method</div>
          <Select name="paymentTypeID" placeholder="Select payment method" options={paymentOptions} value={formData.paymentTypeID} onChange={(e) => handleChange(e)} disabled={!!data} />
          {/* <Input name="countryID" type="text" value={item.countryID} onChange={(e) => handleChange(e, index)} required /> */}
        </div>
        <div className="">
          <div className="text-sm/6 font-medium">Account number</div>
          <Input name="accountNumber" type="text" value={formData.accountNumber} onChange={(e) => handleChange(e)} required />
        </div>
       
      </div>
      <Button type="submit" label="Save" loading={loading} />
    </form>
  )
}