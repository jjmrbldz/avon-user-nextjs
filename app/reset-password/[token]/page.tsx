import ResetPasswordForm from "@/components/reset-password/reset-password-form";
import { validateResetPasswordToken } from "../actions";
import { redirect } from "next/navigation";
import InvalidResetOTP from "@/components/reset-password/invalid-link";
import OTPForm from "@/components/reset-password/otp-form";


export default async function ResetPasswordPage({
  params,
}: {
  params: Promise<{ token: string }>
}) {
  const { token } = await params;

  if (!token) return redirect('/forgot-password');

  const validate = await validateResetPasswordToken(token);
  console.log('VALIDATE TOKEN OTP', validate)
  if (!validate?.success) return <InvalidResetOTP />;

  if (validate.success && !validate.data?.isConfirmed) return <OTPForm token={token} expiresAt={validate.data?.expiresAt} />

  return (
    <ResetPasswordForm userID={validate.data?.userID} token={token} />
  )
}