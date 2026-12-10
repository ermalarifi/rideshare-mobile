-- Ekzekuto vetëm në databazën e laboratorit nga Java 9.

CREATE TABLE IF NOT EXISTS favorit (
  id BIGSERIAL PRIMARY KEY,
  udhetim_id TEXT NOT NULL REFERENCES udhetimet(id) ON DELETE CASCADE,
  udhetari_id TEXT NOT NULL REFERENCES profilet(github_id) ON DELETE CASCADE,
  UNIQUE (udhetim_id, udhetari_id)
);

CREATE INDEX IF NOT EXISTS favorit_udhetim_id_idx ON favorit (udhetim_id);
CREATE INDEX IF NOT EXISTS favorit_udhetari_id_idx ON favorit (udhetari_id);

SELECT f.id, f.udhetim_id, u.nisja, u.destinacioni, u.ora, u.vendtakimi, u.vende
FROM favorit f
JOIN udhetimet u ON u.id = f.udhetim_id
WHERE f.udhetari_id = 'DEMO-UDHETAR'
ORDER BY f.id;
