// Cedar Yard's page action: read the tech pack. The same read is shared with other sites in bridge/bridge-actions.js.
import { loadTechPack, withLimits } from "./js/tech-pack.js";

export const TECH_PACK_DESCRIPTION = "Read Cedar Yard's tech pack: supply voltage, max load percent, each power circuit with its breaker amps and planning limit, the house mixer (inputs, phantom, aux sends), distances (stage to property line, front-of-house), residential distance band and district, the permit's dBA limit and sound cut-off by weekday, and house rules. Synthetic demo data. Changes nothing. Call it before answering any question about the venue.";

export async function readTechPack() {
  const pack = await loadTechPack();
  return { ok: true, ...pack, power: { ...pack.power, circuits: withLimits(pack) } };
}

export function registerActions(actions) {
  actions.register({
    name: "get_tech_pack",
    description: TECH_PACK_DESCRIPTION,
    effect: "read",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    execute: readTechPack,
  });
}
