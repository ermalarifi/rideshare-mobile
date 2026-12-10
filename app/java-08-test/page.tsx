import Vendtakimi from "@/components/Vendtakimi";

// Faqe prove pa login dhe pa Neon: përdor të dhëna fiktive lokale.
export default function Java08Test() {
  return (
    <main>
      <h1>RideShare</h1>
      <p>Arta · udhëtimi i Dritonit</p>
      <p>Udhëtimi 2 · Ferizaj → AAB · 08:15</p>
      <p>Simulim për klasë · të dhëna fiktive</p>
      <Vendtakimi titulli="Vendtakimi i Artës" />
    </main>
  );
}
