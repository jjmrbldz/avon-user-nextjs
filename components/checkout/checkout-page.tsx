'use client'

import { UserAddress, UserPaymentMethod } from "@/lib/types";
import DefaultAddress from "./default-address";
import { CartItem } from "@/lib/types/Cart";
import PaymentMethods from "./paymen-methods";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { ShopOrderType } from "@/lib/types/ShopOrder";
import { PlaceOrder } from "@/app/checkout/actions";
import { useRouter } from "next/navigation";

interface Props {
  address: UserAddress[] | undefined;
  orders: CartItem[];
  total: number;
  shippingFee: number;
  paymentMethods: UserPaymentMethod[];
}

const concatAddress = (address: UserAddress[] | undefined) => {
  if (!address) return '';
  const defaultAddress = address?.find((item) => item.isDefault);
  if (!defaultAddress) return '';
  const {unitNumber, street, adressLine1, adressLine2, city, region, countryName, postalCode} = defaultAddress;

  return `${unitNumber} ${street} ${adressLine1} ${adressLine2} ${city} ${region} ${countryName} ${postalCode}`;
}

export default function CheckoutPage({address, orders, total, shippingFee, paymentMethods}: Props) {
   const router = useRouter()
  const [formData, setFormdata] = useState<ShopOrderType>({
    paymentMethodID: paymentMethods.find(item => item.isDefault && item.paymentTypeStatusID !== 1)?.paymentMethodID,
    shippingAddress: concatAddress(address),
    shippingMethodID: 1,
    orderTotal: total+shippingFee,
    orderStatusID: 1, // Processing
    paymentStatusID: 1, // Pending
    orderLine: orders
  });
  const [selectedPayment, setSelectedPayment] = useState<number | undefined>(
    paymentMethods.find(item => item.isDefault && item.paymentTypeStatusID !== 1)?.paymentMethodID
  );
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true);
    if (loading) return;
    const defaultAddress = address?.filter(item => item.isDefault == true)[0];
    if (!defaultAddress) {
      toast.warning('Please set your address first!');
      return;
    }
    if (!formData.paymentMethodID) {
      toast.warning('Please select payment method!');
      return;
    }
    try {
      const result = await PlaceOrder(formData);
      toast[result.success ? 'success' : 'error'](result.message);
      if (result.success) router.push('/account/orders/1');
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false);
    }
  }
  
  useEffect(() => {
    setFormdata((prev) => ({
      ...prev,
      paymentMethodID: selectedPayment,
    }))
  }, [selectedPayment]);

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow-lg rounded-xl">
      {/* Delivery Address Section */}
      <DefaultAddress address={address} />
      
      {/* Product Items Section */}
      <div className="border-b pb-4 mb-4">
        <h2 className="text-xl font-semibold mb-2">Order Summary</h2>
        <div className="space-y-3">
        {orders && orders?.map(item => (
          <div key={item.cartItemID} className="flex justify-between">
            <p>{item.name} x{item.quantity}</p>
            <p className="font-semibold">₱ {item.price}</p>
          </div>
        ))}
        </div>
      </div>
      
      {/* Total Section */}
      <div className="border-b pb-4 mb-4">
        <div className="flex justify-between">
          <p>Subtotal</p>
          <p className="font-semibold">₱ {total}</p>
        </div>
        <div className="flex justify-between">
          <p>Shipping</p>
          <p className="font-semibold">₱{shippingFee}</p>
        </div>
        <div className="flex justify-between text-lg font-bold mt-2">
          <p>Total</p>
          <p>₱ {(total || 0) + shippingFee}</p>
        </div>
      </div>
      
      {/* Payment Methods Section */}
      <div>
        <PaymentMethods data={paymentMethods} setSelectedPayment={setSelectedPayment} selectedPayment={selectedPayment} />
      </div>
      
      {/* Checkout Button */}
      <button 
        className="w-full mt-4 py-2 rounded border border-transparent bg-neutral-900 px-6 py-3 text-center font-medium text-neutral-50 hover:bg-neutral-800 aria-disabled:cursor-not-allowed aria-disabled:bg-neutral-500 sm:px-16"
        onClick={submit}
      >
        Place Order
      </button>
    </div>
  )
}