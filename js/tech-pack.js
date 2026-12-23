// Loads Cedar Yard's published tech pack. Used by the page and by the bridge frame,
// so partners and the page always read the same file.
export async function loadTechPack() {
  const res = await fetch(new URL("../data/tech-pack.json", import.meta.url), { cache: "no-store" });
  if (!res.ok) throw new Error(`The tech pack answered ${res.status}.`);
  return res.json();
}

/** The planning limit per circuit, from the venue's own house rule. */
export function withLimits(pack) {
  const pct = pack.power.max_load_percent;
  return pack.power.circuits.map((c) => ({ ...c, planning_limit_amps: Math.round(c.breaker_amps * pct) / 100 }));
}
