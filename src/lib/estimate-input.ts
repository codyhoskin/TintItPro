export const films = ["Interior Reflective", "Interior Dual-Reflective", "Exterior Reflective", "Exterior Dual-Reflective", "Standard Frosted Film"];
export const stoneFilm = "TuffSkin® – Natural Stone Surface Protection";
export const accessOptions = ["Standard Access", "Ladder", "Scaffolding", "Boom Lift"];
export interface SurfaceData {
  surface: "Window" | "Stone";
  quantity: string;
  width: string;
  length: string;
  film: string;
}
export type Estimate = { subtotal: number; gst: number; total: number };

function dimension(value: string) {
  return typeof value === "string" && /^\d{0,3}(?:\.\d{1,6})?$/.test(value) && Number(value) > 0 && Number(value) <= 240;
}

export function issue(cards: SurfaceData[]): string {
  if (!Array.isArray(cards) || !cards.length) return "Add windows or stone surfaces to start.";
  if (cards.length > 20) return "Please limit this estimate to 20 surfaces.";
  let count = 0;
  for (const [index, card] of cards.entries()) {
    const prefix = "Card " + (index + 1) + ": ";
    if (!card || !["Window", "Stone"].includes(card.surface)) return prefix + "Select a surface.";
    if (typeof card.quantity !== "string" || !/^\d{1,2}$/.test(card.quantity) || !Number(card.quantity)) return prefix + "Enter a positive whole quantity.";
    count += Number(card.quantity);
    if (count > 20) return "Please limit this estimate to 20 surfaces.";
    if (!dimension(card.width) || !dimension(card.length)) return prefix + "Enter both measurements above 0 and up to 240 inches (up to 6 decimal places).";
    if (card.surface === "Window" ? !films.includes(card.film) : card.film !== stoneFilm) return prefix + "Select a film type.";
  }
  return "";
}
