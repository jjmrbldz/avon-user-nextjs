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
    const aiRes = await fetch(`${process.env.NEXT_PUBLIC_AI_URL}/recommend/${user.id}`);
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