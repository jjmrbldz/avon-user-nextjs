'use client';

import { sendPasswordResetOTP } from "@/app/forgot-password/actions";
import Button from "@/components/button";
import Input from "@/components/input";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import Select from "../select";
import { normalizePHNumber } from "@/lib/utils";

interface FormData {
  email: string;
  phone: string;
}

export default function ForgotPasswordForm() {
  const router = useRouter();
  const [otpMethod, setOTPMethod] = useState<string | "email" | "sms">("email");
  const [formData, setFormData] = useState<FormData>({
    email: "",
    phone: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "phone"? normalizePHNumber(value) : value,
    }));    
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    // console.log(formData);
    if (loading) return;

    setLoading(true);
    try {

      const res = await sendPasswordResetOTP(otpMethod, formData.email, formData.phone);
      // console.log('SEND PASSWORD OTP', res)
      if (res?.success) {
        router.push(`/reset-password/${res.token}`)
        toast.success(res?.message);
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
      <div className="text-lg font-bold mb-4">Forgot your password?</div>
      <p className="mb-4 text-sm">Select where we will send an OTP confirmation before we can reset your password, whether its email or phone number via SMS</p>
      <div className="mb-4">
        <div className="text-sm/6 font-medium">OTP Method</div>
        <Select name="countryID" placeholder="Select Country" options={[{label: "Email", value: "email"}, {label: "Phone", value: "sms", disabled: true}]} value={otpMethod} onChange={(e) => setOTPMethod(e.target.value)} />
      </div>
      <form onSubmit={submit}>
        {otpMethod === "email" ? (
          <div className="mb-4">
            <div className="text-sm/6 font-medium">Email</div>
            <Input name="email" type="email" placeholder="Enter your email" minLength={6} value={formData.email} onChange={handleChange} required />
          </div>
        ) : (
          <div className="mb-4">
            <div className="text-sm/6 font-medium">Phone</div>
            <Input name="phone" type="tel" autoComplete="tel" placeholder="Enter your phone number without area code (e.g. 9126547893)" inputMode="numeric" minLength={10} maxLength={10} value={formData.phone} onChange={handleChange} required />
          </div>
        )}
        <Button type="submit" label="Send OTP" loading={loading} />
      </form>
    </div>
  )
}