'use client';

import { useState } from "react";
import { dërgoKerkesën } from "@/app/kerkesat/actions";

export type KerkesaRezultati = { sukses: boolean };

type KerkesaProps = {
  udhetimId: string;
  fn?: (udhetimId: string) => Promise<KerkesaRezultati>;
  titulli?: string;
};

// Artës dërgon kërkesën për udhëtimin e Dritonit.
export default function Kerkesa({ udhetimId, fn, titulli = "Kërkesa për udhëtimin" }: KerkesaProps) {
  const dërgo: (id: string) => Promise<KerkesaRezultati> = fn ?? dërgoKerkesën;
  const [poKërkoj, setPoKërkoj] = useState(false);
  const [mesazhi, setMesazhi] = useState("");

  async function dërgoKërkesën() {
    if (poKërkoj) return;
    setPoKërkoj(true);
    const rezultati = await dërgo(udhetimId);
    setPoKërkoj(false);
    setMesazhi(
      rezultati?.sukses
        ? "Kërkesa u dërgua te shoferi për këtë udhëtim."
        : "Kërkesa nuk u dërgua. Provo përsëri.",
    );
  }

  return (
    <section className="trip-card" data-testid="kerkesa">
      <h2>{titulli}</h2>
      <p>Arta · Udhëtar</p>
      <p>UDHËTIMI {udhetimId}</p>
      <button
        type="button"
        className="action"
        data-testid="dërgo-kerkesën"
        onClick={dërgoKërkesën}
        disabled={poKërkoj}
      >
        {poKërkoj ? "Po dërgojmë kërkesën..." : "Dërgo kërkesën"}
      </button>
      {mesazhi && <p role="status" data-testid="kerkesa-mesazhi">{mesazhi}</p>}
    </section>
  );
}
