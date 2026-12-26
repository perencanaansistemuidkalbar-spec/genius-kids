"use strict";
/* wajib/pilihan mengikuti ketentuan yang diperiksa 26 Des 2026; lihat GK.sources */
GK.sub = {
  mt: { n: "Matematika", c: "sky", k: g => "Wajib" }, bi: { n: "Bahasa Indonesia", c: "pink", k: g => "Wajib" },
  pp: { n: "Pendidikan Pancasila", c: "yellow", k: g => "Wajib" }, ip: { n: "IPAS", c: "mint", k: g => "Wajib" },
  sl: { n: "Sains & Lingkungan", c: "mint", k: g => "Pengayaan" }, en: { n: "Bahasa Inggris", c: "purple", k: g => "Pilihan" },
  pj: { n: "PJOK", c: "yellow", k: g => "Wajib" }, sn: { n: "Seni", c: "pink", k: g => "Wajib" },
  kr: { n: "Pendidikan Karakter", c: "sky", k: g => "Pengayaan" }, kd: { n: "Koding & KA", c: "purple", k: g => g >= 5 ? "Pilihan" : "Pengayaan" },
  ag: { n: "Pendidikan Agama", c: "gray", k: g => "Wajib", none: "Isi mengikuti agama anak dan CP agama terbaru (Kep. BKPDM 020/2026). Belum disusun." },
  ml: { n: "Muatan Lokal", c: "gray", k: g => "Muatan lokal", none: "Isi mengikuti daerah dan sekolah. Belum disusun." },
  pu: { n: "Pengetahuan Umum", c: "mint", k: g => "Pengayaan" }, ol: { n: "Olimpiade", c: "yellow", k: g => "Pengayaan" }, ce: { n: "Literasi", c: "pink", k: g => "Pengayaan" }
};
const subName = (s, g) => s === "kd" && g && g < 5 ? "Logika & Pola" : GK.sub[s]?.n || s;
const subsFor = g => ["mt", "bi", "pp", g > 2 ? "ip" : "sl", "en", "kd", "pj", "sn", "kr", "ag", "ml"];
const fase = g => g <= 2 ? "A" : g <= 4 ? "B" : "C";
const LVN = ["", "Beginner", "Basic", "Intermediate", "Advanced", "Olympiad"];
/* status: diperiksa = dibuka dan dibaca saat penyusunan; tautan = rujukan resmi, isinya belum dicocokkan satu per satu */
GK.sources = [
  ["Kep. BSKAP 046/H/KR/2025 tentang Capaian Pembelajaran", "https://www.kemendikdasmen.go.id/siaran-pers/15636-capaian-pembelajaran-baru-telah-terbit-yang-berubah-hanya-mata-pelajaran-agama-dan-budi-pekerti", "Diubah Kep. Kepala BKPDM 020/2026, hanya CP Agama dan Budi Pekerti.", "2026-12-26"],
  ["Bahasa Inggris wajib mulai TA 2027/2028", "https://www.kemendikdasmen.go.id/siaran-pers/13897-perkuat-kompetensi-global-bahasa-inggris-akan-wajib-pada-sekolah-dasar-mulai-ta-20272028", "Pada TA 2026/2027 masih masa transisi sebagai mata pelajaran pilihan. Siaran pers tidak merinci kelas mulainya.", "2026-12-26"],
  ["JDIH Kemendikdasmen", "https://jdih.kemendikdasmen.go.id/", "Naskah regulasi."], ["Sistem Informasi Kurikulum Nasional", "https://siken.kemendikdasmen.go.id/", "CP dan struktur kurikulum."],
  ["SIBI", "https://buku.kemendikdasmen.go.id/", "Buku pelajaran resmi."], ["Repositori Kemendikdasmen", "https://repositori.kemendikdasmen.go.id/", "Panduan dan bahan ajar."],
  ["Pusat Prestasi Nasional", "https://pusatprestasinasional.kemendikdasmen.go.id/", "Pedoman kompetisi."], ["KBBI Daring", "https://kbbi.kemdikbud.go.id/", "Ejaan dan makna kata."],
  ["BPS", "https://www.bps.go.id/", "Statistik Indonesia."], ["BMKG", "https://www.bmkg.go.id/", "Cuaca, iklim, gempa."], ["BRIN", "https://www.brin.go.id/", "Sains dan teknologi."],
  ["Khan Academy", "https://www.khanacademy.org/", "Pengayaan matematika dan sains."], ["British Council LearnEnglish Kids", "https://learnenglishkids.britishcouncil.org/", "Pengayaan bahasa Inggris."],
  ["NASA Space Place", "https://spaceplace.nasa.gov/", "Pengayaan antariksa."], ["National Geographic Kids", "https://kids.nationalgeographic.com/", "Pengayaan pengetahuan umum."], ["Smithsonian Learning Lab", "https://learninglab.si.edu/", "Pengayaan sejarah dan budaya."]
];
