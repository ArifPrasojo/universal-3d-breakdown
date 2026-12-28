# Universal 3D Breakdown

Skill OpenCode untuk mengubah satu topik menjadi storyboard animasi 3D, narasi bahasa Indonesia, serta prompt gambar dan video bahasa Inggris. Setiap adegan memuat arahan kamera, pencahayaan, gerak komponen, suara, dan transisi.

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

## Memperbarui skill

Perubahan di GitHub tidak otomatis terpasang. Jika menggunakan Skills CLI, pilih baris sesuai cakupan instalasi awal. Jalankan perintah **Project** dari folder proyek yang bersangkutan.

| Cakupan | Periksa tanpa memasang | Perbarui hanya skill ini |
| --- | --- | --- |
| Project | `npx skills check universal-3d-breakdown -p` | `npx skills update universal-3d-breakdown -p` |
| Global | `npx skills check universal-3d-breakdown -g` | `npx skills update universal-3d-breakdown -g` |

Setelah memperbarui, tutup dan buka kembali OpenCode. Jika sebelumnya menyalin `SKILL.md` secara manual, ganti salinan tersebut dengan [versi terbaru](.opencode/skills/universal-3d-breakdown/SKILL.md).

## Contoh penggunaan

```text
Gunakan skill universal-3d-breakdown untuk menjelaskan cara kerja rem cakram sepeda.
```

Secara bawaan, skill menyusun rencana 60 detik dengan target 4K UHD, 16:9, 30 FPS, dan durasi 4–8 detik per adegan. Untuk mengubah format atau membatasi hasil, sebutkan langsung dalam permintaan:

```text
Gunakan universal-3d-breakdown untuk memperlihatkan pembangunan jembatan
selama 30 detik dalam format vertikal 9:16. Sertakan subtitle SRT.
```

Skill ini berisi instruksi produksi. Untuk menghasilkan berkas video atau rekaman suara, agen memerlukan akses ke alat render atau audio yang sesuai.

## Lisensi

[MIT](LICENSE) © 2026 ArifPrasojo. Anda boleh menggunakan, mengubah, dan membagikan skill ini, termasuk untuk keperluan komersial. Sertakan pemberitahuan hak cipta dan lisensi saat mendistribusikan salinan atau bagian substansialnya.
