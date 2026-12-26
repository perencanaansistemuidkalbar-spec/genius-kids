/* Penghubung kejadian dan pembukaan aplikasi. Dimuat terakhir. */
"use strict";
const run = (T, n, ...a) => { try { const r = T[n]?.(...a); r?.catch?.(x => { console.error(x); toast("Ada yang gagal. Coba lagi."); }); } catch (x) { console.error(x); toast("Ada yang gagal. Coba lagi."); } };
document.addEventListener("click", ev => { const b = ev.target.closest("[data-a]"); if (b && !b.disabled) return run(A, b.dataset.a, b.dataset.v || ""); const n = ev.target.closest("#nn"); if (n) { const r = n.getBoundingClientRect(); NN.d.push([(ev.clientX - r.left) / r.width, (ev.clientY - r.top) / r.height, NN.c]); render(); } });
document.addEventListener("submit", ev => { ev.preventDefault(); const f = ev.target; if (f.dataset.s) run(SUB, f.dataset.s, f.dataset.v || "", f); });
const ketik = el => el.tagName === "TEXTAREA" || (el.tagName === "INPUT" && (el.type === "text" || el.type === "range"));
document.addEventListener("input", ev => { const el = ev.target; if (el.dataset.i && ketik(el)) run(I, el.dataset.i, el); });
document.addEventListener("change", ev => { const el = ev.target; if (el.dataset.i && !ketik(el)) run(I, el.dataset.i, el); });
document.addEventListener("keydown", ev => {
  const t = ev.target; if ((ev.key === "Enter" || ev.key === " ") && t.matches?.("g[data-a]")) { ev.preventDefault(); return run(A, t.dataset.a, t.dataset.v); }
  if (t.matches?.("input,textarea,select") || $("#dlg").open) return; const i = ["ArrowUp", "ArrowRight", "ArrowDown", "ArrowLeft"].indexOf(ev.key); if (i < 0) return;
  if (V.v === "otak" && M?.id === "labirin" && !M.done) { ev.preventDefault(); A.jalan(i); } else if (V.v === "kerjakan" && i % 2 && att()) A.soal(att().at + (i === 1 ? 1 : -1));
});
let seret = -1; document.addEventListener("dragstart", ev => { const l = ev.target.closest?.(".urut li"); if (l) { seret = +l.dataset.j; ev.dataTransfer.setData("text/plain", ""); } });
document.addEventListener("dragover", ev => { if (seret >= 0 && ev.target.closest?.(".urut li")) ev.preventDefault(); });
document.addEventListener("drop", ev => { const l = ev.target.closest?.(".urut li"); if (l && seret >= 0) { ev.preventDefault(); pindah(seret, +l.dataset.j); } seret = -1; });
const tip = ev => { const b = ev.target.closest?.("[data-tip]"), t = $("#tip"); if (!b) return t.classList.remove("on"); t.textContent = b.dataset.tip; const r = b.getBoundingClientRect(); t.classList.add("on"); t.style.left = Math.max(8, Math.min(innerWidth - t.offsetWidth - 8, r.left + r.width / 2 - t.offsetWidth / 2)) + "px"; t.style.top = Math.max(8, r.top - t.offsetHeight - 8) + "px"; };
document.addEventListener("pointerover", tip); document.addEventListener("focusin", tip);
$("#dlg").addEventListener("close", () => { $("#dlg").innerHTML = ""; });
addEventListener("hashchange", () => { const h = location.hash.slice(1); if (TOP.includes(h) && h !== V.v) go(h); });
addEventListener("offline", () => toast("Kamu sedang offline. Jawaban tetap tersimpan di perangkat ini."));
addEventListener("online", () => { for (const id in S.docs) S.push(id, 200); });
addEventListener("pagehide", () => { try { sessionStorage.setItem("gk1:v", JSON.stringify(V)); } catch {} });
/* gambar ulang tanpa mengganggu yang sedang mengetik */
let pernah = 0; function soft() { if (!pernah || $("#dlg").open) return; const f = document.activeElement; if (f?.matches?.("#main input,#main textarea,#main select") && !($("[data-s=mulai]") && fam())) return; pilihAnak(); const y = scrollY; render(); scrollTo(0, y); }
const pilihAnak = () => { if (!cur()) { const k = kids(); if (k.length === 1) kidId = k[0].id; } };
S.on = () => soft();
if (S.web && "serviceWorker" in navigator && location.protocol === "https:" || location.hostname === "localhost" && S.web) navigator.serviceWorker.register("sw.js").catch(() => {});
let belajarSejak = Date.now(); setInterval(() => { const r = fam()?.rest; if (r && !document.hidden && !examOn() && Date.now() - belajarSejak > r * 6e4) { belajarSejak = Date.now(); toast("Waktunya istirahat sebentar. Lihat ke kejauhan, minum, dan regangkan badan."); } }, 3e4);
(async () => { await S.boot(); pernah = 1; pilihAnak(); const h = location.hash.slice(1); if (TOP.includes(h)) V.v = h; try { const v = JSON.parse(sessionStorage.getItem("gk1:v")); if (v && VIEW[v.v] && cur()) V = v; } catch {} render(1); if (cur()) for (const a of attsOf(kidId)) if (a.st === "in_progress" && a.end && a.end < Date.now()) { submitAtt(a, a.end); S.put("a-" + a.id, a); toast(`Waktu ujian "${a.title}" sudah habis, jadi jawabannya dikumpulkan.`); render(); } })();
