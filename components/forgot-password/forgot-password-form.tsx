'use client';

import { sendPasswordResetLink } from "@/app/forgot-password/actions";
import Button from "@/components/button";
import Input from "@/components/input";
import { CheckCircleIcon } from "@heroicons/react/24/solid";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

interface FormData {
  email: string;
}

export default function ForgotPasswordForm() {
  const router = useRouter();
  const [formData, setFormData] = useState<FormData>({
    email: "",
  });
  const [loading, setLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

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

      const res = await sendPasswordResetLink(formData.email);
      // console.log('password reset link res', res)

      if (res?.success) {
        setEmailSent(true);
        toast.success(res?.message)
      } else {
        toast.error(res?.message)
      }
      // const res = await fetch(`/api/login`, {
      //   method: 'POST',
      //   body: JSON.stringify(formData)
      // });

      // console.log(res);

      // const data = await res.json()

      // if (res.status === 200) {
      //   // router.push('/');
      //   window.location.href = '/'
      // } else {
      //   toast.error(data.message)
      // }

    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-[500px] shadow-lg p-4">
      {!emailSent ? (
        <>
          <div className="text-lg font-bold mb-4">Forgot your password?</div>
          <p className="mb-4 text-sm">Enter your registered email address and we will send you a link to reset your password.</p>
          <form onSubmit={submit}>
            <div className="mb-4">
              <div className="text-sm/6 font-medium">Email</div>
              <Input name="email" type="email" minLength={6} onChange={handleChange} required />
            </div>
            <Button type="submit" label="Send link" loading={loading} />
          </form>
        </>
      ) : (
        <>
          <div className="flex justify-center mb-2 text-green-500">
            <CheckCircleIcon width={100} />
          </div>
          <div className="text-lg text-center font-bold mb-4">Email sent!</div>
          <p className="mb-8 text-neutral-500 text-center">Password reset link has been sent to your email and the link will be active for <strong>15 mins.</strong>, make sure to check your spam/junk folder.</p>
          <Button type="button" label="← Go home" className="max-w-[200px] my-4 mx-auto" onClick={() => router.push('/')} />
        </>
      )}
    </div>
  )
}