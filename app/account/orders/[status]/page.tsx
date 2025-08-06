import CardHeader from "@/components/account/card-header";
import OrderNav from "@/components/account/order-nav";
import Card from "@/components/card";
import { redirect } from "next/navigation";
import OrderList from "@/components/account/order-list";
import { getOrderCounts, getOrders } from "./actions";

export default async function OrderPage({
  params
}: {
  params: Promise<{status: string}>
}) {
  const { status } = await params;
  const ordersCount = await getOrderCounts();
  const orders = await getOrders({status});
  // console.log('ORDERS', orders)
  return (
    <>
      <OrderNav status={status} ordersCount={ordersCount} />
      <OrderList orders={orders} />
    </>
  )
}