"use client"

import Button from "@/components/button";
import { generateCode, sendMail } from "../actions";
import { verificationCodeEmailTemplate } from "@/lib/utils";
import ForgotPasswordForm from "@/components/forgot-password/forgot-password-form";

export default function VerifyPage() {

  const handleSend = async () => {
    await sendMail(
      'jejo.baldoza@gmail.com', 
      "Verfiction Code", 
      verificationCodeEmailTemplate(await generateCode())
    );
  }

  return (
    <ForgotPasswordForm />
  )
}