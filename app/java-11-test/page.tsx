'use client';

import Notifikatë from "@/components/Notifikatë";

// Faqja e provës për Java 11: njoftimi personal i përgjigjes së shoferit.
export default function Java11Test() {
  return (
    <main>
      <h1>RideShare</h1>
      <p>Arta · Udhëtar</p>
      <p>UDHËTIMI 2</p>
      <p>Ferizaj → AAB</p>
      <p>Nisja 08:15</p>
      <p>Vende të lira: 1</p>
      <Notifikatë
        marrësId="Arta"
        initial={[
          {
            id: "42",
            kerkesaId: "42",
            marrësId: "Arta",
            tipi: "përgjigje",
            teksti: "Dritoni e pranoi kërkesën K-42 për udhëtimin 2.",
            createdAt: "2026-11-26T20:00:00Z",
            readAt: null,
          },
        ]}
        unread={1}
        fnShkruaj={async (id: string) => ({ sukses: true })}
      />
    </main>
  );
}
