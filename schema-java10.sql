-- Ekzekuto vetëm në databazën e laboratorit nga Java 10.

CREATE TABLE IF NOT EXISTS kerkesat (
  id BIGSERIAL PRIMARY KEY,
  udhetim_id TEXT NOT NULL REFERENCES udhetimet(id) ON DELETE CASCADE,
  udhetari_id TEXT NOT NULL REFERENCES profilet(github_id) ON DELETE CASCADE,
  statusi TEXT NOT NULL DEFAULT 'në pritje' CHECK (statusi IN ('në pritje', 'e pranua')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS kerkesat_udhetim_id_idx ON kerkesat (udhetim_id);
CREATE INDEX IF NOT EXISTS kerkesat_udhetari_id_idx ON kerkesat (udhetari_id);

SELECT id, udhetim_id, udhetari_id, statusi
FROM kerkesat
ORDER BY created_at DESC;
