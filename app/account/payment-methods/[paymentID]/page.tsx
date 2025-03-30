
import AddressForm from "@/components/account/address-form";
import { getPaymentMethod, getPaymentOptions } from "./actions";
import { getCountryOptions } from "@/app/actions";
import Card from "@/components/card";
import CardHeader from "@/components/account/card-header";
import PaymentMethodForm from "@/components/account/payment-method-form";
import { UserPaymentMethod } from "@/lib/types";


export default async function AddressFormPage({
  params
}: {
  params: Promise<{paymentID: string}>
}) {
  const { paymentID } = await params;
  const options = await getPaymentOptions();
  const paymentMethod = await getPaymentMethod(paymentID) as unknown as UserPaymentMethod | null;

  return (
    <Card header={<CardHeader title={paymentID !== 'create' ? "Edit Payment Method" : "Add Payment Method"} />} description="Payment Method form">
      <PaymentMethodForm data={paymentMethod ?? null} paymentOptions={options} />
    </Card>
  )
}