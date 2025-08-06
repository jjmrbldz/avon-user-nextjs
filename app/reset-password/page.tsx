import ResetPasswordForm from "@/components/reset-password/reset-password-form";
import { validateResetPasswordToken } from "./actions";
import InvalidResetLink from "@/components/reset-password/invalid-link";


export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>
}) {
  const {token} = await searchParams;

  if (!token) return <div className="">Verify your email first.</div>

  const validate = await validateResetPasswordToken(token);

  if (!validate?.success) return <InvalidResetLink />

  return (
    <ResetPasswordForm userID={validate.data?.userID} token={token} />
  )
}