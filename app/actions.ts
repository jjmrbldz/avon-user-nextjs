import { db } from "@/lib/db";
import { ProductInterface } from "@/lib/types/Product";

export async function getProduct(id?: string) {
  const connection = await db.getConnection();
  const productId = id;
  try {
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

    connection.release();

    if ((result as ProductInterface[]).length === 0) return null;

    const formattedRows = (result as any[]).map((row: any) => ({
      ...row,
      image: row.image ? JSON.parse(row.image) : [],
    }));

    return productId ?  formattedRows[0] as ProductInterface : formattedRows as ProductInterface[];

  } catch (error) {
    console.error(error);
    return null;
  }
}