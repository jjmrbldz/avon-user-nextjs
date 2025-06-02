import CardHeader from "@/components/account/card-header";
import OrderNav from "@/components/account/order-nav";
import Card from "@/components/card";
import { redirect } from "next/navigation";

export default async function Layout({ 
  children,
}: Readonly<{ 
  children: React.ReactNode,
}>) {
  return (
    <Card header={<CardHeader title={"My orders"} />} description="View and manage your orders here">
      {children}
    </Card>
  )
}