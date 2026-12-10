export function displayPrice(value: number | null) {
  if (value === null) return "Harga belum ditetapkan";
  return value === 0 ? "Gratis" : `Rp ${value.toLocaleString("id-ID")}`;
}

export const proposedPlans = [
  ["Essential","Undangan dan informasi hari acara"],
  ["Premium","Cerita pasangan dan pengalaman tamu"],
  ["Signature","Arahan visual dan kurasi aset khusus"],
] as const;
