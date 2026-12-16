import { accessOptions, films, issue, stoneFilm, type SurfaceData } from "@/lib/estimate-input";

const rates = new Map([...films, stoneFilm].map((film, i) => [film, [13, 15, 21, 24, 13, 55][i]]));
const equipment = new Map(accessOptions.map((name, i) => [name, [0, 150, 450, 1450][i]]));

// Keep area in millionths of an inch squared until the entire project is priced.
function units(input: string) {
  const [whole, fraction = ""] = input.split(".");
  return BigInt(whole + fraction.padEnd(6, "0"));
}

export async function POST(request: Request) {
  const data = await request.json().catch(() => null);
  if (!data || issue(data.cards) || !equipment.has(data.access)) {
    return Response.json({ error: "Invalid project" }, { status: 400 });
  }
  const cards: SurfaceData[] = data.cards;
  const windows = cards.some(card => card.surface === "Window");
  const divisor = BigInt(144) * BigInt(10 ** 12);
  const film = cards.reduce((sum, card) => sum + units(card.width) * units(card.length)
    * BigInt(card.quantity) * BigInt(rates.get(card.film)!), BigInt(0));
  const base = film + BigInt(windows ? 200 : 0) * divisor;
  const minimum = BigInt(349) * divisor;
  const project = (base > minimum ? base : minimum) + BigInt(windows ? equipment.get(data.access)! : 0) * divisor;
  const subtotal = Number((project * BigInt(100) + divisor / BigInt(2)) / divisor);
  const gst = Math.floor((subtotal * 5 + 50) / 100);
  return Response.json({ subtotal, gst, total: subtotal + gst });
}
