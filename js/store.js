/* Penyimpanan: memori + localStorage (offline) + db milik akun yang membuka (data/users/<id>, privat).
   Satu dokumen per anak dan per sesi, digabung menurut waktu ubah (u). */
"use strict";
const S = {
  uid: null, db: null, shared: null, sample: null, tts: null, dl: null, admin: false, net: "memuat", docs: {}, on: () => {}, q: {}, t: {},
  /* true di hosting biasa (GitHub Pages): tanpa akun, AI, dan basis data claude.ai */
  web: !window.claude?.use,
  key: () => "gk1:" + (S.uid || "lokal"),
  load() { try { S.docs = JSON.parse(localStorage.getItem(S.key()) || "{}"); } catch { S.docs = {}; } },
  save() {
    const put = o => localStorage.setItem(S.key(), JSON.stringify(o));
    try { put(S.docs); S.full = false; } catch { S.full = !S.db; }
  },
  put(id, d) { d.u = Math.max(Date.now(), (d.u || 0) + 1); S.docs[id] = d; S.save(); S.push(id); },
  /* tulis berurutan per dokumen; perubahan cepat digabung */
  push(id, wait = 600) { if (!S.db || !S.uid) return; clearTimeout(S.t[id]); S.t[id] = setTimeout(() => { S.q[id] = (S.q[id] || Promise.resolve()).then(() => S.send(id)); }, wait); },
  async send(id, again) {
    const d = S.docs[id]; if (!d) return;
    try { await S.col().doc(id).set(JSON.parse(JSON.stringify(d))); S.setNet("tersimpan"); }
    catch (e) { if (!again && (e.code === "unavailable" || e.code === "resource_exhausted")) { await new Promise(r => setTimeout(r, 1500 + Math.random() * 1500)); return S.send(id, 1); } S.setNet(e.code === "quota_exceeded" ? "penuh" : "lokal"); }
  },
  async drop(ids) { for (const id of ids) { clearTimeout(S.t[id]); delete S.docs[id]; S.save(); if (S.db) { S.q[id] = (S.q[id] || Promise.resolve()).then(() => S.col().doc(id).delete()).catch(() => S.setNet("lokal")); await S.q[id]; } } },
  col: () => S.db.collection("data/users/" + S.uid),
  setNet(n) { if (S.net !== n) { S.net = n; S.on("net"); } },
  merge(docs) {
    let ch = false; const cloud = {};
    for (const s of docs) {
      const d = s.data(); if (!d) continue; cloud[s.id] = d; const l = S.docs[s.id];
      const win = !l || d.u >= l.u || (s.id === "fam" && l.c > d.c);
      if (win && (!l || d.u !== l.u || (d.qs && !l.qs) || (s.id === "fam" && l.c !== d.c))) { S.docs[s.id] = JSON.parse(JSON.stringify(d)); ch = true; }
    }
    for (const id in S.docs) if (!cloud[id] || S.docs[id].u > cloud[id].u) S.push(id, 50);
    if (ch) { S.save(); S.on("data"); }
  },
  async boot() {
    try { S.uid = localStorage.getItem("gk1:last"); } catch {}
    if (S.uid || S.web) S.load();
    const cached = !!S.docs.fam;
    const cloud = (async () => {
      if (S.web) {
        S.dl = { save({ filename, data }) { const a = document.createElement("a"), u = URL.createObjectURL(data); a.href = u; a.download = filename; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 6e4); } };
        navigator.storage?.persist?.(); S.setNet("lokal"); return;
      }
      const [user, db] = await Promise.all([claude.use("user"), claude.use("db")]);
      const id = user && await user.id();
      if (id && id !== S.uid) { S.uid = id; try { localStorage.setItem("gk1:last", id); } catch {} S.load(); S.on("data"); }
      S.admin = !!(user && await user.canEdit());
      if (!db || !id) { S.setNet("lokal"); return; }
      S.db = db;
      await new Promise(res => {
        S.col().onSnapshot(s => { if (!s.metadata.fromCache) { S.ready = true; S.setNet("tersimpan"); S.merge(s.docs); res(); } }, () => { S.setNet("lokal"); res(); });
        db.collection("content").onSnapshot(s => { GK.custom = s.docs.map(d => ({ ...d.data(), id: d.id })).filter(d => d.q); GK.rev = Object.fromEntries(s.docs.map(d => [d.id, d.data()]).filter(([i]) => i.startsWith("rev-"))); GK.cek = s.docs.find(d => d.id === "cek")?.data(); S.on("content"); }, () => {});
      });
    })().catch(() => S.setNet("lokal"));
    if (!S.web) for (const n of ["sample", "tts", "downloads"]) claude.use(n).then(v => { S[n === "downloads" ? "dl" : n] = v; if (v) S.on("cap"); }).catch(() => {});
    if (!cached) await Promise.race([cloud, new Promise(r => setTimeout(r, 10000))]);
    if (!S.db && S.net === "memuat") S.setNet("lokal");
  },
  /* isi bersama yang hanya bisa ditulis pemilik/editor */
  async content(id, d) { if (!S.db) throw new Error("Penyimpanan bersama tidak tersedia di tampilan ini."); await S.db.collection("content").doc(id).set(JSON.parse(JSON.stringify(d))); }
};
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const kids = () => Object.entries(S.docs).filter(([k]) => k.startsWith("k-")).map(([, d]) => d).sort((a, b) => a.c - b.c);
const fam = () => S.docs.fam;
const attsOf = k => Object.entries(S.docs).filter(([i, d]) => i.startsWith("a-") && d.kid === k).map(([, d]) => d);
async function hash(t) { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join(""); }
