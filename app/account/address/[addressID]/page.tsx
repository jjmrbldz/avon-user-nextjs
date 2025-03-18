
import AddressForm from "@/components/account/address-form";
import { getAddress } from "./actions";
import { getCountryOptions } from "@/app/actions";
import Card from "@/components/card";
import CardHeader from "@/components/account/card-header";


export default async function AddressFormPage({
  params
}: {
  params: Promise<{addressID: string}>
}) {
  const { addressID } = await params;
  const options = await getCountryOptions();
  const address = await getAddress(addressID);

  return (
    <Card header={<CardHeader title={addressID !== 'create' ? "Edit Address" : "Add Address"} />} description="Address form">
      <AddressForm data={address ?? null} countryOptions={options} />
    </Card>
  )
}