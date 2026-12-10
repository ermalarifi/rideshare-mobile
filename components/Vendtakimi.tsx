'use client';

import { useState } from "react";

// Etiketat për testin automatik. I mbajmë në një vend të vetëm që të
// ndryshohen lehtësisht sipas tabelës së udhëzimit.
export const TESTID = {
  fushe: "vendtakimi-input",
  konfirmo: "konfirmo-vendtakimin",
  konfirmuar: "vendtakimi-konfirmuar",
  vendndodhja: "vendndodhja-btn",
  pritja: "po-kerkojm-vendndodhjen",
  mesazhi: "mesazhi-vendndodhjes",
  provo: "provo-serisht",
} as const;

type Statusi = "idle" | "loading" | "success" | "denied" | "unavailable" | "timeout" | "unsupported" | "error";

export default function Vendtakimi({ titulli = "Vendtakimi" }: { titulli?: string }) {
  // Dy vlera, dy kuptime: teksti që po shkruhet dhe zgjedhja e konfirmuar.
  const [teksti, setTeksti] = useState("");
  const [vendtakimi, setVendtakimi] = useState("");
  // Kërkesa nis vetëm nga klikimi; asnjë lexim gjatë renderimit.
  const [statusi, setStatusi] = useState<Statusi>("idle");
  const [mesazhi, setMesazhi] = useState("");
  const [saktEsia, setSaktEsia] = useState<number | null>(null);

  function konfirmo() {
    const pastruar = teksti.trim();
    if (!pastruar) {
      setMesazhi("Shkruaj vendtakimin para se të konfirmosh.");
      return;
    }
    setVendtakimi(pastruar);
    setMesazhi("Vendtakimi u konfirmua.");
  }

  function kurMerretPozicioni(position: GeolocationPosition) {
    const metra = Math.round(position.coords.accuracy);
    setSaktEsia(metra);
    setMesazhi(`Pozicioni u mor · saktësia rreth ${metra} m`);
    setStatusi("success");
  }

  function kurDeshtonLeximi(error: GeolocationPositionError) {
    if (error.code === 1) {
      setMesazhi("Leja u refuzua. Shkruaj vendtakimin vetë.");
      setStatusi("denied");
    } else if (error.code === 2) {
      setMesazhi("Pozicioni nuk është i disponueshëm. Shkruaj vendtakimin vetë.");
      setStatusi("unavailable");
    } else if (error.code === 3) {
      setMesazhi("Koha mbaroi. Provo sërish ose shkruaj vendtakimin vetë.");
      setStatusi("timeout");
    } else {
      setMesazhi("Leximi dështoi. Shkruaj vendtakimin vetë.");
      setStatusi("error");
    }
  }

  function kerkoVendndodhjen() {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setStatusi("unsupported");
      setMesazhi("Kjo pajisje nuk e mbështet vendndodhjen. Shkruaj vendtakimin vetë.");
      return;
    }
    setMesazhi("");
    setStatusi("loading");
    navigator.geolocation.getCurrentPosition(
      kurMerretPozicioni,
      kurDeshtonLeximi,
      { timeout: 10000 },
    );
  }

  const mundTeProvohet = statusi === "timeout" || statusi === "unavailable" || statusi === "error";

  return (
    <section className="trip-card" data-testid="vendtakimi">
      <h2>{titulli}</h2>

      <label htmlFor="fushe-vendtakimi">Shkruaj vendtakimin</label>{" "}
      <input
        id="fushe-vendtakimi"
        data-testid={TESTID.fushe}
        value={teksti}
        onChange={(e) => setTeksti(e.target.value)}
        placeholder="p.sh. Biblioteka"
      />{" "}
      <button type="button" className="action" data-testid={TESTID.konfirmo} onClick={konfirmo}>
        Konfirmo në telefon
      </button>

      <p data-testid={TESTID.konfirmuar}>
        Vendtakimi i konfirmuar: <strong>{vendtakimi || "—"}</strong>
      </p>

      <button
        type="button"
        className="action"
        data-testid={TESTID.vendndodhja}
        onClick={kerkoVendndodhjen}
        disabled={statusi === "loading"}
      >
        Përdor vendndodhjen time
      </button>

      {statusi === "loading" && (
        <p role="status" data-testid={TESTID.pritja}>Po kërkojmë vendndodhjen…</p>
      )}
      {mesazhi && <p role="status" data-testid={TESTID.mesazhi}>{mesazhi}</p>}
      {saktEsia !== null && statusi === "success" && <p>Saktësia: {saktEsia} m</p>}
      {mundTeProvohet && (
        <button type="button" className="action" data-testid={TESTID.provo} onClick={kerkoVendndodhjen}>
          Provo sërish
        </button>
      )}
    </section>
  );
}
