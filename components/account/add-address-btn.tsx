'use client'

import { useRouter } from "next/navigation";
import Button from "../button";

export default function AddAddressButton() {
  const router = useRouter()
  return <Button label="Add" className="max-w-24 text-xs p-2 px-2 ml-auto mr-4" onClick={() => router.push('/account/address/create')} />
}