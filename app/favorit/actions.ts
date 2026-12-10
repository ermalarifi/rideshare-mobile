"use server";
import { ruajFavorit as ruajNëDatabazë } from "@/lib/favorit";

// Server Action e Artës që ruajt një udhëtim të Dritonit si favorit.
export async function ruajFavorit(udhetimId: string) {
  try {
    return await ruajNëDatabazë(udhetimId);
  } catch {
    return { sukses: false };
  }
}
