'use client';

import Favorit from "@/components/Favorit";
import Kerkesa from "@/components/Kerkesa";
import KerkesatLista from "@/components/KerkesatLista";

// Faqja e provës për Java 10: dy ekran, një gjendje.
export default function Java10Test() {
  return (
    <main>
      <h1>RideShare</h1>
      <p>Shoferi · Dritoni</p>
      <p>UDHËTIMI DREJT AAB</p>
      <p>UDHËTIMI 2</p>
      <p>Ferizaj → AAB</p>
      <p>Nisja 08:15</p>
      <p>Vende të lira: 2</p>
      <p>Statusi: Aktiv</p>

      <section className="trip-card" data-testid="kerkesa">
        <h2>Kërkesa e Artës</h2>
        <p>Pa kërkesë</p>
        <p>Ende pa kërkesë</p>
        <p>Gjendja u lexua nga serveri</p>
        <p>Përditësim automatik çdo 5 sekonda</p>
        <Kerkesa
          udhetimId="2"
          titulli="Kërkesa për Ferizaj → AAB"
          fn={async () => ({ sukses: true })}
        />
      </section>

      <KerkesatLista
        kerkesat={[
          { id: "1", udhetimId: "2", udhetariId: "Arta", statusi: "në pritje" },
        ]}
        fn={async (_kerkesId, _udhetimId) => ({ sukses: true })}
        autoRefreshMs={5000}
      />

      <Favorit
        udhetimId="2"
        titulli="Udhëtimi i Dritonit"
        vende={2}
        fn={async () => ({ sukses: true })}
      />
    </main>
  );
}
