import { getUser } from "@/app/account/actions";
import { getPaymentMethod } from "@/app/account/payment-methods/[paymentID]/actions";
import getCartItems from "@/app/cart/actions";
import CheckoutPage from "@/components/checkout/checkout-page";
import { UserPaymentMethod } from "@/lib/types";
import getShippingFee from "./actions";

export default async function Page() {
  const user = await getUser();
  const orders = await getCartItems();
  const paymentMethods = await getPaymentMethod() as unknown as UserPaymentMethod[];
  const shippingFee = await getShippingFee();

  const total = orders && orders.length > 0 && orders.reduce((acc, { totalPrice }) => {
    acc += totalPrice; // Accumulate the totalPrice
    return acc; // Ensure to return the accumulator
  }, 0);
  // const shippingFee = 50;

  return (
    <CheckoutPage 
      address={user?.address} 
      orders={orders || []} 
      total={total as unknown as number}
      shippingFee={shippingFee}
      paymentMethods={paymentMethods}
    />
  );
}
