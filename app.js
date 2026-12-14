// Generic search, filter and download app. Set COLUMNS to the fields to show
// and FILTERS to the column names used for the county, city and ZIP menus.
const COLUMNS = ["name", "city", "county", "zip"];
const FILTERS = { county: "county", city: "city", zip: "zip" };
const MAX_ROWS = 500;

const $ = (id) => document.getElementById(id);
let rows = [], shown = [];

function parseCSV(text) {
  const out = []; let row = [], f = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"' && text[i + 1] === '"') { f += '"'; i++; } else if (c === '"') q = false; else f += c; }
    else if (c === '"') q = true;
    else if (c === ",") { row.push(f); f = ""; }
    else if (c === "\n" || c === "\r") { if (c === "\r" && text[i + 1] === "\n") i++; row.push(f); out.push(row); row = []; f = ""; }
    else f += c;
  }
  if (f || row.length) { row.push(f); out.push(row); }
  const h = out.shift();
  return out.filter((r) => r.length === h.length).map((r) => Object.fromEntries(h.map((k, i) => [k, r[i]])));
}
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function fill(id, col) {
  const vals = [...new Set(rows.map((r) => r[col]).filter(Boolean))].sort();
  $(id).insertAdjacentHTML("beforeend", vals.map((v) => `<option>${esc(v)}</option>`).join(""));
}

function render() {
  const q = $("search").value.trim().toLowerCase();
  shown = rows.filter((r) =>
    Object.entries(FILTERS).every(([id, col]) => !$(id).value || r[col] === $(id).value) &&
    (!q || COLUMNS.some((c) => String(r[c]).toLowerCase().includes(q))));
  $("count").textContent = `${shown.length.toLocaleString()} of ${rows.length.toLocaleString()} rows` + (shown.length > MAX_ROWS ? `; showing the first ${MAX_ROWS}. Download for all of them.` : ".");
  $("results").innerHTML = `<table><thead><tr>${COLUMNS.map((c) => `<th scope="col">${esc(c)}</th>`).join("")}</tr></thead><tbody>${
    shown.slice(0, MAX_ROWS).map((r) => `<tr>${COLUMNS.map((c) => `<td>${esc(r[c])}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
}

function download() {
  if (!shown.length) return;
  const keys = Object.keys(shown[0]);
  const cell = (v) => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);
  const csv = [keys.join(","), ...shown.map((r) => keys.map((k) => cell(String(r[k]))).join(","))].join("\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  a.download = "filtered.csv"; a.click(); URL.revokeObjectURL(a.href);
}

fetch("data/latest.csv").then((r) => r.text()).then((t) => {
  rows = parseCSV(t);
  Object.entries(FILTERS).forEach(([id, col]) => fill(id, col));
  ["search", ...Object.keys(FILTERS)].forEach((id) => $(id).addEventListener(id === "search" ? "input" : "change", render));
  $("dl-view").addEventListener("click", download);
  render();
});
