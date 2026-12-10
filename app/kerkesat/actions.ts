"use server";
import { revalidatePath } from "next/cache";
import { dërgoKerkesën as dërgoNëDatabazë, pranoKerkesën as pranoNëDatabazë } from "@/lib/kerkesat";

// Server Action: Arta dërgon kërkesën për udhëtimin e Dritonit.
export async function dërgoKerkesën(udhetimId: string) {
  try {
    const rezultati = await dërgoNëDatabazë(udhetimId);
    if (rezultati?.sukses) revalidatePath("/panel");
    return rezultati;
  } catch {
    return { sukses: false };
  }
}

// Server Action: Shoferi i Dritonit e pranë kërkesën.
export async function pranoKerkesën(kerkesId: string, udhetimId: string) {
  try {
    const rezultati = await pranoNëDatabazë(kerkesId, udhetimId);
    if (rezultati?.sukses) revalidatePath("/panel");
    return rezultati;
  } catch {
    return { sukses: false };
  }
}
