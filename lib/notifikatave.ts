import "server-only";
import { getSql } from "./db";

export type Notifikim = {
  id: string;
  kerkesaId: string;
  marrësId: string;
  tipi: string;
  teksti: string;
  createdAt: string;
  readAt: string | null;
};

// Krijon njoftim për udhëtarin pas përgjigjes së shoferit.
export async function krijoNotifikatën(kerkesId: string, marrësId: string, tipi: string, teksti: string): Promise<{ sukses: boolean }> {
  const sql = getSql();
  const rows = await sql`
    INSERT INTO notifikatat (kerkesa_id, marrës_id, tipi, teksti)
    VALUES (${kerkesId}, ${marrësId}, ${tipi}, ${teksti})
    RETURNING id::text AS id, kerkesa_id AS kerkesaId, marrës_id AS marrësId, tipi, teksti, created_at AS createdAt, read_at AS readAt
  `;
  return { sukses: rows.length === 1 };
}

// Lista e njoftimeve të përdoruesit të tërikës.
export async function lexoNotifikatët(marrësId: string): Promise<Notifikim[]> {
  const sql = getSql();
  const rows = await sql`
    SELECT id::text AS id, kerkesa_id AS kerkesaId, marrës_id AS marrësId, tipi, teksti, created_at AS createdAt, read_at AS readAt
    FROM notifikatat
    WHERE marrës_id = ${marrësId}
    ORDER BY created_at DESC
  `;
  return rows as Notifikim[];
}

// Numër i palexuar të njoftimeve për të gjithë atë marrës.
export async function numërIpaLexuar(marrësId: string): Promise<number> {
  const sql = getSql();
  const rows = await sql`
    SELECT COUNT(*)::int AS count
    FROM notifikatat
    WHERE marrës_id = ${marrësId} AND read_at IS NULL
  `;
  const r = rows as unknown as { count: number }[];
  return Number(r[0]?.count ?? 0);
}

// Shkruaj njoftimin si të lexuar.
export async function shkruajLeximin(id: string): Promise<{ sukses: boolean }> {
  const sql = getSql();
  const rows = await sql`
    UPDATE notifikatat SET read_at = now()
    WHERE id = ${id}
    RETURNING id
  `;
  return { sukses: rows.length === 1 };
}
