# Juragan Padel

Game manajemen lapangan padel di browser HP, dari Trekkr. Dimainkan di https://trekkr.online/game

HTML, CSS, dan JavaScript biasa: tanpa build, tanpa framework, tanpa dependensi.

## Isi
- `game/index.html`: halaman, gaya, dan urutan pemuatan skrip
- `game/data.js`: angka dasar (lokasi, court, fasilitas, program)
- `game/art.js`: gambar lapangan
- `game/puas.js`: kepuasan pemain
- `game/drama.js`: kejadian lucu di lapangan
- `game/kunci.js`: loyalitas dan empat kuncinya (Academy, Leaderboard, Liga Trekkr, turnamen), plus dramanya
- `game/sponsor.js`: sponsor plesetan, tawaran dan nego, kontrak, logo, plus dramanya
- `game/rintangan.js`: kabar bulanan, court macet yang harus diketuk, upah naik, pesaing usil
- `game/masalah.js`: masalah pemilik lapangan yang menetap sampai dibereskan
- `game/pamer.js`: badge pangkat dan gambar siap unggah untuk medsos
- `game/drama2.js`: drama hasil riset obrolan pemain di Threads
- `game/cabang.js`: cabang di kota lain
- `game/eksib.js`: match exhibition, pro Spanyol di pusat dan artis ibu kota di cabang
- `game/sirnas.js`: pitching Sirkuit Nusantara ke PDPI (mulai 4 court) dan jadi tuan rumahnya
- `game/youth.js`: youth academy (terbuka setelah academy jalan 3 bulan) dan drama keluarganya
- `game/drama3.js`: drama khas kota cabang
- `game/daerah.js`: komentar pemain cabang dalam bahasa daerah beserta artinya
- `game/turun.js`: pemain memegang cabang sendiri sementara, pusat dijaga manajer
- `game/tujuan.js`: target pemain
- `game/saran.js`, `game/utang.js`: saran bulanan, pinjaman, dan syarat ekspansi
- `game/babak2.js`: tantangan tahap akhir
- `game/game.js`: alur utama

## Catatan
- Berkas harus tetap di folder `game/`, karena trekkr.online/game mengambil isinya dari alamat `/game/...`.
- Progres pemain tersimpan di browser untuk alamat trekkr.online. Jangan alihkan pemain ke alamat lain, nanti progresnya hilang.
- Push ke `main` langsung terpasang di Vercel. Branch `claude/*` tidak dipasang, supaya hemat jatah.
