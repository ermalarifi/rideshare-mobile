'use client';

import Favorit from "@/components/Favorit";

// Faqja e provës për Java 9: ruajtja e favorit të Artës nuk preket databazën lokale.
export default function Java09Test() {
  return (
    <main>
      <h1>RideShare</h1>
      <p>Arta · Udhëtar</p>
      <p>UDHËTIMI DREJT AAB</p>
      <p>UDHËTIMI 2</p>
      <Favorit
        udhetimId="2"
        titulli="Udhëtimi i Dritonit"
        vende={2}
        fn={async () => ({ sukses: true })}
      />
    </main>
  );
}
