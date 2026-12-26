# Genius Kids
Aplikasi belajar SD kelas 1 sampai 6. Halaman statis (HTML, CSS, JavaScript tanpa langkah build) yang berjalan di GitHub Pages dan sebagai Artifact claude.ai. Disusun 26 Desember 2026 dari Genius_Kids_Master_Prompt.md.

## Isi folder
- `index.html`, `css/style.css`
- `data/`: 125 bab dan soal dalam format baris; format dijelaskan di awal `js/content.js`
- `js/generator.js`: 88 pembangkit soal matematika. `js/content.js`: bank soal, penilaian, hadiah, penguasaan
- `js/store.js`: penyimpanan. `js/app.js`: alur inti. `js/explore.js`: eksplorasi. `js/buddy.js`: AI. `js/parent.js`: orang tua dan konten. `js/main.js`: pembukaan
- `tests/uji.js` (`node tests/uji.js`) dan `tests/layar.js` (Playwright; atur `NODE_PATH` dan `LIBS`)

## Dua tempat, satu kode
- GitHub Pages (alamat tetap): tanpa AI dan tanpa sinkron akun; data anak ada di browser perangkat. `sw.js` selalu mengambil versi terbaru dan memakai salinan saat offline.
- Artifact claude.ai: dengan Genius Buddy, penilaian uraian AI, sinkron akun, dan panel konten.
- Setiap perubahan di cabang `main` langsung tampil di alamat yang sama. Jangan mengganti nama repositori atau akun, karena itu mengubah alamat.
- Kunci localStorage `gk1:`, id bab, dan id soal harus dipertahankan agar data anak tetap terbaca.

## Data (versi claude.ai)
- Data keluarga: `data/users/<id akun>` di basis data artifact, hanya terbaca akun itu, dengan salinan di localStorage perangkat.
- Konten tambahan: koleksi `content`, ditulis pemilik atau editor saja.
- Cadangan dan pemulihan: Orang tua, Pengaturan, Unduh cadangan / Pulihkan cadangan.

## Keputusan yang berbeda dari dokumen
| Dokumen | Aplikasi ini |
|---|---|
| Next.js, PostgreSQL, Supabase | Artifact statis dengan basis data bawaan, karena belum ada repo dan hosting |
| Nilai dihitung di server | Dihitung di perangkat; kunci jawaban dapat dilihat orang yang membuka kode halaman |
| RBAC enam peran | Pemilik/editor mengelola konten; bagian orang tua memakai PIN |
| Sinkron kurikulum terjadwal | Pemeriksaan manual lewat pencarian web, hasil tidak mengubah materi otomatis |

## Belum ada
Pendidikan Agama dan Muatan Lokal; tinjauan guru atas materi; target 20.000 soal; rekam suara (speaking); tangram, peta interaktif, video; bendera bergambar rumit.
Pelajaran selain Matematika baru berisi sekitar 1 sampai 2 bab tiap kelas.
