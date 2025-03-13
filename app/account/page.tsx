import Card from "@/components/card";
import { ArrowLeftStartOnRectangleIcon } from "@heroicons/react/24/outline";
import LogOutButton from "@/components/logout-button";
import InformationForm from "@/components/account/form";
import { getUser, updateUser } from "./actions";

const CardHeader = () => {
  return (
    <div className="flex items-center justify-between">
      <span>My Account</span>
      <LogOutButton />
    </div>
  )
}

export default async function AccountPage() {
  const user = await getUser();

  return (
    <Card header={<CardHeader />} description="Profile information">
      {user && (
        <InformationForm data={user} />
      )}
    </Card>
  )
}