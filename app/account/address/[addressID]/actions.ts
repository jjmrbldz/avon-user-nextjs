"use server"

import { ValidateToken } from "@/app/actions";
import { db } from "@/lib/db";
import { UserAddress } from "@/lib/types";


export async function getAddress(id?: string): Promise<UserAddress | null> {
  console.log('ADDRESS ID',id);
  const user =  await ValidateToken();
  if (!user) return null;

  const connection = await db.getConnection();
  try {
    const [result] = await connection.execute(`
      SELECT 
        ua.user_id AS userID,
        a.id AS addressID,
        ua.is_default AS isDefault,
        ua.label,
        a.unit_number AS unitNumber,
        a.street,
        a.address_line1 AS adressLine1,
        a.address_line2 AS adressLine2,
        a.city,
        a.region,
        a.postal_code AS postalCode,
        c.id AS countryID,
        c.name AS countryName
      FROM address a
      LEFT JOIN country c ON c.id = a.country_id 
      LEFT JOIN user_address ua ON ua.address_id = a.id
      WHERE a.id = ? AND ua.user_id = ?
      GROUP BY a.id, ua.user_id, ua.is_default, ua.label;
      `, 
      [id, user.id]
    );

    
    if ((result as UserAddress[]).length === 0) return null;
    const formattedResult = (result as UserAddress[]).map((row: UserAddress) => ({
      ...row,
      isDefault: Boolean(row.isDefault)
    }));
    console.log('ADDRESS',formattedResult)
    return formattedResult[0] || null;
  } catch (error) {
    console.error("Error getting user:", error);
    return null;
  } finally {
    connection.release();
  }
}