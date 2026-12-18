# Jelajah Diriku SDCQ

Aplikasi siswa menggunakan Google Apps Script. Kode disimpan di GitHub. Jalankan melalui URL Web App internal sekolah.

1. Di spreadsheet Jelajah Diriku SDCQ, buka Ekstensi → Apps Script.
2. Salin Code.gs dan buat berkas HTML bernama Index untuk isi Index.html.
3. Jalankan fungsi `setup_` sekali dari editor dan izinkan akses untuk menyimpan ID spreadsheet di properti skrip.
4. Pilih Deploy → New deployment → Web app. Jalankan sebagai pemilik. Batasi akses ke domain sekolah atau hanya pemilik untuk perangkat yang diawasi. Jangan gunakan akses publik.
5. Uji melalui tautan /exec. Pilih kelas dan nama, selesaikan 30 pertanyaan, lalu periksa satu baris di Respons. Tab Pertanyaan memetakan P1–P30. Perbarui daftar di Siswa jika ada perubahan kelas.

Pemilihan nama tidak memverifikasi identitas. Dampingi siswa. Jangan bagikan spreadsheet kepada siswa. Jika koneksi gagal, tekan Kirim ulang sebelum menutup halaman. ID sesi mencegah duplikasi saat pengiriman ulang.
