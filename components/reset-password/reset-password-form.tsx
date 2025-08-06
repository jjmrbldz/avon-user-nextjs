'use client';

import { sendPasswordResetLink } from "@/app/forgot-password/actions";
import { resetPassword } from "@/app/reset-password/actions";
import Button from "@/components/button";
import Input from "@/components/input";
import { CheckCircleIcon } from "@heroicons/react/24/solid";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

interface FormData {
  userID: number;
  password: string;
}

export default function ResetPasswordForm({userID, token} : {userID: number, token: string}) {
  const router = useRouter();
  const [formData, setFormData] = useState<FormData>({
    userID: userID,
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [resetSuccess, setResetSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));    
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    // console.log(formData);
    if (loading) return;

    setLoading(true);
    try {

      const res = await resetPassword({token, ...formData});
      // console.log('password reset res', res)

      if (res?.success) {
        setResetSuccess(true);
        toast.success(res?.message)
      } else {
        toast.error(res?.message)
      }

    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-[500px] shadow-lg p-4">
      {!resetSuccess ? (
        <>
          <div className="text-lg font-bold mb-4">Reset Password</div>
          <p className="mb-4 text-sm">Thank you for verifying it's you, please enter your new password below.</p>
          <form onSubmit={submit}>
            <div className="mb-4">
              <div className="text-sm/6 font-medium">New Password</div>
              <Input name="password" type="password" minLength={6} onChange={handleChange} required />
            </div>
            <Button type="submit" label="Reset Password" loading={loading} />
          </form>
        </>
      ) : (
        <>
          <div className="flex justify-center mb-2 text-green-500">
            <CheckCircleIcon width={100} />
          </div>
          <div className="text-lg text-center font-bold mb-4">Success!</div>
          <p className="mb-8 text-neutral-500 text-center">Your password has been reset, you can login now with your new password.</p>
          <Button type="button" label="Login" className="max-w-[200px] my-4 mx-auto" onClick={() => router.push('/login')} />
        </>
      )}
    </div>
  )
}