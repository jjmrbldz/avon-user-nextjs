"use client"

import { ExclamationTriangleIcon } from "@heroicons/react/24/solid";
import Button from "../button";
import { useRouter } from "next/navigation";


export default function InvalidResetLink() {
  const router = useRouter()
  return (
    <div className="mx-auto max-w-[500px] shadow-lg p-4">
      <div className="flex justify-center mb-2 text-yellow-500">
        <ExclamationTriangleIcon width={100} />
        </div>
        <div className="text-lg text-center font-bold mb-4">Link Invalid!</div>
        <p className="mb-8 text-neutral-500 text-center">Password reset link seems to be expired or already used.</p>
        <Button type="button" label="← Go home" className="max-w-[200px] my-4 mx-auto" onClick={() => router.push('/')} />
    </div>
  )
}