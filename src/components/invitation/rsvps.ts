export interface RsvpEntry {
  name: string;
  guests: number;
  ceremonies: string[];
  diet: string;
  wish: string;
  time: string;
}

export type RsvpDraft = Omit<RsvpEntry, "time">;

export const STORAGE_KEY = "sunil_sumita_wedding_invitation_v1";

export const CEREMONIES = ["Mehendi & Haldi", "Wedding", "Reception"];

const defaultRsvps: RsvpEntry[] = [
  {
    name: "Gautam & Basnet Families",
    guests: 10,
    ceremonies: ["Mehendi & Haldi", "Wedding", "Reception"],
    diet: "Vegetarian",
    wish:
      "Wishing Sunil & Sumita (Maya) a lifetime of love, harmony, and endless happiness together!",
    time: new Date().toISOString(),
  },
];

export function loadRsvps(): RsvpEntry[] {
  if (typeof window === "undefined") return defaultRsvps;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultRsvps;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return defaultRsvps;
    return parsed;
  } catch {
    return defaultRsvps;
  }
}

export function escapeHtml(str: string): string {
  return String(str).replace(
    /[&<>"']/g,
    (m) => {
      switch (m) {
        case "&":
          return "&amp;";
        case "<":
          return "&lt;";
        case ">":
          return "&gt;";
        case '"':
          return "&quot;";
        default:
          return "&#39;";
      }
    },
  );
}

export function rsvpStats(entries: RsvpEntry[]) {
  let totalMehendi = 0;
  let totalWedding = 0;
  let totalReception = 0;
  for (const item of entries) {
    const count = parseInt(String(item.guests), 10) || 1;
    if (item.ceremonies.includes("Mehendi & Haldi")) totalMehendi += count;
    if (item.ceremonies.includes("Wedding")) totalWedding += count;
    if (item.ceremonies.includes("Reception")) totalReception += count;
  }
  return { total: entries.length, totalMehendi, totalWedding, totalReception };
}
