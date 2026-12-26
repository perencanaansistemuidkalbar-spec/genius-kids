/* Pembaca materi. Setiap baris data diawali satu huruf:
   # id|mapel|kelas|semester|judul|tujuan   ? pemantik   = subjudul|materi   * contoh sehari-hari
   ! fakta   x kesalahan umum   r rangkuman   P pola tanya {t}|{d}   p istilah|arti
   q level|soal|kunci|salah1|salah2|salah3|bahasan      k level|soal|kunci;kunci|salah;salah|bahasan (kompleks)
   b B/S|pernyataan|bahasan     i level|soal|jawaban;alternatif|bahasan     u perintah|langkah>langkah|bahasan
   e level|soal|contoh jawaban|kriteria:bobot;kriteria:bobot     g pembangkit argumen... */
"use strict";
const GK = {
  ch: [], by: {}, custom: [],
  add(txt) {
    let c;
    for (const raw of txt.split("\n")) {
      const L = raw.trim(); if (!L) continue;
      const k = L[0], f = L.slice(2).split("|");
      if (k === "#") { c = { id: f[0], s: f[1], g: +f[2], sem: +f[3], title: f[4], tp: f[5] || f[4], mat: [], sum: [], fact: [], err: [], day: [], pairs: [], qs: [], gen: [] }; this.ch.push(c); this.by[c.id] = c; }
      else if (k === "?") c.open = f[0];
      else if (k === "=") c.mat.push({ h: f[0], t: f[1] });
      else if (k === "*") c.day.push(f[0]);
      else if (k === "!") c.fact.push(f[0]);
      else if (k === "x") c.err.push(f[0]);
      else if (k === "r") c.sum.push(f[0]);
      else if (k === "P") c.P = f;
      else if (k === "p") c.pairs.push(f);
      else if (k === "g") c.gen.push(f[0].split(" "));
      else if (k === "q") c.qs.push({ t: "pg", lv: +f[0], q: f[1], a: f[2], w: f.slice(3, 6), x: f[6] });
      else if (k === "k") c.qs.push({ t: "pgk", lv: +f[0], q: f[1], a: f[2].split(";"), w: f[3].split(";"), x: f[4] });
      else if (k === "b") c.qs.push({ t: "bs", lv: 1, q: f[1], a: f[0] === "B" ? "Benar" : "Salah", x: f[2] });
      else if (k === "i") c.qs.push({ t: "isi", lv: +f[0], q: f[1], a: f[2].split(";"), x: f[3] });
      else if (k === "u") c.qs.push({ t: "urut", lv: 2, q: f[0], a: f[1].split(">").map(s => s.trim()), x: f[2] });
      else if (k === "e") c.qs.push({ t: "essay", lv: +f[0], q: f[1], a: f[2], x: f[2], rub: f[3].split(";").map(s => { const j = s.lastIndexOf(":"); return [s.slice(0, j), +s.slice(j + 1)]; }) });
      else throw new Error("Baris tidak dikenal: " + L);
    }
  }
};
const cap = s => s[0].toUpperCase() + s.slice(1);
/* seluruh soal tetap sebuah bab (tanpa pembangkit) */
function fixedBank(c) {
  const out = c.qs.map((q, i) => ({ ...q, id: c.id + "-" + i, ch: c.id }));
  const fill = (tpl, t, d) => tpl.replace("{t}", t).replace("{d}", d);
  const f = c.P ? c.P[0] : 'Apa yang dimaksud dengan "{t}"?', b = c.P ? c.P[1] : 'Istilah yang tepat untuk "{d}" adalah ....';
  c.pairs.forEach(([t, d], i) => {
    const rest = c.pairs.filter((_, j) => j !== i), x = c.P ? `Pasangan yang tepat: ${t} dan ${d}.` : `${t} adalah ${d}.`;
    out.push({ id: `${c.id}-f${i}`, ch: c.id, k: i, t: "pg", lv: 1, q: cap(fill(f, t, d)), a: d, pool: rest.map(p => p[1]), x });
    out.push({ id: `${c.id}-b${i}`, ch: c.id, k: i, t: "pg", lv: 2, q: cap(fill(b, t, d)), a: t, pool: rest.map(p => p[0]), x });
  });
  if (c.pairs.length >= 4) out.push({ id: c.id + "-m", ch: c.id, k: "m", t: "jodoh", lv: 3, q: "Jodohkan pasangan yang tepat.", pairs: c.pairs, x: "Periksa kembali pasangan yang keliru." });
  for (const q of GK.custom) if (q.st === "published" && q.ch === c.id) out.push({ ...q, custom: 1 });
  return out;
}
const countBank = c => fixedBank(c).length;
/* mengubah soal bank menjadi soal siap tampil: pilihan sudah diacak dan disimpan sebagai snapshot */
function makeQ(q, r) {
  const o = { id: q.id, ch: q.ch, t: q.t, q: q.q, x: q.x, lv: q.lv || 2, w: 1, v: q.ver || 1 };
  if (q.vis) o.vis = q.vis;
  if (q.t === "pg") { o.a = q.a; o.o = r.s([q.a, ...(q.pool ? r.s(q.pool.filter(v => v !== q.a)).slice(0, 3) : q.w)]); }
  if (q.t === "pgk") { o.a = q.a; o.o = r.s([...q.a, ...q.w]); }
  if (q.t === "bs") { o.a = q.a; o.o = ["Benar", "Salah"]; }
  if (q.t === "isi") o.a = q.a;
  if (q.t === "urut") { o.a = q.a; do o.o = r.s(q.a); while (o.o.join() === q.a.join()); }
  if (q.t === "jodoh") { o.p = r.s(q.pairs).slice(0, 4); o.o = r.s(o.p.map(p => p[1])); }
  if (q.t === "essay") { o.a = q.a; o.rub = q.rub; o.w = 2; }
  return o;
}
/* cfg: {chs:[id], n, tipe:'campur'|'objektif'|'uraian', lv:[min,max]} */
function buildPack(cfg, seed) {
  const r = rng(seed), chs = r.s(cfg.chs.map(id => GK.by[id]).filter(Boolean)); if (!chs.length) return [];
  const nE = cfg.tipe === "uraian" ? cfg.n : cfg.tipe === "campur" ? Math.max(1, Math.round(cfg.n * .2)) : 0;
  const lo = cfg.lv ? cfg.lv[0] : 1, hi = cfg.lv ? cfg.lv[1] : 5, ok = q => (q.lv || 2) >= lo && (q.lv || 2) <= hi;
  const pools = chs.map(c => ({ c, f: r.s(fixedBank(c)).filter(ok), used: new Set() }));
  const seen = new Set(), out = [];
  const gen = (c, essay) => {
    const g = c.gen.filter(a => (a[0] === "uraian") === essay); if (!g.length) return null;
    for (let i = 0; i < 40; i++) { const a = r.p(g), q = G[a[0]](r, ...a.slice(1).map(v => isNaN(v) ? v : (a[0] === "kelilingLuas" || a[0] === "jam" || a[0] === "satuanPanjang") ? v : +v)); q.id = c.id + ":" + a[0]; q.ch = c.id; const key = q.q + JSON.stringify(q.vis || "") + JSON.stringify(q.a); if (!seen.has(key) && ok(q)) { seen.add(key); return q; } }
    return null;
  };
  const take = (essay, n) => {
    let miss = 0, i = 0;
    while (n > 0 && miss < pools.length * 2) {
      const p = pools[i++ % pools.length]; let q = null;
      const useGen = p.c.gen.length && (r.n() < .75 || !p.f.some(q => (q.t === "essay") === essay));
      if (useGen) q = gen(p.c, essay);
      if (!q) { let j = p.f.findIndex(q => (q.t === "essay") === essay && !(q.k !== undefined && p.used.has(q.k))); if (j < 0) j = p.f.findIndex(q => (q.t === "essay") === essay); if (j >= 0) { q = p.f.splice(j, 1)[0]; if (q.k !== undefined) p.used.add(q.k); } }
      if (q) { out.push(makeQ(q, r)); n--; miss = 0; } else miss++;
    }
    return n;
  };
  const left = take(true, nE);
  take(false, cfg.tipe === "uraian" ? 0 : cfg.n - nE + left);
  return [...out.filter(q => q.t !== "essay"), ...out.filter(q => q.t === "essay")];
}

