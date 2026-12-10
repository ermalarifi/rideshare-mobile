'use client';

import { useState } from "react";
import { shkruajLeximin } from "@/app/notifikatave/actions";
import type { Notifikim } from "@/lib/notifikatave";

type NotifikimProps = {
  marrësId: string;
  fnShkruaj?: (id: string) => Promise<{ sukses: boolean }>;
  initial?: Notifikim[];
  unread?: number;
};

// Udhëtarja shoh njoftimet për përgjigjen e shoferit dhe lejon atë të lexojë.
export default function Notifikatë({
  marrësId,
  fnShkruaj,
  initial,
  unread: nInitial = 0,
}: NotifikimProps) {
  const shkruaj = fnShkruaj ?? shkruajLeximin;
  const [notifikatët, setNotifikatët] = useState<Notifikim[]>(initial ?? []);
  const [paLexuar, setPaLexuar] = useState(nInitial);
  const [toast, setToast] = useState<string | null>(null);
  const [poHap, setPoHap] = useState(false);

  async function hapNotifikatën(notifikimId: string) {
    if (poHap) return;
    setPoHap(true);
    const rezultati = await shkruaj(notifikimId);
    setPoHap(false);
    if (rezultati?.sukses) {
      setNotifikatët((prev) =>
        prev.map((n) => (n.id === notifikimId ? { ...n, readAt: new Date().toISOString() } : n)),
      );
      setPaLexuar((v) => Math.max(0, v - 1));
      setToast(`Njoftimi ${notifikimId} u lexua.`);
    }
  }

  return (
    <section className="trip-card" data-testid="notifikata">
      <h2>Notifikata</h2>
      <p>🔔 {paLexuar} pa lexuar</p>
      {notifikatët.length === 0 ? (
        <p>Nuk ka notifikata të palexuar për këtë udhëtim.</p>
      ) : (
        notifikatët.map((n) => (
          <article className="trip-card" key={n.id} data-testid={`notifikim-${n.id}`}>
            <p>{n.teksti}</p>
            <p>Statusi: {n.tipi}</p>
            {!n.readAt && (
              <button
                type="button"
                className="action"
                data-testid={`hap-${n.id}`}
                onClick={() => hapNotifikatën(n.id)}
                disabled={poHap}
              >
                {poHap ? "Po presim..." : "Hap kërkesën"}
              </button>
            )}
          </article>
        ))
      )}
      {toast && <p role="status" data-testid="notifikat-i-toast">{toast}</p>}
    </section>
  );
}
