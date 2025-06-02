import { NextRequest, NextResponse } from "next/server";
import { db } from '@/lib/db';

export async function GET(req: NextRequest) {
  const connection = await db.getConnection();
  try {
    if (req.method !== 'GET') return NextResponse.json({message: 'Method not allowed'}, {status: 405});

    const url = new URL(req.url);
    const productId = url.searchParams.get("id");

    const [result] = await connection.execute(`
      SELECT 
        p.id,
        p.name,
        p.description,
        p.category_id AS categoryID,
        p.image,
        c.name AS categoryName,
        COALESCE(
          IF(COUNT(pi.id) = 0, JSON_ARRAY(), 
            JSON_ARRAYAGG(
              JSON_OBJECT(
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
                'variationOptionValue', vo.value
              )
            )
          ), JSON_ARRAY()
        ) AS productItems
      FROM product p
      JOIN category c ON p.category_id = c.id
      LEFT JOIN product_item pi ON pi.product_id = p.id
      LEFT JOIN product_configuration pc ON pc.product_item_id = pi.id
      LEFT JOIN variation_option vo ON pc.variation_option_id = vo.id
      LEFT JOIN variation v ON v.id = vo.variation_id
      ${productId ? "WHERE p.id = ?" : ""}
      GROUP BY p.id;
    `,
    productId ? [productId] : []);

    if ((result as any[]).length === 0) return NextResponse.json({message: 'No result found'}, {status: 404});
    const formattedRows = (result as any[]).map((row: any) => ({
      ...row,
      image: row.image ? JSON.parse(row.image) : [],
    }));
    return NextResponse.json(productId ? formattedRows[0] : productId, {status: 200});
  } catch (error) {
      console.error(error);
      return NextResponse.json({message: 'Something went wrong'}, {status: 500});
  } finally {
    connection.release();
  }
}