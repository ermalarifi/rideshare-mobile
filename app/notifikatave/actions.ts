"use server";
import { krijoNotifikatën as krijoNëDatabazë, shkruajLeximin as shkruajNëDatabazë } from "@/lib/notifikatave";

// Server Action: krijo njoftim për udhëtarin pas përgjigjes së shoferit.
export async function krijoNotifikatën(kerkesId: string, marrësId: string, tipi: string, teksti: string) {
  try {
    return await krijoNëDatabazë(kerkesId, marrësId, tipi, teksti);
  } catch {
    return { sukses: false };
  }
}

// Server Action: shkruaj njoftimin si të lexuar.
export async function shkruajLeximin(id: string) {
  try {
    return await shkruajNëDatabazë(id);
  } catch {
    return { sukses: false };
  }
}
