// Cedar Yard page: renders the published tech pack. Works without the assistant.
import { readTechPack } from "../site-actions.js";
import { clock } from "./sound-rules.js";

const $ = (s) => document.querySelector(s);
const DAYS = [["mon", "Mon"], ["tue", "Tue"], ["wed", "Wed"], ["thu", "Thu"], ["fri", "Fri"], ["sat", "Sat"], ["sun", "Sun"]];
function h(tag, attrs = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) k === "text" ? (el.textContent = v) : k === "class" ? (el.className = v) : el.setAttribute(k, v);
  el.append(...kids.flat().filter((k) => k !== null && k !== undefined));
  return el;
}

function sitePlan(site) {
  const NS = "http://www.w3.org/2000/svg";
  const s = (tag, a, text) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(a)) e.setAttribute(k, v); if (text) e.textContent = text; return e; };
  const scale = 2.4, x0 = 20; // metres to SVG units
  const svg = $("#siteplan");
  const line = x0 + site.stage_to_property_line_m * scale, foh = x0 + site.foh_distance_from_stage_m * scale;
  svg.replaceChildren(
    s("rect", { x: 0, y: 0, width: 300, height: 110, fill: "#f0fdf4" }),
    s("rect", { x: x0 - 14, y: 30, width: 14, height: 50, fill: "#14532d", rx: 2 }),
    s("text", { x: x0 - 7, y: 95, "text-anchor": "middle", "font-size": 8, fill: "#14532d" }, "stage"),
    s("rect", { x: foh - 6, y: 48, width: 12, height: 14, fill: "none", stroke: "#475569", "stroke-dasharray": "2 1" }),
    s("text", { x: foh, y: 74, "text-anchor": "middle", "font-size": 8, fill: "#475569" }, `FOH ${site.foh_distance_from_stage_m} m`),
    s("line", { x1: line, y1: 8, x2: line, y2: 102, stroke: "#b91c1c", "stroke-width": 2, "stroke-dasharray": "5 3" }),
    s("text", { x: line + 4, y: 18, "font-size": 8, fill: "#b91c1c" }, `property line ${site.stage_to_property_line_m} m`),
    s("text", { x: line + 4, y: 30, "font-size": 7, fill: "#b91c1c" }, "sound measured here"),
    s("text", { x: 292, y: 60, "text-anchor": "end", "font-size": 8, fill: "#334155" }, "homes ≈ 122 m →"),
  );
}

async function init() {
  let pack;
  try { pack = await readTechPack(); } catch (e) { $("#load-error").hidden = false; $("#load-error").textContent = "Could not load the tech pack: " + e.message; return; }
  $("#synthetic").textContent = pack.synthetic;
  $("#volts").textContent = `${pack.power.supply_volts} V · plan each circuit to ${pack.power.max_load_percent}% of its breaker`;
  $("#circuits").replaceChildren(...pack.power.circuits.map((c) => h("tr", {}, h("td", { text: c.id }), h("td", { text: c.label }), h("td", { text: c.for }), h("td", { class: "num", text: `${c.breaker_amps} A` }), h("td", { class: "num", text: `${c.planning_limit_amps} A` }))));
  $("#maxload-note").textContent = pack.power.max_load_note;
  $("#console").textContent = `${pack.console.model}: ${pack.console.inputs} inputs, phantom on ${pack.console.phantom_inputs}, ${pack.console.aux_sends} aux sends, at ${pack.console.location.toLowerCase()}.`;
  sitePlan(pack.site);
  $("#site-note").textContent = pack.site.residential_note;
  $("#permit").textContent = `${pack.permit.kind}: ${pack.permit.limit_dba} dBA at the ${pack.permit.measured_at}.`;
  $("#permit-hours").replaceChildren(h("tr", {}, ...DAYS.map(([, l]) => h("th", { text: l }))), h("tr", {}, ...DAYS.map(([d]) => h("td", { text: clock(pack.permit.ends[d]) }))));
  $("#permit-note").textContent = pack.permit.note;
  $("#rules").replaceChildren(...pack.house_rules.map((r) => h("li", { text: r })));
  $("#shared-json").textContent = JSON.stringify(pack, null, 2);
}
init();
