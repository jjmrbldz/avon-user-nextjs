"use server"

import { ValidateToken } from "@/app/actions";
import { db } from "@/lib/db";
import { Users } from "@/lib/types";
import { ActionResult } from "@/lib/types/Action";
import { CartPayload, CartType } from "@/lib/types/Cart";

export async function AddToCart(payload: CartPayload): Promise<ActionResult> {
  const user: Users = await ValidateToken();
  if (!user) return {message: 'User not found!', success: false};
  const connection = await db.getConnection();
  try {
    console.log('ADD TO CART PAYLOAD', payload)
    const { productItemID, quantity } = payload;

    if (!productItemID || !quantity) return {message: 'Please choose a variant or set quantity first!', success: false};
    const [cartResult] = await connection.query('SELECT * FROM cart where user_id = ?', [user.id]);

    let cartResultID: number | null = null;

    if ((cartResult as CartType[]).length > 0) {
      await connection.beginTransaction();
      cartResultID = (cartResult as CartType[])[0].id;

      await connection.execute(
        `
          INSERT INTO
          cart_item
          (cart_id, product_item_id, qty)
          VALUES
          (?, ?, ?)
        `,
        [cartResultID, productItemID, quantity]
      );
    } else {

      const [cartInsertResult] = await connection.execute(
        `
          INSERT INTO
          cart
          (user_id)
          VALUES
          (?)
        `,
        [user.id]
      );
  
      const cartInertID: number = (cartInsertResult as any).insertId;

      await connection.execute(
        `
          INSERT INTO
          cart_item
          (cart_id, product_item_id, qty)
          VALUES
          (?, ?, ?)
        `,
        [cartInertID, productItemID, quantity]
      );
    }

    await connection.commit();
    return {message: 'Added to cart!', success: true};

  } catch (error) {
    console.error(error)
    await connection.rollback();
    return {message: 'Failed adding to cart', success: false}; 
  } finally {
    connection.release();
  }
}

export async function logViewProduct(id?: string) {
  const user: Users = await ValidateToken(false);
  if (!user) return {message: 'User not found!', success: false};
  const connection = await db.getConnection();
  try {
    await connection.beginTransaction();
    await connection.execute(
      `
        INSERT INTO
        product_views_logs
        (user_id, product_id)
        VALUES
        (?, ?)
      `,
      [user.id, id]
    );
    await connection.commit();
    return {message: 'Product log success', success: true};
  } catch (error) {
    console.error(error)
    await connection.rollback();
    return {message: 'Failed to log product view', success: false}; 
  } finally {
    connection.release();
  }
}