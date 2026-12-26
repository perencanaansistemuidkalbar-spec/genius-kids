/* node tests/uji.js : memeriksa bank soal, aturan nilai, dan hadiah */
const fs = require("fs"), vm = require("vm"), path = require("path"), root = path.join(__dirname, "..");
const files = ["js/content.js", "js/generator.js", "js/subjects.js", "data/matematika.js", "data/bindo.js", "data/pancasila.js", "data/ipas.js", "data/inggris.js", "data/lain.js", "data/umum.js"];
const ctx = vm.createContext({ console });
vm.runInContext(files.map(f => fs.readFileSync(path.join(root, f), "utf8")).join("\n") + "\n;globalThis.X={GK,G,rng,fixedBank,buildPack,gradeQ,scoreAtt,submitAtt,reviewAtt,statsOf,makeQ,norm}", ctx);
const { GK, G, rng, fixedBank, buildPack, scoreAtt, submitAtt, reviewAtt, statsOf, makeQ, gradeQ } = ctx.X;
let bad = 0, n = 0; const ok = (c, m) => { n++; if (!c) { bad++; if (bad < 60) console.log("GAGAL:", m); } };
const cekQ = (q, w) => {
  ok(q.q && q.x !== undefined && String(q.x).length > 1, w + " tanpa soal/bahasan: " + q.q);
  if (q.t === "pg") { ok(q.o.length >= 3 || (q.o.length === 2 && 0) , w + " opsi kurang: " + q.q); ok(new Set(q.o).size === q.o.length && q.o.every(v => v !== undefined && v !== ""), w + " opsi ganda: " + q.q + " " + q.o); ok(q.o.includes(q.a), w + " kunci hilang: " + q.q); }
  if (q.t === "pgk") ok(new Set(q.o).size === q.o.length && q.a.length > 1, w + " kompleks: " + q.q);
  if (q.t === "essay") ok(q.rub.reduce((s, r) => s + r[1], 0) === 100, w + " rubrik bukan 100: " + q.q);
  if (q.t === "urut") ok(q.a.length > 2, w + " urut: " + q.q);
  ok(!/undefined|NaN|\{t\}|\{d\}/.test(JSON.stringify(q)), w + " teks rusak: " + JSON.stringify(q));
};
let tot = 0; const jml = {};
for (const c of GK.ch) {
  const b = fixedBank(c), r = rng(7); tot += b.length; jml[c.s] = (jml[c.s] || 0) + b.length;
  ok(c.gen.length || b.length >= (c.s === "ol" ? 10 : 18), `${c.id} hanya ${b.length} soal`);
  ok(new Set(c.pairs.map(p => p[0])).size === c.pairs.length && new Set(c.pairs.map(p => p[1])).size === c.pairs.length, c.id + " pasangan tidak unik");
  b.forEach(q => cekQ(makeQ(q, r), c.id));
  for (const g of c.gen) { ok(G[g[0]], c.id + " pembangkit " + g[0]); }
  if (c.gen.length) for (let s = 0; s < 40; s++) buildPack({ chs: [c.id], n: 20, tipe: "campur" }, s * 31 + 1).forEach(q => cekQ(q, c.id));
  for (const N of [5, 10, 20]) { const p = buildPack({ chs: [c.id], n: N, tipe: "campur" }, 99); if (p.length < N) console.log(`info: ${c.id} paket ${N} hanya terisi ${p.length}`); }
}
console.log("bab", GK.ch.length, "| soal tetap", tot, JSON.stringify(jml), "| pembangkit", Object.keys(G).length);
/* aturan nilai */
const mk = (m, k, extra) => { const qs = Array.from({ length: m }, () => ({ t: "pg", a: "A", o: ["A", "B"], q: "x", w: 1, ch: "mt1a" })); return { id: "a" + Math.random(), s: "mt", st: "in_progress", qs, ans: Object.fromEntries(qs.map((_, i) => [i, i < k ? "A" : "B"])), ...extra }; };
for (const [k, s, rw, xp] of [[20, 100, "trofi", 100], [19, 95, "emas", 75], [16, 80, "perak", 50], [14, 70, "perunggu", 30], [13, 65, "usaha", 10]]) { const a = mk(20, k); submitAtt(a, 1); ok(a.res.score === s && a.res.rw === rw && a.res.xp === xp, `${k}/20 -> ${JSON.stringify(a.res)}`); }
{ const a = mk(20, 20); ok(submitAtt(a, 1) && !submitAtt(a, 2) && a.t1 === 1, "submit ganda"); ok(statsOf([a, a, JSON.parse(JSON.stringify(a))]).trofi === 1, "trofi ganda"); const b = mk(20, 20); submitAtt(b, 5); ok(statsOf([a, b]).trofi === 2 && statsOf([a, b]).xp === 200, "sesi ulang sah"); }
{ const a = mk(20, 20); delete a.ans[3]; submitAtt(a, 1); ok(a.res.rw === "emas", "kosong tidak sempurna"); }
{ const a = mk(100, 100); a.qs.push({ t: "essay", q: "x", w: 100, rub: [["r", 100]], ch: "mt1a" }); a.ans[100] = "jawab"; submitAtt(a, 1); ok(a.st === "pending_review" && !a.res.rw && statsOf([a]).trofi === 0 && statsOf([a]).xp === 0, "pending tanpa hadiah"); reviewAtt(a, 100, [99], "ortu", "", 2); ok(a.st === "finalized" && a.res.score === 99.5 && a.res.rw === "emas", "bukan 100: " + a.res.score); reviewAtt(a, 100, [100], "ortu", "", 3); ok(a.res.rw === "trofi" && a.audit.length === 2 && statsOf([a]).trofi === 1, "revisi nilai"); }
{ const a = mk(9999, 9998); submitAtt(a, 1); ok(a.res.score === 99.98 && a.res.rw === "emas", "99,98 " + a.res.score); }
{ const a = mk(3, 3); submitAtt(a, 1); ok(!a.res.rw, "paket < 5 soal tidak sah"); }
const g = (q, v) => gradeQ(q, v);
ok(g({ t: "isi", a: ["1.200"] }, "1200") === 100 && g({ t: "isi", a: ["2,5"] }, "2,5") === 100 && g({ t: "isi", a: ["Ika"] }, " ika. ") === 100, "isian");
ok(g({ t: "pgk", a: ["a", "b"] }, ["a"]) === 50 && g({ t: "pgk", a: ["a", "b"] }, ["a", "c"]) === 0 && g({ t: "pgk", a: ["a", "b"] }, ["a", "b", "c", "d"]) === 0, "kompleks parsial");
ok(g({ t: "urut", a: ["a", "b", "c"] }, ["a", "c", "b"]) === 33, "urut parsial");
{ const A = mk(10, 10, { kid: 1 }), B = mk(10, 5, { kid: 2 }); submitAtt(A, 1); submitAtt(B, 1); ok(statsOf([A, B].filter(a => a.kid === 2)).trofi === 0, "isolasi anak"); ok(!statsOf([A]).byCh.mt1a.cukup && statsOf([A, { ...A, id: "z" }]).byCh.mt1a.cukup, "bukti penguasaan"); }
console.log(`${n - bad} dari ${n} pemeriksaan lulus`); process.exit(bad ? 1 : 0);
