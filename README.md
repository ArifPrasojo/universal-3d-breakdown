# Universal 3D Breakdown

Skill OpenCode untuk mengubah satu topik menjadi storyboard animasi 3D, narasi bahasa Indonesia, serta prompt gambar dan video bahasa Inggris. Setiap adegan memuat arahan kamera, pencahayaan, gerak komponen, suara, dan transisi.

## Instalasi

Dengan Git dan [OpenCode](https://opencode.ai/) terpasang, jalankan perintah berikut dari folder proyek yang akan memakai skill:

```sh
git clone https://github.com/ArifPrasojo/universal-3d-breakdown.git
```

Salin folder [universal-3d-breakdown](.opencode/skills/universal-3d-breakdown) dari dalam `.opencode/skills/` di hasil clone ke salah satu lokasi berikut. Aktifkan tampilan berkas tersembunyi jika `.opencode` tidak terlihat.

| Cakupan | Lokasi akhir berkas |
| --- | --- |
| Satu proyek | `.opencode/skills/universal-3d-breakdown/SKILL.md` di folder proyek |
| Semua proyek Windows | `%USERPROFILE%\.config\opencode\skills\universal-3d-breakdown\SKILL.md` |
| Semua proyek macOS atau Linux | `~/.config/opencode/skills/universal-3d-breakdown/SKILL.md` |

Untuk langsung mencoba tanpa menyalin folder, buka OpenCode dari dalam hasil clone:

```sh
cd universal-3d-breakdown
opencode
```

Jika OpenCode sudah berjalan saat instalasi, tutup dan buka kembali. Jalankan `opencode debug skill` dari terminal di folder proyek untuk memeriksa apakah `universal-3d-breakdown` terdaftar.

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
