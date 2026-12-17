# Manajemen Antrean Aplikasi — Universitas Mandala

## Menjalankan aplikasi
1. Ekstrak ZIP.
2. Buka folder `proto copy/universitas-mandala` di VS Code.
3. Buka `index.html`.
4. Klik kanan → **Open with Live Server** (atau klik **Go Live**).

## Akun untuk pengujian lokal

| Peran | Email | Password |
|---|---|---|
| Client | client@mandala.ac.id | client123 |
| Tim Analisis | analisis@mandala.ac.id | analisis123 |
| Leader | leader@mandala.ac.id | leader123 |

Klik kartu Akun Demo di bawah tombol Masuk untuk mengisi email, password, dan peran secara otomatis, kemudian klik Masuk. Form juga dapat diisi manual.

## Alur aplikasi
- **Client:** Keempat kartu indikator dapat diklik untuk menyaring pengajuan menurut status. Detail membuka halaman form untuk semua status kecuali Selesai yang hanya dapat dilihat. Unit pengusul menggunakan dropdown tanpa opsi Lainnya. Semua kategori lampiran memungkinkan beberapa file sekaligus atau secara bertahap melalui tombol Tambah file dan penghitung jumlah file. Simpan sebagai Draf, Kirim, dan Batal tersedia.
- **Tim Analis:** Semua pengajuan berada dalam satu halaman, dengan pencarian, kartu ringkasan yang dapat diklik sebagai filter (Semua Pengajuan, Belum Dilihat, Perlu Revisi, Siap Dikerjakan), filter dropdown yang sinkron, dan tombol Lihat. Tiga pengajuan contoh baru muncul paling atas saat belum dilihat. Status dilihat akan diperbarui dan tersimpan ketika detail dibuka. Semua badge status memakai palet abu-biru yang seragam; Belum Dilihat memakai biru muda yang lebih menonjol. Informasi, lampiran, maupun perbandingan dua versi pengajuan hanya-baca. Analis dapat mengisi rekomendasi urgensi, catatan, keputusan, dan kesiapan; simpan draf, kirim hasil atau batalkan perubahan yang belum disimpan. Penilaian Selesai hanya dapat dilihat.
- **Alur revisi:** Portal Pengajuan Surat Aktif Kuliah telah memiliki dua versi berstatus Perlu Revisi, sehingga dapat langsung diperiksa. Client dapat melakukan perbaikan dan mengirim kembali. Tim Analis membandingkan versi lalu mengirim hasil penilaian yang dapat dibaca Client.
- **Notifikasi:** Ikon lonceng Client dan Tim Analis membuka halaman penuh dengan pesan awal, pesan pengajuan, status dibaca, tindakan tandai dibaca, dan tautan pengajuan.
- **Profil:** Pada Client dan Tim Analis, klik nama/ikon akun di pojok kanan atas untuk menu kecil berisi Pengaturan (halaman profil) dan Keluar.
- **Leader:** Halaman, stylesheet, dan JavaScript Leader diambil persis dari ZIP acuan terbaru. Leader menggunakan menu profil dan tombol logout asli dari acuan; tidak ditambahkan kartu indikator baru karena halaman acuan tidak memilikinya.

## Warna tema
Aksen utama biru `#2685E8`, ditetapkan sebagai `--accent-blue` di `css/style.css`. Merah tetap dipakai untuk peringatan dan kesalahan.

## Notifikasi Client
Klik ikon lonceng pada header untuk membuka halaman notifikasi. Daftar awal memuat catatan revisi, pengajuan siap dikerjakan, pengajuan selesai, dan informasi sistem. Notifikasi lain dari proses penilaian dan revisi akan ditambahkan. Data awal digabung dengan data tersimpan tanpa mereset status dibaca. Pada revisi ini, aturan CSS lama yang menyembunyikan halaman telah dihapus dan halaman memiliki ID terpisah.

## Catatan teknis
Aplikasi berjalan sebagai prototipe frontend. Login, sinkronisasi Client–Analis, dan notifikasi menggunakan penyimpanan browser; ringkasan otomatis adalah simulasi. Untuk produksi diperlukan backend, basis data, autentikasi server, dan pemeriksaan hak akses di server. File yang baru diunggah disimpan melalui IndexedDB; file lama yang hanya berupa nama tidak memiliki isi asli yang dapat dibuka.

Buka seluruh peran pada alamat dan port Live Server yang sama. Jangan membuka lewat file:// karena penyimpanan antarhalaman dapat berbeda. Data tersimpan pada browser/profil yang sama. Jika data situs dihapus, data dan lampiran lokal ikut terhapus. Leader menggunakan data aslinya, terpisah dari sinkronisasi Client–Analis.
