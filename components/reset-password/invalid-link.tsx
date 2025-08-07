"use client"

import { ExclamationTriangleIcon } from "@heroicons/react/24/solid";
import Button from "../button";
import { useRouter } from "next/navigation";


export default function InvalidResetOTP() {
  const router = useRouter()
  return (
    <div className="mx-auto max-w-[500px] shadow-lg p-4">
      <div className="flex justify-center mb-2 text-yellow-500">
        <ExclamationTriangleIcon width={100} />
        </div>
        <div className="text-lg text-center font-bold mb-4">OTP Expired!</div>
        <p className="mb-8 text-neutral-500 text-center">Your request to reset your password has expired.</p>
        <Button type="button" label="← Go home" className="max-w-[200px] my-4 mx-auto" onClick={() => router.push('/')} />
    </div>
  )
}