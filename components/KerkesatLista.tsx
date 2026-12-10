'use client';

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import type { Kerkesë } from "@/lib/kerkesat";
import { pranoKerkesën } from "@/app/kerkesat/actions";

export type PranimiRezultati = { sukses: boolean };

type KerkesatListaProps = {
  kerkesat: Kerkesë[];
  fn?: (kerkesId: string, udhetimId: string) => Promise<PranimiRezultati>;
  autoRefreshMs?: number | null;
};

// Shoferi shoh kërkesat aktive për udhëtimin e tij dhe mund të pranoi një.
export default function KerkesatLista({ kerkesat, fn, autoRefreshMs = null }: KerkesatListaProps) {
  const router = useRouter();
  const [poPran, setPoPran] = useState(false);
  const [mesazhi, setMesazhi] = useState("");
  const prano: (kerkesId: string, udhetimId: string) => Promise<PranimiRezultati> = fn ?? pranoKerkesën;

  useEffect(() => {
    if (!autoRefreshMs) return;
    const timer = setInterval(() => {
      router.refresh();
    }, autoRefreshMs);
    return () => clearInterval(timer);
  }, [autoRefreshMs, router]);

  async function pranoKërkesën(kerkesId: string, udhetimId: string) {
    if (poPran) return;
    setPoPran(true);
    const rezultati = await prano(kerkesId, udhetimId);
    setPoPran(false);
    setMesazhi(
      rezultati?.sukses
        ? "Kërkesa u pranua dhe një vend u bë i lirë."
        : "Kërkesa nuk u pranoi. Provo përsëri.",
    );
  }

  return (
    <section className="trip-list" data-testid="kerkesat-lista">
      <h2>Kërkesat aktive</h2>
      {kerkesat.length === 0 ? (
        <p>Nuk ka kërkesa të përndjeshme për këtë udhëtim.</p>
      ) : (
        kerkesat.map((k) => (
          <article className="trip-card" key={k.id} data-testid="kerkesa-aktive">
            <h3>Kërkesa {k.id}</h3>
            <p>Statusi: {k.statusi}</p>
            <p>Udhetari: {k.udhetariId}</p>
            <button
              type="button"
              className="action"
              data-testid={`prano-${k.id}`}
              onClick={() => pranoKërkesën(k.id, k.udhetimId)}
              disabled={poPran}
            >
              {poPran ? "Po presim pranimin..." : "Prano kërkesën"}
            </button>
          </article>
        ))
      )}
      {mesazhi && <p role="status" data-testid="pranimi-mesazhi">{mesazhi}</p>}
    </section>
  );
}
