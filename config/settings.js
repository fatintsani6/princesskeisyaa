/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║           OCEAN BIRTHDAY — SEMUA PENGATURAN DI SINI         ║
 * ║  Kamu HANYA perlu edit file ini. Tidak perlu buka file lain. ║
 * ╚══════════════════════════════════════════════════════════════╝
 *
 *  Cara pakai:
 *  1. Baca setiap bagian (1–7)
 *  2. Ganti nilai yang ada tanda  ← GANTI INI
 *  3. Simpan file → refresh browser
 */

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   1. PIN MASUK
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   PIN 4–6 angka yang harus diketik tamu untuk membuka website.  */
const WEBSITE_PIN = "0212";              // ← GANTI PIN

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   2. NAMA PENERIMA
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Nama yang muncul di halaman utama (hero).                      */
const RECIPIENT_NAME = "Keisya";           // ← GANTI NAMA


/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   3. MUSIK
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   FILE MUSIK  → taruh di:  assets/music/song1.mp3
   FOTO COVER  → taruh di:  assets/music/song1.jpeg  (rasio 3:4)
   Lalu ganti judul dan nama artis di bawah ini.                  */
const MUSIC_TRACKS = [
  {
    title:  "I'd Like to Watch You",             // ← GANTI JUDUL LAGU
    artist: "Sal Priadi",                   // ← GANTI NAMA ARTIS
    src:    "assets/music/song1.mp3",    //   (nama file mp3 — jangan diubah kecuali nama filenya beda)
    cover:  "assets/music/song1.jpeg",   //   (nama file cover — jangan diubah kecuali nama filenya beda)
    startTime: 0,                           // ← MULAI DARI DETIK KE BERAPA
  },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   4. FOTO GALERI
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Taruh foto di:  assets/images/
   Nama file harus:  img1.jpeg  img2.jpeg  … img8.jpeg
   Ganti caption (keterangan foto) di setiap baris.               */
const GALLERY_PHOTOS = [
  { file: "img1.jpeg", caption: "Semoga hari ini banyak hal kecil yang bikin kamu senyum." },  // ← GANTI CAPTION
  { file: "img2.jpeg", caption: "Kamu sudah sejauh ini. Jangan lupa bangga sama diri sendiri." },
  { file: "img3.jpeg", caption: "Pelan-pelan juga tetap maju, Keisya." },
  { file: "img4.jpeg", caption: "Semoga kuliah dan semua hal baru terasa makin ringan." },
  { file: "img5.jpeg", caption: "Kamu boleh istirahat. Nggak harus kuat setiap waktu." },
  { file: "img6.jpeg", caption: "Satu hari sulit bukan berarti kamu nggak mampu." },
  { file: "img7.jpeg", caption: "Semoga banyak hal baik datang di tahun ini." },
  { file: "img8.jpeg", caption: "Selamat ulang tahun, Keisya. Tetap jadi dirimu sendiri." },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   5. ISI SURAT
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Setiap string adalah satu paragraf.
   Bisa ditambah atau dikurangi paragrafnya.                       */
const LETTER_PARAGRAPHS = [
  "Keisya, selamat ulang tahun ya! Semoga hari ini kamu bisa menikmati banyak hal kecil yang bikin hati hangat, dan ngerasa disayang sama orang-orang di sekitarmu.",
  "Aku tahu jadi maba itu banyak banget hal barunya. Ada hari-hari yang bikin bingung atau capek, apalagi saat kamu harus menghadapi semuanya sendiri. Tapi kamu sudah sampai sejauh ini, dan kamu bisa melewati hal-hal sulit itu meski harus menjalaninya sendirian.",
  "Kamu memang perempuan yang kuat, tapi kamu nggak harus selalu kelihatan kuat. Kalau lagi capek, istirahat dulu. Kalau butuh bantuan, nggak apa-apa buat minta tolong. Kamu tetap berharga, bahkan saat semuanya terasa berat.",
  "Semoga di umur yang baru ini kuliahmu dilancarkan, kamu ketemu banyak hal baik, dan perlahan makin yakin sama kemampuanmu sendiri. Kamu bisa melewati ini, satu langkah kecil setiap kali. Selamat ulang tahun, Keisya. Semoga bahagiamu banyak, ya.",
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   6. KENANGAN (TIMELINE)
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   depth  = kedalaman yang ditampilkan (label saja)
   year   = judul bab
   title  = judul kenangan
   text   = isi cerita                                             */
const MEMORIES = [
  {
    depth: "2m",
    year:  "Langkah Pertama",
    title: "Memulai hal baru",
    text:  "Jadi mahasiswa baru berarti berani masuk ke dunia yang belum kamu kenal. Kamu sudah mengambil langkah itu, dan itu patut dirayakan.",
  },
  {
    depth: "8m",
    year:  "Hari-hari yang Berat",
    title: "Tetap jalan meski sendirian",
    text:  "Nggak semua hari mudah, apalagi saat rasanya harus mengurus semuanya sendiri. Tapi kamu tetap bertahan dan terus mencoba.",
  },
  {
    depth: "16m",
    year:  "Sedikit demi Sedikit",
    title: "Kamu sudah sejauh ini",
    text:  "Nggak perlu punya semua jawaban sekarang. Selesaikan satu hal dulu, lalu lanjut lagi saat kamu siap.",
  },
  {
    depth: "24m",
    year:  "Tahun yang Baru",
    title: "Banyak hal baik menunggu",
    text:  "Semoga perjalanan ke depan membawa teman-teman baik, pengalaman seru, dan lebih banyak alasan untuk tersenyum.",
  },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   7. UCAPAN ULANG TAHUN
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   icon: wave | shell | star | compass | anchor | heart
   text: isi ucapannya                                            */
const WISHES = [
  { icon: "wave",    text: "Semoga kuliahmu lancar dan kamu makin percaya sama kemampuanmu sendiri." },
  { icon: "shell",   text: "Semoga hari-harimu di kampus dipenuhi teman baik dan pengalaman seru." },
  { icon: "star",    text: "Kalau capek, istirahat ya. Kamu nggak perlu menyelesaikan semuanya sekaligus." },
  { icon: "compass", text: "Semoga setiap langkah kecil membawamu lebih dekat ke hal-hal yang kamu impikan." },
  { icon: "anchor",  text: "Kamu kuat, tapi kamu juga boleh minta ditemani. Nggak harus menghadapi semuanya sendirian." },
  { icon: "heart",   text: "Selamat ulang tahun, Keisya. Semoga tahun ini baik banget sama kamu." },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   JANGAN EDIT DI BAWAH INI
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
(function (window) {
  window.WEBSITE_PIN = String(WEBSITE_PIN);
  /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   8. WHATSAPP REPLY BUTTON
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Nomor WA untuk membalas pesan setelah lilin ditiup.
   Gunakan format internasional tanpa tanda + (contoh: 62812...) */
const WHATSAPP_NUMBER = "";   // ← GANTI NOMOR WA YANG ORDER
const WHATSAPP_MESSAGE = "Makasih ya, ucapannya bikin aku senang!"; // ← GANTI PESAN OTOMATIS

window.OCEAN_SETTINGS = {
    recipientName:    String(RECIPIENT_NAME),
    galleryPhotos:    GALLERY_PHOTOS,
    musicTracks:      MUSIC_TRACKS,
    letterParagraphs: LETTER_PARAGRAPHS,
    memories:         MEMORIES,
    wishes:           WISHES,
    whatsappNumber:   WHATSAPP_NUMBER,
    whatsappMessage:  WHATSAPP_MESSAGE
  };
})(window);
