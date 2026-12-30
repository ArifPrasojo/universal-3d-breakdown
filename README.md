# Universal 3D Breakdown

Skill OpenCode untuk membuat animasi 3D langsung di Remotion, lengkap dengan storyboard, narasi, kamera dan tata suara.

## Mulai dengan satu kalimat

Setelah instalasi, buka OpenCode di folder proyek Remotion. Pilih cara kerja lewat permintaan Anda:

| Ketik | Hasil |
| --- | --- |
| `Buatkan rumah.` | Pilih jenis rumah, gaya visual, narasi dan durasi dalam satu putaran. |
| `Buatkan rumah dua lantai dengan kolam, gaya puzzle, narasi calem, 60 detik.` | Langsung produksi sesuai rincian. |
| `Buatkan rumah, bebas langsung eksekusi.` | Hanya menanyakan durasi. |
| `Buatkan rumah, durasi bebas, langsung eksekusi.` | Rumah modern dua lantai, gaya Rumah Puzzle, narasi Normal, durasi otomatis. |

Agar OpenCode mengenali prompt pendek, tambahkan aturan berikut ke `AGENTS.md` di akar proyek video. Instalasi skill tidak otomatis mengubah aturan proyek. Tutup dan buka kembali OpenCode setelah menyimpan.

```text
Di proyek Remotion ini, untuk permintaan visual seperti “buatkan rumah”,
“bikin selokan” atau “bedah kulkas”, muat skill universal-3d-breakdown
sebelum bertanya atau menulis kode. Untuk setiap video baru, jika pengguna
belum menentukan atau menyerahkan durasi total video ini, tanyakan dahulu
“Berapa durasi animasi yang Anda inginkan?” dan tunggu jawaban, termasuk
saat diminta langsung eksekusi. Ikuti bagian 20 dan 18. Jangan mulai
produksi untuk pertanyaan biasa, evaluasi, prompt saja atau pemeliharaan kode.
```

## Instalasi interaktif

