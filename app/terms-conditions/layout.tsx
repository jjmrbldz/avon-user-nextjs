import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms and Conditions | AVON Pateros",
  description: "Review our terms and conditions for using AVON Pateros services and website.",
};

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      {children}
    </>
  )
}