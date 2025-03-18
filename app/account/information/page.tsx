import Card from "@/components/card";
import { ArrowLeftStartOnRectangleIcon } from "@heroicons/react/24/outline";
import LogOutButton from "@/components/logout-button";
import InformationForm from "@/components/account/form";
import { getUser, updateUser } from "../actions";
import CardHeader from "@/components/account/card-header";

export default async function Page() {
  const user = await getUser();

  return (
    <Card header={<CardHeader title="My Account" />} description="Profile information">
      {user && <InformationForm data={user} />}
    </Card>
  )
}