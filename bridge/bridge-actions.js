// What Cedar Yard shares with other agent sites through its action bridge.
// Only public facts (the published tech pack), so every site may read it ("*").
// Nothing here reads the page or anything a visitor did.
import { TECH_PACK_DESCRIPTION, readTechPack } from "../site-actions.js";

export function registerActions(actions) {
  actions.register({
    name: "get_tech_pack",
    description: TECH_PACK_DESCRIPTION,
    effect: "read",
    availability: "bridge",
    callerOrigins: ["*"],
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    execute: readTechPack,
  });
}