/* ---------- penilaian (fungsi murni, diuji di tests/) ---------- */
const norm = s => { s = String(s ?? "").toLowerCase().trim().replace(/\s+/g, " ").replace(/[.!?]+$/, "").replace(/^rp\s*/, ""); return /^\d{1,3}(\.\d{3})+$/.test(s) ? s.replace(/\./g, "") : /^\d+\.\d{1,2}$/.test(s) ? s.replace(".", ",") : s; };
const kosong = v => v === undefined || v === null || (typeof v === "string" ? !v.trim() : Array.isArray(v) ? !v.length : !Object.keys(v).length);
/* hasil 0..100 bilangan bulat; null = menunggu penilaian uraian */
function gradeQ(q, v, man) {
  if (kosong(v)) return 0;
  switch (q.t) {
    case "pg": case "bs": return v === q.a ? 100 : 0;
    case "pgk": { const b = v.filter(x => q.a.includes(x)).length, s = v.length - b; return Math.max(0, Math.floor(100 * (b - s) / q.a.length)); }
    case "isi": return q.a.some(a => norm(a) === norm(v)) ? 100 : 0;
    case "urut": return Math.floor(100 * q.a.filter((a, i) => v[i] === a).length / q.a.length);
    case "jodoh": return Math.floor(100 * q.p.filter(([l, r]) => v[l] === r).length / q.p.length);
    case "essay": return man ? Math.round(q.rub.reduce((s, [, w], i) => s + w * man.s[i], 0) / q.rub.reduce((s, [, w]) => s + w, 0)) : null;
  }
}
function scoreAtt(a) {
  const p = a.qs.map((q, i) => gradeQ(q, a.ans[i], a.man?.[i])), max = a.qs.reduce((s, q) => s + q.w * 100, 0);
  const got = a.qs.reduce((s, q, i) => s + q.w * (p[i] ?? 0), 0), pend = p.some(v => v === null);
  const sah = !pend && max > 0 && a.qs.length >= 5, perfect = sah && got === max;
  const score = max ? (got === max ? 100 : Math.floor(got * 10000 / max) / 100) : 0;
  const rw = !sah ? null : perfect ? "trofi" : score >= 90 ? "emas" : score >= 80 ? "perak" : score >= 70 ? "perunggu" : "usaha";
  return { p, got, max, score, pend, rw, xp: { trofi: 100, emas: 75, perak: 50, perunggu: 30, usaha: 10 }[rw] || 0 };
}
const RW = { trofi: "Trofi Emas", emas: "Medali Emas", perak: "Medali Perak", perunggu: "Medali Perunggu", usaha: "Penghargaan Usaha" };
/* kumpul: aman dipanggil berulang; hanya mengubah sesi yang masih berjalan */
function submitAtt(a, now) { if (a.st !== "in_progress") return false; a.t1 = now; a.res = scoreAtt(a); a.st = a.res.pend ? "pending_review" : "finalized"; return true; }
function reviewAtt(a, i, s, by, note, now) {
  if (a.st === "in_progress" || a.qs[i]?.t !== "essay") return false;
  (a.audit ||= []).push({ i, from: a.man?.[i]?.s || null, to: s, by, t: now });
  a.man = { ...a.man, [i]: { ...a.man?.[i], s: s.map(v => Math.min(100, Math.max(0, Math.round(v)))), by, note } };
  a.res = scoreAtt(a); a.st = a.res.pend ? "pending_review" : "finalized"; return true;
}
const LEVELS = [["Little Explorer", 0], ["Smart Learner", 300], ["Knowledge Hunter", 900], ["Young Genius", 2000], ["Super Genius", 4000], ["Junior Champion", 7000], ["Olympiad Master", 11000], ["Grand Champion", 16000]];
/* semua statistik diturunkan dari sesi final, jadi hadiah tidak bisa ganda */
function statsOf(atts) {
  const s = { xp: 0, trofi: 0, emas: 0, perak: 0, perunggu: 0, usaha: 0, n: 0, soal: 0, sum: 0, bySub: {}, byCh: {}, fin: [] };
  const uniq = new Map(atts.map(a => [a.id, a]));
  for (const a of [...uniq.values()].sort((x, y) => x.t1 - y.t1)) {
    if (a.st !== "finalized") continue;
    const R = scoreAtt(a); s.fin.push(a); s.n++; s.soal += a.qs.length; s.sum += R.score; s.xp += R.xp; if (R.rw) s[R.rw]++;
    a.qs.forEach((q, i) => { const c = s.byCh[q.ch] ||= { got: 0, max: 0, n: 0, ses: [] }; let e = c.ses.at(-1); if (!e || e.id !== a.id) c.ses.push(e = { id: a.id, got: 0, max: 0, n: 0 }); e.got += R.p[i] * q.w; e.max += 100 * q.w; e.n++; c.n++; });
    const S = s.bySub[a.s] ||= { sum: 0, n: 0 }; S.sum += R.score; S.n++;
  }
  /* penguasaan: lima sesi terakhir, minimal 2 sesi dan 10 soal */
  for (const c of Object.values(s.byCh)) { const l = c.ses.slice(-5); c.got = l.reduce((t, e) => t + e.got, 0); c.max = l.reduce((t, e) => t + e.max, 0); c.pct = Math.floor(100 * c.got / c.max); c.cukup = l.length >= 2 && l.reduce((t, e) => t + e.n, 0) >= 10; }
  s.avg = s.n ? s.sum / s.n : 0; s.lv = 0; LEVELS.forEach(([, x], i) => { if (s.xp >= x) s.lv = i; });
  return s;
}
