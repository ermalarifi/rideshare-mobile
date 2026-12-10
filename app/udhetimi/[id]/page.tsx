import Link from "next/link";
import { notFound } from "next/navigation";
import Vendtakimi from "@/components/Vendtakimi";
import Favorit from "@/components/Favorit";
import { ruajFavorit } from "@/app/favorit/actions";
import { gjejUdhetimin } from "@/lib/udhetimet";

export const instant = false;

export default async function Detajet({
  params,
}: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let udhetim;
  try {
    udhetim = await gjejUdhetimin(id);
  } catch {
    return (
      <main>
        <h1>RideShare</h1>
        <p role="alert">Nuk u lidhëm me databazën. Provo përsëri.</p>
        <Link href="/">← Kthehu te lista</Link>
      </main>
    );
  }
  if (!udhetim) notFound();

  return (
    <main>
      <Link href="/">← Kthehu te lista</Link>
      <h1>{udhetim.nisja} – {udhetim.destinacioni}</h1>
      <p>Ora: {udhetim.ora}</p>
      <p>Vendtakimi i propozuar: {udhetim.vendtakimi}</p>
      <p>Vende të lira: {udhetim.vende}</p>
      <Vendtakimi titulli="Zgjidh vendtakimin" />
      {udhetim.vende > 0 ? (
        <Link className="action" href={`/udhetimi/${id}/kerkesa`}>
          Kërko vend
        </Link>
      ) : <button className="action" disabled>Nuk ka vende të lira</button>}
      <Favorit udhetimId={udhetim.id} titulli="Udhëtimi i Dritonit" vende={udhetim.vende} fn={ruajFavorit} />
    </main>
  );
}