'use server'

import { db } from "@/lib/db";
import { ProductInterface } from "@/lib/types/Product";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import { redirect } from "next/navigation";
import { SelectProps } from "@/components/select";
import { CategoryInterface } from "@/lib/types/Category";
import { randomInt } from "crypto";
import { transporter } from "@/lib/transporter";

export async function getProduct({id, catID}: {id?: string; catID?: string}) {
  const connection = await db.getConnection();
  const productId = id;
  const categoryID = catID;
  console.log('CAT ID', categoryID)
  try {
    const [result] = await connection.execute(`
      SELECT 
        p.id,
        p.name,
        p.description,
        p.category_id AS categoryID,
        p.image,
        c.name AS categoryName,
        p.created_by AS createdByID,
        MAX(uc.first_name) AS createdByFName,
        MAX(uc.last_name) AS createdByLName,
        MAX(pi.price) AS price,
        COALESCE(
          IF(COUNT(pi.id) = 0, JSON_ARRAY(), 
            JSON_ARRAYAGG(
              JSON_OBJECT(
                'createdByID', p.created_by,
                'createdByFName', uc.first_name,
                'createdByLName', uc.last_name,
                'productID', p.id,
                'categoryID', p.category_id,
                'variantID', v.id,
                'name', p.name,
                'productItemID', pi.id,
                'sku', pi.sku,
                'price', pi.price,
                'inStockQty', pi.in_stock_qty,
                'variantName', v.name,
                'variationOptionID', pc.variation_option_id,
                'variationOptionValue', vo.value,
                'variationOptionHexCode', vo.hex_code
              )
            )
          ), JSON_ARRAY()
        ) AS productItems
      FROM product p
      JOIN category c ON p.category_id = c.id
      LEFT JOIN users u ON u.id = p.created_by
      LEFT JOIN user_contact uc ON uc.user_id = u.id
      LEFT JOIN product_item pi ON pi.product_id = p.id
      LEFT JOIN product_configuration pc ON pc.product_item_id = pi.id
      LEFT JOIN variation_option vo ON pc.variation_option_id = vo.id
      LEFT JOIN variation v ON v.id = vo.variation_id
      ${productId ? "WHERE p.id = ?" : ""}
      ${categoryID ? "WHERE c.id = ?" : ""}
      GROUP BY p.id;
    `,
    productId || categoryID ? [productId || categoryID] : []);

    if ((result as ProductInterface[]).length === 0) return null;

    const formattedRows = (result as any[]).map((row: any) => ({
      ...row,
      image: row.image ? JSON.parse(row.image) : [],
    }));

    return productId ?  formattedRows[0] as ProductInterface : formattedRows as ProductInterface[];

  } catch (error) {
    console.error(error);
    return null;
  } finally {
    connection.release();
  }
}

export async function ValidateToken(shouldRedirect = true) {
  const cookieStore = await cookies();
  const token = cookieStore.get("userToken")?.value;

  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/validateToken`, {
      method: 'POST',
      body: JSON.stringify(token),
      headers: { 'Cookie': cookieStore.toString() }
    });
    const data = await res.json();

    if (res.status === 200) {
      return data;
    } else {
      if (shouldRedirect) {
        redirect('/login');
      }
    }
  } catch (error) {
    console.error('Server Token validation error:', error);
    if (shouldRedirect) {
      redirect('/login');
    }
  }
  
}

export async function signJWT(payload: object) {
  const cookieStore = await cookies();
  const token = jwt.sign(payload, process.env.JWT_SECRET ?? "my_secret_key", {
    expiresIn: "1d",
  });
  cookieStore.set({
    name: 'userToken',
    value: token,
    httpOnly: true,
    path: '/'
  });
  return token;
}

export async function getCountryOptions(): Promise<SelectProps['options']> {
  const connection = await db.getConnection();
  
  try {
    const [countryOptions] = await connection.query(`SELECT * FROM country;`);


    const countries = (countryOptions as any[]).map(item => ({label: item.name, value: item.id}))

    return countries as SelectProps['options'];
  } catch (error) {
    return [] as SelectProps['options'];
  } finally {
    connection.release();
  }
}

export async function getCategories(): Promise<CategoryInterface[]> {
   const connection = await db.getConnection();
  try {

    const [result] = await connection.query("SELECT * FROM category");
    // console.log(result)

    if ((result as any[]).length === 0) return [];
    return result as unknown as CategoryInterface[];
  } catch (error) {
    console.error(error);
    return [];
  } finally {
    connection.release();
  }
}

export async function generateCode() {
  const code = String(randomInt(100000, 999999));
  return code;
}

export async function sendMail(recipient: string, subject: string, html: string) {
  try {
    const send = await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: recipient,
      subject: subject,
      html: html,
    });
    console.log('SEND MAIL', send);
  } catch (error) {
    console.error(error);
  }
}

export async function sendSMS(recipient: string, message: string) {
  
  try {

    const res = await fetch(process.env.SEMAPHORE_API_URL!, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        apikey: process.env.SEMAPHORE_API_KEY!,
        sendername: process.env.SEMAPHORE_API_SENDERNAME!,
        number: recipient,
        message: message,
      }),
    });
    const data = await res.json();

    console.log('SEND TEXT RESPONSE', data);

  } catch (error) {
    console.error(error);
  }
}