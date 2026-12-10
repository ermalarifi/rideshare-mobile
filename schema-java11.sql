-- Ekzekuto vetëm në databazën e laboratorit nga Java 11.

CREATE TABLE IF NOT EXISTS notifikatat (
  id BIGSERIAL PRIMARY KEY,
  kerkesa_id BIGINT NOT NULL REFERENCES kerkesat(id) ON DELETE CASCADE,
  marrës_id TEXT NOT NULL REFERENCES profilet(github_id) ON DELETE CASCADE,
  tipi TEXT NOT NULL DEFAULT 'përgjigje',
  teksti TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  read_at TIMESTAMPTZ
);

CREATE INDEX IF NOT EXISTS notifikatat_marrës_id_idx ON notifikatat (marrës_id);
CREATE INDEX IF NOT EXISTS notifikatat_kerkesa_id_idx ON notifikatat (kerkesa_id);

SELECT id, kerkesa_id, marrës_id, tipi, teksti, created_at, read_at
FROM notifikatat
ORDER BY created_at DESC;
