'use client';

import { useState, useTransition } from "react";
import { ruajFavorit } from "@/app/favorit/actions";

export type FavoritRezultati = { sukses: boolean };

type FavoritProps = {
  udhetimId: string;
  titulli?: string;
  vende?: number;
  fn?: (udhetimId: string) => Promise<FavoritRezultati>;
};

// Arta shton një udhëtim të Dritonit si favorit. Suksesi kërkohet nga serveri;
// kërkesa rezervimi nuk ekziston këtë javë.
export default function Favorit({
  udhetimId,
  titulli = "Udhëtimi i Dritonit",
  vende = 2,
  fn,
}: FavoritProps) {
  const ruaj: (id: string) => Promise<FavoritRezultati> = fn ?? ruajFavorit;
  const [tëPreferuarat, setTëPreferuarat] = useState(0);
  const [ylli, setYlli] = useState(false);
  const [poKërkoj, setPoKërkoj] = useState(false);
  const [mesazhi, setMesazhi] = useState("");
  const [pending, startTransition] = useTransition();

  async function ruajUdhëtimin() {
    if (poKërkoj || pending) return;
    setPoKërkoj(true);
    setMesazhi("Po presim konfirmimin e serverit.");
    const rezultati = await ruaj(udhetimId);
    setPoKërkoj(false);
    if (rezultati?.sukses) {
      setYlli(true);
      setTëPreferuarat(1);
      setMesazhi("U ruajt te të preferuarat.");    } else {
      setYlli(false);
      setTëPreferuarat(0);
      setMesazhi("Nuk u ruajt. Provo përsëri.");
    }
  }

  return (
    <section className="trip-card" data-testid="favorit">
      <h2>{titulli}</h2>
      <p>Arta · Udhëtar</p>
      <p>UDHËTIMI DREJT AAB</p>
      <p>UDHËTIMI {udhetimId}</p>
      <p>Dritoni</p>
      <p>Ferizaj → AAB</p>
      <p>Nisja: 08:15</p>
      <p>Vende: {vende}</p>
      <p>
        Dritoni: {vende} vende. Nuk merr kërkesë rezervimi.
      </p>

      <button
        type="button"
        className="action"
        data-testid="ruaj-udhëtimin"
        onClick={ruajUdhëtimin}
        disabled={poKërkoj || pending}
      >
        {poKërkoj ? "Po presim konfirmimin e serverit." : ylli ? "★ I ruajtur" : "☆ Ruaj udhëtimin"}
      </button>

      <p data-testid="favorit-count">Të preferuarat: {tëPreferuarat}</p>
      <p>Preferim personal · jo rezervim</p>

      {poKërkoj && <p role="status" data-testid="favorit-po-kerkojm">Po presim konfirmimin e serverit.</p>}
      {mesazhi && !poKërkoj && <p role="status" data-testid="favorit-mesazhi">{mesazhi}</p>}

      {!poKërkoj && ylli && (
        <p>
          ★ I ruajtur — Pas përgjigjes së suksesshme, mesazhi i pritjes largohet. Preferimi është i lidhur me
          përdoruesin e kyçur dhe me këtë udhëtim. Dritoni: {vende} vende. Nuk merr kërkesë rezervimi.
        </p>
      )}
      {!poKërkoj && !ylli && (
        <p>☆ Nuk është te të preferuarat. Nis me një udhëtim të paruajtur.</p>
      )}
    </section>
  );
}