Siapkan [Node.js](https://nodejs.org/) dengan `npx` dan Git. Buka terminal biasa di folder proyek tujuan, lalu jalankan:

```sh
npx skills add ArifPrasojo/universal-3d-breakdown -a opencode
```

Opsi `-a opencode` langsung memilih OpenCode. Pada menu **Installation scope**, pilih **Project** untuk proyek saat ini atau **Global** untuk semua proyek milik pengguna ini. Konfirmasikan instalasi, lalu tutup dan buka kembali OpenCode.

Untuk agen lain, hilangkan `-a opencode`. [Skills CLI](https://skills.sh/) mengelompokkan OpenCode dalam **Universal (.agents/skills)** sehingga namanya bisa tidak muncul sebagai pilihan terpisah.

Jika menu tidak muncul, jalankan perintah sendiri di PowerShell atau terminal sistem, bukan melalui agen AI. Hindari `-y` agar pertanyaan instalasi tidak dilewati.

Untuk memeriksa instalasi di OpenCode, jalankan perintah berikut dari proyek tujuan dan cari `universal-3d-breakdown`:

```sh
opencode debug skill
```

## Mode Notify untuk terminal OpenCode (opsional)

Plugin memeriksa pembaruan saat OpenCode dibuka. Jika ada versi baru, pilih **Perbarui sekarang**, **Ingatkan saat membuka OpenCode lagi**, atau **Lewati versi ini**. Pilihan terakhir tersedia jika Skills CLI memberi identitas versi. Menutup dialog tidak memasang pembaruan.

`npx skills add` hanya memasang skill. Untuk mengaktifkan notifikasi, lakukan sekali:

1. Simpan [notify.mjs](notify.mjs) di `~/.config/opencode/bedah-notify/` untuk semua proyek, atau `.opencode/bedah-notify/` untuk satu proyek. Di Windows, `~` adalah folder pengguna. Buat folder jika belum ada.
2. Dari dalam folder `bedah-notify`, jalankan `npm install --prefix . --no-save --ignore-scripts skills@1.12.2`. Plugin menggunakan Node.js dan Skills CLI lokal ini tanpa mengunduh ulang CLI saat startup.
3. Tambahkan `./bedah-notify/notify.mjs` ke daftar `plugin` di `tui.json` satu tingkat di atas folder tersebut. Jika berkas belum ada, gunakan:

```json
{
  "$schema": "https://opencode.ai/tui.json",
  "plugin": ["./bedah-notify/notify.mjs"]
}
```

4. Tutup dan buka kembali OpenCode. Plugin memeriksa instalasi Skills CLI di folder aktif atau akar proyek terlebih dahulu, lalu instalasi global jika tidak ada instalasi proyek. Salinan manual tidak dipantau. Untuk menonaktifkan notifikasi, hapus entri plugin dari `tui.json` dan buka ulang OpenCode.

## Memperbarui skill secara manual

Perubahan di GitHub tidak otomatis terpasang. Jika menggunakan Skills CLI, pilih baris sesuai cakupan instalasi awal. Jalankan perintah **Project** dari folder proyek yang bersangkutan.

| Cakupan | Periksa tanpa memasang | Perbarui hanya skill ini |
| --- | --- | --- |
| Project | `npx skills check universal-3d-breakdown -p` | `npx skills update universal-3d-breakdown -p` |
| Global | `npx skills check universal-3d-breakdown -g` | `npx skills update universal-3d-breakdown -g` |

Setelah memperbarui, tutup dan buka kembali OpenCode. Jika sebelumnya menyalin `SKILL.md` secara manual, ganti salinan tersebut dengan [versi terbaru](.opencode/skills/universal-3d-breakdown/SKILL.md).

## Pilih gaya narasi

Untuk video bernarasi, skill menanyakan gaya sekali di awal. Pilih **Calem** (lembut dan santai), **Ngegas** (cepat dan energik dengan selipan umpatan seperti “goblox” atau “anjir”), atau **Normal** (dokumenter dengan tempo sedang). Jika Anda menyerahkan pilihan ke agen, gaya yang dipakai adalah Normal.

Untuk tempo cepat tanpa kata kasar, tulis `narasi ngegas tanpa umpatan`. Video untuk anak-anak otomatis memakai versi tanpa umpatan.

Sebutkan gaya langsung agar produksi dimulai tanpa pertanyaan tentang suara:

```text
Buat video terasering 60 detik dengan universal-3d-breakdown. Narasi calem.
```

## Tampilan bawaan

Video langsung dibuka dengan aksi tanpa judul atau tag tema di atas layar. Skill mengarahkan latar sesuai lokasi, pencahayaan dan bayangan kontak yang konsisten, serta motion blur mengikuti gerakan kamera dan objek jika renderer mendukungnya. Subtitle dan anotasi teknis tetap tajam. Jika ingin judul tampil di video, sebutkan dalam permintaan.

## Karakter stickman 2D

Setiap adegan menampilkan aksi karakter sesuai konteks. Misalnya, tukang berhelm kuning membawa material, memukul pasak lalu memeriksa hasilnya. Untuk penampang mesin, pemandu menunjuk bagian yang bergerak. Tulis `tanpa karakter` jika hanya ingin menampilkan objek.

Komponen Remotion [Stickman.tsx](.opencode/skills/universal-3d-breakdown/assets/Stickman.tsx) menyediakan empat gerakan awal: berjalan, membawa bahan, menunjuk dan memukul dengan palu. Sesuaikan pose untuk pekerjaan lain.

![Empat tahap tiap gerakan tukang: berjalan, membawa bahan, menunjuk dan memukul](stickman-poses.png)

## Gaya rumah puzzle

Untuk denah dan tata ruang, skill memakai satu model yang bisa dibuka per lantai. Penonton melihat kendala tapak, membandingkan dua susunan, lalu mengikuti jalur penghuni sampai rumah terlihat utuh. Pilih `gaya rumah puzzle` untuk maket ilustratif atau `bedah ruang fotorealistis` untuk material realistis.

```text
Gunakan universal-3d-breakdown untuk video 60 detik gaya rumah puzzle.
Bagaimana membuat ruang keluarga di atas dapur tanpa menutup ruang tamu?
Tunjukkan dua pilihan denah, ikuti tangga, lalu pisahkan dan satukan lagi
setiap lantai. Akhiri dengan tampilan rumah saat malam. Narasi normal.
```

## Teknik render adaptif

Skill memilih teknik per adegan berdasarkan jarak kamera, material, cahaya, jumlah objek dan kemampuan renderer. Contohnya, kerikil berulang memakai instancing, pori beton memakai bump mapping, dan lampu malam bisa memakai emissive bloom. Adegan Rumah Puzzle tetap mengutamakan bentuk dan garis tepi yang jelas.

Lihat [bagian 5 SKILL.md](.opencode/skills/universal-3d-breakdown/SKILL.md#5-standar-visual) untuk panduan 12 teknik, termasuk pengaturan warna dan pemeriksaan hasil render.

## Produksi langsung di Remotion Studio

Buka OpenCode dari akar proyek Remotion. Gunakan Node.js, React, TypeScript, `@remotion/three`, Three.js dan React Three Fiber yang kompatibel dengan proyek. Adegan dibuat dalam TSX dan terdaftar di Studio. Contoh opsional bila Anda ingin menentukan detail setiap adegan:

```text
Gunakan universal-3d-breakdown. Implementasikan langsung di proyek Remotion ini,
tanpa Python, ModernGL atau video prarender. Buat src/RumahPuzzle.tsx dan
daftarkan ID RumahPuzzle di src/Root.tsx. Format 1080×1920, 30 FPS, 90 detik,
narasi Ngegas. Gunakan ThreeCanvas dan animasi berbasis frame.

Topik: dua rumah bersebelahan disatukan menjadi rumah dua lantai dengan tiga
kamar. Pertahankan posisi jalan. Tampilkan akses garasi, penghuni membuka pintu,
menoleh dari sofa ke kolam dan naik tangga. Susun kamar satu per satu sesuai
hitungan. Angkat atap dan lantai atas beserta furniturnya, tahan lalu satukan.
Akhiri dengan transisi sore ke malam. Tanpa header atau progress bar.

Uji TypeScript, render cuplikan tangga dan pemisahan lantai, periksa hasilnya
dan perbaiki sebelum render final. Simpan sebagai out/RumahPuzzle.mp4 tanpa
menimpa karya lama. Laporkan ID Studio, hasil verifikasi dan perintah render.
```

## Pemeriksaan hasil render

Skill meminta agen membandingkan aksi, respons material, gerak kamera dan hasil akhir dengan narasi. Untuk cerita masalah dan solusi, kamera kembali ke sudut pembuka agar perubahan terlihat. Header dan progress bar disembunyikan secara bawaan.

Untuk meninjau ekspor, jalankan dari akar proyek Remotion dengan CLI lokal. Ganti jalur skrip sesuai lokasi instalasi skill, misalnya `.agents/skills` untuk instalasi Project:

```sh
node .agents/skills/universal-3d-breakdown/scripts/review_frames.mjs video.mp4 narasi.srt cuplikan
```

Gunakan folder keluaran baru dan buka `cuplikan/index.html`. Setiap baris memuat tiga sampel dari satu rentang subtitle beserta nomor dan waktunya. Periksa bagian tanpa subtitle, gerakan cepat, titik kontak dan sinkronisasi suara langsung di video.

## Contoh penggunaan

```text
Gunakan skill universal-3d-breakdown untuk menjelaskan cara kerja rem cakram sepeda.
```

Format bawaan untuk TikTok, Instagram Reels dan YouTube Shorts adalah **potret 9:16 (1080 × 1920 piksel), 30 FPS**. Jika durasi total belum disebutkan, skill menanyakan durasi sebelum produksi. Pilih 30, 60, 90, 120, 180 detik, Otomatis atau tulis durasi sendiri. Untuk mengubah format atau membatasi hasil, sebutkan langsung dalam permintaan:

```text
Gunakan universal-3d-breakdown untuk memperlihatkan pembangunan jembatan
selama 30 detik dalam format horizontal 16:9 (1920 × 1080). Sertakan subtitle SRT.
```

Skill ini berisi instruksi produksi. Untuk menghasilkan berkas video atau rekaman suara, agen memerlukan akses ke alat render atau audio yang sesuai.

## Lisensi

[MIT](LICENSE) © 2026 ArifPrasojo. Anda boleh menggunakan, mengubah, dan membagikan skill ini, termasuk untuk keperluan komersial. Sertakan pemberitahuan hak cipta dan lisensi saat mendistribusikan salinan atau bagian substansialnya.
