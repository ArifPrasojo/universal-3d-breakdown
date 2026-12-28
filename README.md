# Universal 3D Breakdown

Skill OpenCode untuk mengubah satu topik menjadi storyboard animasi 3D, narasi bahasa Indonesia, serta prompt gambar dan video bahasa Inggris. Setiap adegan memuat arahan kamera, pencahayaan, gerak komponen, suara, dan transisi.

## Instalasi interaktif

Siapkan [Node.js](https://nodejs.org/) dengan `npx` dan Git. Buka terminal biasa di folder proyek tujuan, lalu jalankan:

```sh
npx skills add ArifPrasojo/universal-3d-breakdown
```

1. Pilih OpenCode atau agen lain yang didukung [Skills CLI](https://skills.sh/) jika diminta.
2. Pada menu **Installation scope**, pilih **Project** untuk memasang skill hanya di proyek saat ini, atau **Global** untuk semua proyek milik pengguna ini.
3. Ikuti petunjuk instalasi dan konfirmasikan pilihan. Jika OpenCode sedang berjalan, tutup dan buka kembali.

Jika menu tidak muncul, jalankan perintah sendiri di PowerShell atau terminal sistem, bukan melalui agen AI. Hindari `-y` agar pertanyaan instalasi tidak dilewati.

Untuk memeriksa instalasi di OpenCode, jalankan perintah berikut dari proyek tujuan dan cari `universal-3d-breakdown`:

```sh
opencode debug skill
```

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
