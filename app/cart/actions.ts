"use server"

import { Users } from "@/lib/types";
import { ValidateToken } from "../actions";
import { db } from "@/lib/db";
import { CartItem } from "@/lib/types/Cart";
import { revalidatePath } from "next/cache";


export default async function getCartItems(): Promise<CartItem[] | null> {
  const user: Users = await ValidateToken();
  if (!user) return null;
  const connection = await db.getConnection();
  try {
    const [result] = await connection.execute(`
      SELECT
        MIN(cr.id) AS cartID,
        MIN(cri.id) AS cartItemID,
        cri.product_item_id AS productItemID,
        CAST(SUM(cri.qty) AS UNSIGNED) AS quantity,
        CAST(SUM(cri.qty * pi.price) AS UNSIGNED) AS totalPrice,
        p.id AS productID,
        p.name,
        p.description,
        p.category_id AS categoryID,
        c.name AS categoryName,
        p.image,
        pi.sku,
        pi.price,
        pi.in_stock_qty AS inStockQty,
        v.id AS variantID,
        v.name AS variantName,
        pc.variation_option_id AS variationOptionID,
        vo.value AS variationOptionValue
      FROM cart_item cri
      LEFT JOIN cart cr on cr.id = cri.cart_id  
      LEFT JOIN product_item pi on pi.id = cri.product_item_id
      LEFT JOIN product_configuration pc ON pc.product_item_id = pi.id
      LEFT JOIN variation_option vo ON pc.variation_option_id = vo.id
      LEFT JOIN variation v ON v.id = vo.variation_id
      LEFT JOIN product p ON p.id = pi.product_id
      LEFT JOIN category c ON p.category_id = c.id
      WHERE cr.user_id = ?
      GROUP BY cri.product_item_id, pc.variation_option_id
    `,
    [user.id]);

    const formattedRows = (result as any[]).map((row: any) => ({
      ...row,
      image: row.image ? JSON.parse(row.image) : [],
    }));
    // console.log('Cart Items', formattedRows)
    return formattedRows;

  } catch (error) {
    console.error(error);
    return null;
  } finally {
    connection.release();
  }
}

export async function deleteCartItem(id: CartItem['cartItemID']) {
  const user: Users = await ValidateToken();
  if (!user) return {message: 'User not found!', success: false};
  const connection = await db.getConnection();
  try {
    
    const [result] = await connection.execute(`
      SELECT * FROM cart_item WHERE product_item_id = ?
    `,
    [id]);
    const cartItemResult = Array.isArray(result) && result.length > 0 ? result[0] : null;

    console.log('CART ITEM TO DELETE', cartItemResult)

    if (!cartItemResult) return {message: 'Product not found!', success: false};

    await connection.beginTransaction();
    await connection.execute(`
      DELETE FROM cart_item WHERE product_item_id = ?
    `,
    [id]);

    await connection.execute(`
      DELETE FROM cart WHERE id = ? AND user_id = ?
    `,
    [(cartItemResult as any).cart_id, user.id]);
    
    await connection.commit();
    return {message: 'Item deleted!', success: true}

  } catch (error) {
    console.error(error);
    await connection.rollback();
    return {message: 'Someting went wrong!', success: false}
  } finally {
    connection.release();
    revalidatePath('/cart')
  }
}