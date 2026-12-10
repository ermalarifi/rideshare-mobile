import "server-only";
import { profiliIm } from "./lejet";
import { getSql } from "./db";

export type Favorit = {
  id: string;
  udhetimId: string;
  nisja: string;
  destinacioni: string;
  ora: string;
  vendtakimi: string;
  vende: number;
};

// Lista e favoritëve të përdoruesit të tërikës së të gjithë udhëtimeve të shoferit.
export async function lexoFavorit(): Promise<Favorit[]> {
  const p = await profiliIm();
  if (!p) return [];
  const sql = getSql();
  const rows = await sql`
    SELECT f.id::text AS favorit_id, f.udhetim_id AS udhetimId, u.nisja, u.destinacioni, u.ora, u.vendtakimi, u.vende
    FROM favorit f
    JOIN udhetimet u ON u.id = f.udhetim_id
    WHERE f.udhetari_id = ${p.id}
    ORDER BY f.id
  `;
  return rows as Favorit[];
}

// Shkruan një udhëtim të Dritonit si favorit të Artës. Nuk krijohet kërkesë rezervimi.
export async function ruajFavorit(udhetimId: string): Promise<{ sukses: boolean }> {
  const p = await profiliIm();
  const sql = getSql();
  const rows = await sql`
    INSERT INTO favorit (udhetim_id, udhetari_id)
    VALUES (${udhetimId}, ${p?.id ?? ""})
    ON CONFLICT (udhetim_id, udhetari_id) DO NOTHING
    RETURNING id
  `;
  return { sukses: rows.length === 1 };
}
