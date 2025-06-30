'use server'

import { db } from "@/lib/db";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Users } from "./types";
import { ValidateToken } from "@/app/actions";
import { ProductInterface } from "./types/Product";

export async function LogoutAction() {
  const cookieStore = await cookies();
  cookieStore.delete('userToken'); 
  redirect("/login"); 
}

export async function GetRecommendedProducts() {
  const user: Users = await ValidateToken();
  if (!user) return null;
  const connection = await db.getConnection();
  try {
    const aiRes = await fetch(`${process.env.NEXT_PUBLIC_AI_URL}/recommend/${user.id}`).catch(() => {throw Error('AI Server Error')});
    const { recommendations } = await aiRes.json();

    if (!recommendations || recommendations.length === 0) return null;

    const placeholders = recommendations.map(() => '?').join(',');
    const [rows] = await connection.query(
      `SELECT p.id, p.name, p.description, p.image, MAX(pi2.price) AS price FROM product p LEFT JOIN product_item pi2 ON pi2.product_id = p.id WHERE p.id IN (${placeholders}) GROUP BY p.id`,
      recommendations
    );

    console.log('AI Recommendation', recommendations, rows);

    return rows as ProductInterface[];
  } catch (error) {
    console.error(error)
    return null;
  } finally {
    connection.release();
  }
}

export async function GetAIProductSearch(searchQuery: string) {
  const connection = await db.getConnection();
  try {
    const aiRes = await fetch(`${process.env.NEXT_PUBLIC_AI_URL}/search?query=${searchQuery}`).catch(() => {throw Error('AI Server Error')});
    const { filters } = await aiRes.json();
    console.log('AI SEARCH RESPONSE', filters)

    if (!filters) return null;

    const values: any[] = [];
    const where: string[] = [];

    // Category filter
    if (filters.category) {
      where.push(`c.name = ?`);
      values.push(filters.category);
    }
    if (filters.subcategory) {
      where.push(`sc.name = ?`);
      values.push(filters.subcategory);
    }

    // Color filter (vo.value as color when hex_code IS NOT NULL)
    if (filters.color?.length) {
      where.push(`(vo.hex_code IS NOT NULL AND vo.value IN (${filters.color.map(() => '?').join(',')}))`);
      values.push(...filters.color);
    }

    // Size filter (vo.value as size when hex_code IS NULL)
    if (filters.size?.length) {
      where.push(`(vo.hex_code IS NULL AND vo.value IN (${filters.size.map(() => '?').join(',')}))`);
      values.push(...filters.size);
    }

    // Price max
    if (filters.priceMax !== undefined) {
      where.push(`pi2.price <= ?`);
      values.push(filters.priceMax);
    }

    const whereClause = where.length ? `WHERE ${where.join(' AND ')}` : '';

    const query = `
      SELECT 
        p.id,
        MAX(p.image) AS image,
        MAX(pi2.id) AS productItemID,
        MAX(c.name) AS category,
        MAX(sc.name) AS subcategory,
        MAX(p.name) AS name, 
        MAX(p.description) AS description, 
        MAX(CASE 
          WHEN vo.hex_code IS NULL OR vo.hex_code = '' THEN NULL 
          ELSE vo.value 
        END) AS color,
        MAX(CASE 
          WHEN vo.hex_code IS NOT NULL AND vo.hex_code != '' THEN NULL 
          ELSE vo.value 
        END) AS size,
        MAX(pi2.price) AS price
      FROM product_configuration pc
      LEFT JOIN product_item pi2 ON pi2.id = pc.product_item_id 
      LEFT JOIN product p ON p.id = pi2.product_id 
      LEFT JOIN category c ON p.category_id = c.id
      LEFT JOIN category sc ON p.subcategory_id = sc.id
      LEFT JOIN variation_option vo ON vo.id = pc.variation_option_id
      ${whereClause}
      GROUP BY p.id
    `;

    console.log('SEARCH EXEC QUERY', query, values)

    const [rows] = await connection.query(query, values);

    if ((rows as ProductInterface[]).length === 0) return null;

    const formattedRows = (rows as any[]).map((row: any) => ({
      ...row,
      image: row.image ? JSON.parse(row.image) : [],
    }));

    console.log('AI SEARCH RESULT', rows)
    return formattedRows as ProductInterface[]; 

  } catch (error) {
    console.error(error)
    return null;
  } finally {
    connection.release();
  }
}