"use server"

import { ValidateToken } from "@/app/actions";
import { deleteCartItem } from "@/app/cart/actions";
import { db } from "@/lib/db";
import { Users } from "@/lib/types";
import { ActionResult } from "@/lib/types/Action";
import { ShopOrderType } from "@/lib/types/ShopOrder";

export async function PlaceOrder(data: ShopOrderType): Promise<ActionResult> {
  const user: Users = await ValidateToken();
  if (!user) return {message: 'User not found!', success: false};

  const connection = await db.getConnection();
  try {
    
    const { 
      paymentMethodID, 
      shippingAddress, 
      shippingMethodID,
      orderTotal,
      orderStatusID,
      paymentStatusID,
      orderLine
    } = data;
    if (!paymentMethodID) return {message: 'Please select payment method!', success: false}; 
    console.log({ 
      paymentMethodID, 
      shippingAddress, 
      shippingMethodID,
      orderTotal,
      orderStatusID,
      paymentStatusID,
      orderLine
    });
    await connection.beginTransaction();

    const [shopOrderInsertResult] = await connection.execute(
      `
        INSERT INTO
        shop_order
        (user_id, payment_method_id, shipping_address, shipping_method_id, order_total, order_status_id, payment_status_id)
        VALUES
        (?, ?, ?, ?, ?, ?, ?)
      `,
      [user.id, paymentMethodID, shippingAddress, shippingMethodID, orderTotal, orderStatusID, paymentStatusID]
    );
    const shopOrderInsertID: number = (shopOrderInsertResult as any).insertId;

    for (const item of orderLine) {
      await connection.execute(
        `
          INSERT INTO
          order_line
          (product_item_id, order_id, qty, price)
          VALUES
          (?, ?, ?, ?)
        `,
        [item.productItemID, shopOrderInsertID, item.quantity, item.totalPrice]
      );

      await deleteCartItem(item.cartItemID);
    }
    await connection.commit();
    return {message: 'Place order success', success: true}; 
  } catch (error) {
    console.error(error)
    await connection.rollback();
    return {message: 'Place order failed', success: false}; 
  } finally {
    connection.release();
  }
}

export default async function getShippingFee() {
  const user: Users = await ValidateToken();
  if (!user) return 0;

  const connection = await db.getConnection();

  try {
    const [result] = await connection.execute('SELECT * FROM shipping_method');
    console.log(result)

    if ((result as any[]).length === 0) return 0;
    return parseInt((result as any[])[0].price || '0');
  } catch (error) {
    console.error(error);
    return 0
  } finally {
    connection.release();
  }
}