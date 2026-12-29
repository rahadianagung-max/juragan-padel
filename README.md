# Juragan Padel

Game manajemen lapangan padel di browser HP, dari Trekkr. Dimainkan di https://juragan.trekkr.online

HTML, CSS, dan JavaScript biasa, tanpa framework dan tanpa dependensi.

## Cara mengubah
1. Ubah berkas di `src/`. Jangan ubah `game/index.html` langsung, karena isinya ditimpa.
2. Jalankan `node gabung.js`. Semua skrip digabung ke `game/index.html`, jadi pemain hanya memuat satu berkas.
3. Commit `src/` dan `game/index.html` bersama-sama. `node gabung.js cek` memeriksa apakah hasilnya sudah terbaru.

## Isi
- `src/index.html`: halaman, gaya, dan urutan pemuatan skrip
- `src/data.js`: angka dasar (lokasi, court, fasilitas, program)
- `src/seni.js`: potongan gambar bergaya ilustrasi (`game/seni.webp`) dan gambar halaman depan (`game/depan.webp`); kalau gagal dimuat, game memakai gambar vektor
- `src/art.js`: gambar lapangan
- `src/suara.js`: efek suara dan suasana tiap kota, dibuat dari kode (Web Audio) tanpa berkas audio. Pengacaknya sendiri (`suR`), jangan pakai `Math.random` di sini
- `src/puas.js`: kepuasan pemain
- `src/drama.js`: kejadian lucu di lapangan
- `src/kunci.js`: loyalitas dan empat kuncinya (Academy, Leaderboard, Liga Trekkr, turnamen), plus dramanya
- `src/sponsor.js`: sponsor plesetan, tawaran dan nego, kontrak, logo, plus dramanya
- `src/rintangan.js`: kabar bulanan, court macet yang harus diketuk, upah naik, pesaing usil Tombol 2x dan 3x kembali ke 1x selama ada yang harus diketuk (`laju`), supaya hasilnya sama dengan main 1x.
- `src/masalah.js`: masalah pemilik lapangan yang menetap sampai dibereskan
- `src/pamer.js`: badge pangkat dan gambar siap unggah untuk medsos
- `src/klub.js`: angle utama (klub olahraga, bukan kos-kosan): nasihat mertua, cerita pemain
- `src/promo.js`: alamat semua tombol promo (Trekkr, academy, turnamen) dan pencatatan kliknya
- `src/raya.js`: perayaan saat uang bank, mertua, atau investor sudah kembali
- `src/investor.js`: modal awal yang selalu pas (biaya bangun + 3 bulan operasi termasuk program), bagi hasil investor bertingkat (modal balik dulu, baru dibagi), teguran dan kudeta investor. `G.invW` hanya ada di permainan baru; simpanan lama memakai perjanjian lamanya
- `src/tamuinv.js`: kunjungan Om Investor di tengah bulan. Tiap cerita punya sebab (`SEBAB`: untung, untung tipis, sepi, rugi, baru beli fasilitas mewah, modal hampir balik, kalah tanding) dan menyebut angka bulan lalu. Jeda minimal 4 bulan, cerita yang sama libur 12 bulan
- `src/kabar.js`: persetujuan email, di layar login dan satu tawaran di tab Klub (mulai bulan 4, sekali saja)
- `src/jalan.js`: bulan yang sedang berjalan ikut disimpan (`jalan:{G,R}` di dalam simpanan), jadi muat ulang melanjutkan dari titik terakhir. Kejadian acak di tengah bulan lewat `undi()` supaya tidak bisa diundi ulang
- `src/tolong.js`: kartu penyelamat di tab Program saat kas menipis, satu langkah terbaik dihitung dari ramalan lapangan itu
- `src/pergi.js`: laporan pemain berhenti, penyebabnya diambil dari kejadian bulan itu
- `src/level.js`: level pemain, fitur yang terbuka bertahap, kabar burung, peta level, dan tantangan level 5 (pajak) dan 7 (penantang takhta)
- `src/drama2.js`: drama hasil riset obrolan pemain di Threads
- `src/cabang.js`: cabang di kota lain
- `src/eksib.js`: match exhibition, pro Spanyol di pusat dan artis ibu kota di cabang
- `src/sirnas.js`: pitching Sirkuit Nusantara ke PDPI (mulai 4 court) dan jadi tuan rumahnya
- `src/ketua.js`: jadi Ketua PDPI Provinsi (level 4) lalu Nasional (level 5): kampanye, kebijakan bulanan, intrik, dugaan KKN, dan laporan akhir jabatan
- `src/pdpi.js`: daftar program per tingkat (provinsi dan nasional dipisah), babak lanjutan di tengah bulan, jalan ke Olimpiade tiga tahap, dan latar adegannya
- `src/puas.js` (`kaliPuas`, `batasIsi`): court terisi terikat pada kepuasan pemain
- `src/bukacab.js`: halaman buka cabang dua langkah dengan baris yang sama seperti awal main (kota, court, manajer, tambahan, lalu sumber uang), fasilitas cabang, dan segel
- `src/rawat.js`: perhatian owner, cabang yang cuma dititipkan ke manajer merugi; sidak dan ambil alih memulihkannya
- `src/tipe.js`: 13 tipe lapangan pesaing (artis, gudang, open air, dan lainnya). Tiap tipe mengancam kelompok pemain tertentu dan punya obat, jalan tengah, dan jebakan sendiri; obatnya lebih murah dan ampuh kalau program yang cocok sedang jalan. Juga kabar lanjutan 2-3 bulan kemudian, empat cerita lapangan gulung net, dan latar gambarnya
- `src/buntut.js`: keputusan berbuntut, pilihan di sepuluh drama ditagih 2-7 bulan kemudian (`BUNTUT`), dengan isyarat halus saat memilih dan kalimat menggantung di Laporan
- `src/misteri.js`: misteri "Siapa pengkhianatnya?", lima bab satu tiap bulan mulai bulan 3; pelakunya beda tiap permainan, tiga petunjuk selalu menunjuk tepat satu orang (bisa juga kamu sendiri)
- `src/ending.js`: sepuluh ending rahasia (`ENDING`), daftar "???" di tab Klub, isyarat di Laporan dan layar tamat; koleksinya (`G.akh`) ikut ke lapangan baru lewat `bawaG`
- `src/radar.js`: radar investor, court yang ramai dan untung mengundang pesaing baru; pesaing juga menguat mengikuti level
- `src/area.js`: satu area berisi 5 sampai 10 lapangan yang berebut pemain; jumlah pesaing, porsi, peringkat, dan gerakan pesaing
- `src/asal.js`: kota asal yang dipilih saat mulai main, dan pengaruhnya ke sewa, tarif, pesaing, dan pengunjung
- `src/latar.js`: latar tiap kota (pantai, gunung, gedung), pohon, dan teks berjalan tarif pesaing
- `src/kota.js`: watak tiap kota cabang (siapa yang main, musim, drama khas, misi, dan tingkat kesulitan)
- `src/koper.js`: tawaran uang cucian dari Om Koper saat mau bangkrut: auto sultan, lalu ditangkap KPK (Komisi Pemburu Koper)
- `src/youth.js`: youth academy (terbuka setelah academy jalan 3 bulan) dan drama keluarganya
- `src/junior.js`: tim atlet junior, tanding dalam dan luar negeri, hadiah, dan sponsornya
- `src/drama3.js`: drama khas kota cabang
- `src/drama4.js`: drama karyawan, sponsor, dan turnamen
- `src/drama6.js`: drama dari masukan pemilik game (coach dan murid, pencari sultan, cedera, EO bingung, ibu ambisius, kejutan ulang tahun, pemburu hadiah)
- `src/drama7.js`: drama yang mengenalkan fitur Trekkr, Academy, dan turnamenpadel.com lewat kejadian lucu. Fitur yang disebut harus benar-benar ada
- `src/putar.js`: satu daftar putaran (`G.dseen`) untuk semua cerita: yang belum pernah keluar didahulukan, lalu yang paling lama tidak muncul. Juga berisi ragam teks boikot, penggemar, kas cabang, Court-porasi Raya, dan delapan drama turnamen tambahan. Cerita baru cukup lewat `pilihP`/`ragam`, jangan membuat catatan terpisah
- `src/daerah.js`: komentar pemain cabang dalam bahasa daerah beserta artinya
- `src/turun.js`: pemain memegang cabang sendiri sementara, pusat dijaga manajer
- `src/tujuan.js`: target pemain
- `src/saran.js`, `src/utang.js`: saran bulanan, pinjaman, dan syarat ekspansi
- `src/babak2.js`: tantangan level 4 (Court-porasi Raya, sewa naik, court menua)
- `src/ukur.js`: Google Analytics (properti yang sama dengan Trekkr, hanya di *.trekkr.online) dan tombol ajak teman lewat WhatsApp
- `src/bunyi.js`: notifikasi HP saat ditantang dan saat hasilnya keluar; pesannya ditampilkan `sw.js`, dikirim server (trekkrgit: migrasi 36 dan `supabase/functions/juragan-kabar`)
- `src/pwa.js`: tombol dan petunjuk pasang sebagai aplikasi (tautan langsung `/pasang`) · `sw.js` cadangan offline · `game/manifest.webmanifest` dan `game/icon-*.png` dan layar penuh otomatis di browser Android
- `src/versi.js`: pemberitahuan versi baru di Atur strategi (`gabung.js` menulis `game/versi.txt`)
- `src/klasemen.js`: Klasemen Juragan (rekor laba antar pemain, otomatis setelah masuk, bisa disembunyikan; server: `26_` dan `27_juragan_klasemen*.sql` di trekkrgit)
- `src/tantang.js`: Tantang Lapangan Sebelah (tiga pasangan dengan strategi dan taruhan kas; lawan pesaing di area dimainkan di tengah bulan dan bisa sampai bangkrut, lawan pemain lain batas menjawab 6 jam, undiannya di server: `34_juragan_tantang.sql` di trekkrgit; tanda Online dan urutan lawan dari `38_juragan_online.sql`)
- `src/akun.js`: bulan pertama boleh tanpa login, mulai bulan kedua wajib masuk dengan akun Trekkr (hanya di *.trekkr.online) dan simpanan progres di server (tabel `juragan_saves`, fungsi `jp_load`/`jp_save`, migrasinya di repo trekkrgit)
- `src/pindah.js`: pemain dari dalam Instagram, Threads, dan sejenisnya dipindah ke Chrome atau Safari supaya bisa masuk dengan Google. Progres tamu dibawa di bagian `#` alamat (tidak dikirim ke server) dan disaring saat diterima. Harus tetap jadi skrip pertama di `src/index.html`
- `src/pancing.js`: drama bisa dibagikan ke Threads. Link `/d/<kunci>` punya judul dan gambar sendiri (`game/d/`), lalu membuka drama itu di layar depan. **Setelah menambah atau mengubah drama, jalankan `node alat/drama.js`** (perlu Playwright)
- `src/awal.js`: awal main dua langkah (bangun lapangan dalam baris yang sudah terisi, lalu sumber uang), dan bulan pertama yang hanya boleh satu program. Hitungannya tetap di `src/game.js` dan `src/investor.js`
- `src/atur.js`: alur bulanan. Hasil bulan (untung atau tekor, satu sebab, satu tombol solusi, rincian dilipat), lalu Atur strategi dengan empat tab: Program, Bangun, Tanding, Klub. Tiap hal punya satu tempat saja; urusan bulan itu jadi baris di "Perlu diurus" (`urusan`), program bulan lalu terpasang sendiri (`siapAwal`), dan kabar pesaing yang dibiarkan berlaku pilihan pasifnya saat bulan dibuka (`abaiRv` di `src/area.js`) Laporan menampilkan kontribusi laba atau rugi tiap lapangan (`kartuSumbang`) kalau punya cabang.
- `src/laga.js`: laga antar lapangan. Lawan pesaing area: lawan dan taruhan dijadwalkan di Atur strategi (`G.lg.j`), strategi tiap pasangan ditanya tiga kali di tengah bulan (`R.tg`). Lawan pemain lain: strategi langsung dikirim saat menantang dan laganya baru main setelah dijawab (`G.lg.s`). Semua hasil baru dibuka di Laporan (`tutupTg`, `kartuTg`)
- `src/andalan.js`: pemain Trekkr Leaderboard yang diturunkan di Tantang Lapangan Sebelah, satu untuk tiap pasangan (`G.lg.pl`). Leaderboardnya selalu berisi putra, putri, dan fixmix (`KUOTA` di `src/game.js`). Hitungannya harus sama dengan `37_juragan_andalan.sql` di trekkrgit
- `src/rekom.js`: tiga langkah akhir bulan (Laporan, Rekomendasi, Atur strategi) yang bisa maju dan mundur. Laporan terakhir disimpan di HP (`LAP`) sampai bulan berikutnya dibuka; Rekomendasi hanya untuk dibaca, programnya diberi tanda "Disarankan" di Atur strategi
- `src/rapi.js`: tombol Kembali yang menempel di jendela panjang, layar Putar HP-mu, label peta yang tidak saling menutupi, dan sebab bangkrut (`sebabTutup`, dibaca dari riwayat 6 bulan `G.rw`)
- `src/game.js`: permainan di dalam bulan dan alur utama

## Catatan
- Hasil gabungan tetap di folder `game/`; `vercel.json` menampilkannya langsung di `/`. Gambar tetap di `/game/og.jpg` dan `/game/icon.png`, dan alamat lama `/game` dialihkan ke `/`.
- Progres pemain tersimpan di browser untuk alamat trekkr.online. Jangan alihkan pemain ke alamat lain, nanti progresnya hilang.
- Push ke `main` langsung terpasang di Vercel. Branch `claude/*` tidak dipasang, supaya hemat jatah.

## Kuota Vercel

Batasnya 100 pemasangan per 24 jam untuk satu akun, dan setiap push ke `main` memakai satu. Jalankan `python3 kuota.py` sebelum push, dan kumpulkan perubahan jadi satu push.
