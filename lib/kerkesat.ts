import "server-only";
import { profiliIm } from "./lejet";
import { getSql } from "./db";

export type Kerkesë = {
  id: string;
  udhetimId: string;
  udhetariId: string;
  statusi: string;
};

// Lista e kërkesave për të gjitha udhëtimeve që i takon shoferi të tërikës.
export async function lexoKerkesatPerShofer(shoferId: string): Promise<Kerkesë[]> {
  const p = await profiliIm();
  if (!p) return [];
  const sql = getSql();
  const trips = (await sql`SELECT id FROM udhetimet WHERE shofer_id = ${p.id}`) as { id: string }[];
  const out: Kerkesë[] = [];
  for (const t of trips) out.push(...(await lexoKerkesat(t.id)));
  return out;
}

// Dërgon kërkesën e Artës për një udhëtim të Dritonit: statusi fillon si "në pritje".
export async function dërgoKerkesën(udhetimId: string): Promise<{ sukses: boolean }> {
  const p = await profiliIm();
  const sql = getSql();
  const rows = await sql`
    INSERT INTO kerkesat (udhetim_id, udhetari_id, statusi)
    VALUES (${udhetimId}, ${p?.id ?? ""}, 'në pritje')
    RETURNING id
  `;
  return { sukses: rows.length === 1 };
}

// Lista e kërkesave të përndjeshme për një udhëtim, për shoferin.
export async function lexoKerkesat(udhetimId: string): Promise<Kerkesë[]> {
  const sql = getSql();
  const rows = await sql`
    SELECT id::text AS id, udhetim_id AS udhetimId, udhetari_id AS udhetariId, statusi
    FROM kerkesat
    WHERE udhetim_id = ${udhetimId} AND statusi = 'në pritje'
    ORDER BY created_at DESC
  `;
  return rows as Kerkesë[];
}

// Pranon kërkesën: statusi kalon në "e pranua", një vend bëhet i lirë
// dhe udhëtarin e kërkesës marrë një njoftim personal.
export async function pranoKerkesën(kerkesId: string, udhetimId: string): Promise<{ sukses: boolean }> {
  const sql = getSql();
  const rows = await sql`
    UPDATE kerkesat SET statusi = 'e pranua'
    WHERE id = ${kerkesId} AND udhetim_id = ${udhetimId} AND statusi = 'në pritje'
    RETURNING id, udhetari_id AS udhetariId, statusi
  `;
  const row = (rows as unknown as { id: string; udhetariId: string; statusi: string }[])[0];
  if (!row) return { sukses: false };
  const updateUdhëtimi = await sql`
    UPDATE udhetimet SET vende = GREATEST(vende - 1, 0) WHERE id = ${udhetimId} RETURNING id
  `;
  if (updateUdhëtimi.length !== 1) return { sukses: false };
  const riderId = row.udhetariId;
  const text = `Dritoni e pranoi kërkesën ${row.id} për udhëtimin ${udhetimId}.`;
  const notif = await sql`
    INSERT INTO notifikatat (kerkesa_id, marrës_id, tipi, teksti)
    VALUES (${kerkesId}, ${riderId}, 'përgjigje', ${text})
    RETURNING id
  `;
  return { sukses: notif.length === 1 };
}
