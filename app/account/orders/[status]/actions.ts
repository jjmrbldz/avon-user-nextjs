"use server"

import { db } from "@/lib/db";
import { ValidateToken } from "@/app/actions";
import { Order, OrderCount } from "@/lib/types/ShopOrder";
import { ReviewFormProps } from "@/components/account/order-list";
import { ActionResult } from "@/lib/types/Action";
import { revalidatePath } from "next/cache";
import { Users } from "@/lib/types";

export async function getOrders({status}: any): Promise<Order[] | null> {
  const user =  await ValidateToken();
  if (!user) return null;
  if (!status) return null;
  const connection = await db.getConnection();

  try {
    const [result] = await connection.execute(`
      SELECT 
        so.id,
        JSON_OBJECT(
          'userID', so.user_id,
          'username', b.username,
          'firstName', MAX(bc.first_name),
          'lastName', MAX(bc.last_name),
          'emailAddress', MAX(bc.email_address),
          'phoneNumber', MAX(bc.phone_number)
        ) AS buyerInfo,
        JSON_OBJECT(
          'address', so.shipping_address,
          'methodID', so.shipping_method_id,
          'method', sm.name,
          'statusID', so.order_status_id,
          'status', os.name
        ) AS shippingInfo,
        JSON_OBJECT(
          'methodID', so.payment_method_id,
          'typeID', pm.payment_type_id,
          'provider', pm.provider,
          'accountNumber', pm.account_number,
          'method', pt.value,
          'statusID', so.payment_status_id,
          'status', ops.name
        ) AS paymentInfo,
        so.order_total AS orderTotal,
        so.placed_at AS placedAt,
        so.updated_at AS updatedAt,
        COALESCE(
          IF(COUNT(ol.product_item_id) = 0, JSON_ARRAY(), 
            JSON_ARRAYAGG(
              JSON_OBJECT(
                'productItemID', ol.product_item_id,
                'productID', p.id,
                'categoryID', p.category_id,
                'categoryName', c.name,
                'name', p.name,
                'description', p.description,
                'image', p.image,
                'orderID', ol.order_id,
                'quantity', ol.qty,
                'createdByID', p.created_by,
                'createdByFName', uc.first_name,
                'createdByLName', uc.last_name,
                'variantID', v.id,
                'sku', pi.sku,
                'price', ol.price,
                'inStockQty', pi.in_stock_qty,
                'variantName', v.name,
                'variationOptionID', pc.variation_option_id,
                'variationOptionValue', vo.value
              )
            )
          ), JSON_ARRAY()
        ) AS productItems
      FROM shop_order so
      LEFT JOIN payment_method pm ON pm.id = so.payment_method_id
      LEFT JOIN payment_type pt ON pt.id = pm.payment_type_id
      LEFT JOIN shipping_method sm ON sm.id = so.shipping_method_id
      LEFT JOIN order_status os ON os.id = so.order_status_id
      LEFT JOIN order_payment_status ops ON ops.id = so.payment_status_id
      LEFT JOIN order_line ol ON so.id = ol.order_id
      LEFT JOIN product_item pi ON pi.id = ol.product_item_id
      LEFT JOIN product p ON pi.product_id = p.id
      LEFT JOIN category c ON p.category_id = c.id
      LEFT JOIN users u ON u.id = p.created_by
      LEFT JOIN user_contact uc ON uc.user_id = u.id
      LEFT JOIN users b ON b.id = so.user_id
      LEFT JOIN user_contact bc ON bc.user_id = b.id
      LEFT JOIN product_configuration pc ON pc.product_item_id = pi.id
      LEFT JOIN variation_option vo ON pc.variation_option_id = vo.id
      LEFT JOIN variation v ON v.id = vo.variation_id
      WHERE so.user_id = ? AND so.order_status_id = ?
      GROUP BY so.id
      ORDER BY so.placed_at DESC
    `, [user.id, status]);

    if ((result as any[]).length === 0) return null;

    return result as Order[];
  } catch (error) {
    console.error(error)
    return null;
  } finally {
    connection.release();
  }
}

export async function getOrderCounts(): Promise<OrderCount | null> {
  const user =  await ValidateToken();
  if (!user) return null;

  const connection = await db.getConnection();

  try {
    const [rows] = await connection.execute(`
      SELECT 
        so.order_status_id,
        COUNT(*) AS count
      FROM shop_order so
      WHERE so.user_id = ?
      GROUP BY so.order_status_id
    `, [user.id]);

    if ((rows as any[]).length === 0) return null;

    const statusMap: Record<string, string> = {
      1: 'pending',
      2: 'processing',
      3: 'shipped',
      4: 'delivered',
      5: 'cancelled'
    };

    const result = Object.fromEntries(
      Object.values(statusMap).map(label => [label, 0])
    );

    for (const row of (rows as any[])) {
      const key = statusMap[row.order_status_id];
      if (key) result[key] = row.count;
    }

    console.log('ORDER COUNTS', result)

    return result as unknown as OrderCount;
  } catch (error) {
    console.error(error)
    return null;
  } finally {
    connection.release();
  }
}

export default async function submitReview(payload: ReviewFormProps): Promise<ActionResult> {
  const user: Users = await ValidateToken();
  if (!user) return {message: 'User not found!', success: false};

  const connection = await db.getConnection();
  try {
    const {productItemID, rateValue, comment} = payload;
    await connection.beginTransaction();
    const [result] = await connection.query('INSERT INTO user_reviews (user_id, ordered_product_id, rating_value, comment) VALUES (?, ?, ?, ?)',
      [user.id, productItemID, rateValue, comment]
    );

    await connection.commit();
    // revalidatePath("/account/orders/");
    return {message: 'Review submitted!', success: true}; 
  } catch (error) {
    await connection.rollback();
    return {message: 'Failed', success: false}; 
  } finally {
    connection.release();
  }
}

export async function cancelOrder(id: number) {
  const user: Users = await ValidateToken();
  if (!user) return {message: 'User not found!', success: false};

  const connection = await db.getConnection();
  try {
    const [result] = await connection.query("SELECT * FROM shop_order WHERE id = ? AND order_status_id > 2", [id]);

    if ((result as any[]).length > 0) return {message: 'Order already processed, please reload your page.', success: false}; 

    await connection.beginTransaction();
    await connection.query('UPDATE shop_order SET order_status_id = 5, updated_at = NOW() WHERE id = ?', [id]);

    await connection.commit();
    revalidatePath("/account/orders/");
    return {message: 'Order cancelled.', success: true}; 
  } catch (error) {
    await connection.rollback();
    return {message: 'Failed', success: false}; 
  } finally {
    connection.release();
  }
}