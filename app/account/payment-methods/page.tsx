import Card from "@/components/card";
import CardHeader from "@/components/account/card-header";
import { getPaymentMethod } from "./[paymentID]/actions";
import PaymentMethodList from "@/components/account/payment-method-list";
import { UserPaymentMethod } from "@/lib/types";
import AddInfoButton from "@/components/account/add-info-btn";

export default async function Page() {
  const payments = await getPaymentMethod() as unknown as UserPaymentMethod[];

  return (
    <Card header={<CardHeader title="My Payment Method(s)" action={payments && payments.length === 2 ? undefined :<AddInfoButton link="/account/payment-methods/create" />} />} description="Payment Method information">
      {payments && <PaymentMethodList paymentMethods={payments} />}
      {/* {user && <AddressForm data={user.address} countryOptions={options} />} */}
    </Card>
  )
}