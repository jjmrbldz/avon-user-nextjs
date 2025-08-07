"use client"

import { useEffect, useState } from "react";
import Input from "../input";
import { numberOnly } from "@/lib/utils";
import Button from "../button";
import { confirmOTP } from "@/app/reset-password/actions";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function OTPForm({ token, expiresAt }: { token: string; expiresAt: string; }) {
  const router = useRouter();
  const [otp, setOTP] = useState("");
  const [loading, setLoading] = useState(false);
  const [remainingTime, setRemainingTime] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);

    try {

      const res = await confirmOTP(token, otp);
      toast[res.success ? 'success': 'error'](res.message);

    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const expiration = new Date(expiresAt).getTime();

    const interval = setInterval(() => {
      const now = Date.now();
      const diff = expiration - now;

      if (diff <= 0) {
        setRemainingTime("00:00");
        clearInterval(interval);
        toast.error("Your OTP has expired");
        router.push("/forgot-password");
        return;
      }

      const minutes = Math.floor(diff / 1000 / 60);
      const seconds = Math.floor((diff / 1000) % 60);

      setRemainingTime(
        `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`
      );
    }, 1000);

    return () => clearInterval(interval);
  }, [expiresAt, router]);

  return (
    <div className="mx-auto max-w-[500px] shadow-lg p-4">
      <div className="text-lg font-bold mb-4">OTP Confirmation</div>
      <p className="mb-4 text-sm">Please enter your OTP to continue.</p>
      <form onSubmit={submit}>
        <div className="mb-1">
          <div className="text-sm/6 font-medium">OTP</div>
          <Input name="top" type="text" minLength={6} maxLength={6} inputMode="numeric" value={otp} onChange={(e) => setOTP(numberOnly(e.target.value))} required />
        </div>
        <div className="mb-4 text-xs text-neutral-500">
          Your OTP Confirmation code will expire in <span className="font-bold text-neutral-700">{remainingTime}</span>
        </div>
        <Button type="submit" label="Confirm OTP" loading={loading} />
      </form>
    </div>
  )
}