import Card from "@/components/card";
import { getUser } from "../actions";
import CardHeader from "@/components/account/card-header";
import { getCountryOptions } from "@/app/actions";
import AddressList from "@/components/account/address-list";
import AddAddressButton from "@/components/account/add-address-btn";

export default async function Page() {
  const options = await getCountryOptions();
  const user = await getUser();

  return (
    <Card header={<CardHeader title="My Address(es)" action={<AddAddressButton />} />} description="Address information">
      {user && <AddressList addresses={user.address} />}
      {/* {user && <AddressForm data={user.address} countryOptions={options} />} */}
    </Card>
  )
}