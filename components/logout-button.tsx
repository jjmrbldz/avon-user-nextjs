'use client'

import { LogoutAction } from "@/lib/actions";
import { ArrowLeftStartOnRectangleIcon } from "@heroicons/react/24/outline";

export default function LogOutButton() {
  const handleLogout =  () => {
    LogoutAction();
  }
  return (
    <div className="" onClick={handleLogout} >
      <ArrowLeftStartOnRectangleIcon className="cursor-pointer" width={20}  />
    </div>
  )
}