import type { PsyTest } from "@/lib/types";

const FREQUENCY_5 = [
  { label: "Tidak pernah", value: 0 },
  { label: "Hampir tidak pernah", value: 1 },
  { label: "Kadang-kadang", value: 2 },
  { label: "Cukup sering", value: 3 },
  { label: "Sangat sering", value: 4 },
];

const FREQUENCY_4 = [
  { label: "Tidak pernah", value: 0, hint: "0 hari" },
  { label: "Beberapa hari", value: 1, hint: "1–6 hari" },
  { label: "Lebih dari separuh waktu", value: 2, hint: "7–11 hari" },
  { label: "Hampir setiap hari", value: 3, hint: "12–14 hari" },
];

const AGREEMENT_5 = [
  { label: "Sangat tidak setuju", value: 0 },
  { label: "Tidak setuju", value: 1 },
  { label: "Netral", value: 2 },
  { label: "Setuju", value: 3 },
  { label: "Sangat setuju", value: 4 },
];

export const TESTS: PsyTest[] = [
  {
    slug: "tingkat-stres",
    title: "Tes Tingkat Stres",
    shortTitle: "Tingkat Stres",
    category: "Kesehatan mental",
    tagline: "Seberapa berat beban yang sedang kamu bawa?",
    description:
      "Ukur seberapa besar tekanan yang kamu rasakan dalam sebulan terakhir, lalu pahami langkah kecil untuk memulihkan ritme hidupmu.",
    intro: [
      "Stres adalah respons alami tubuh saat menghadapi tuntutan. Dalam kadar tertentu ia membantu kita tetap waspada; tetapi ketika berlangsung lama tanpa jeda, tubuh dan pikiran mulai kehabisan tenaga.",
      "Tes ini diadaptasi dari pendekatan Perceived Stress Scale. Jawablah berdasarkan apa yang benar-benar kamu rasakan dalam sebulan terakhir, bukan yang seharusnya kamu rasakan.",
    ],
    durationMin: 5,
    icon: "waves",
    accent: "sage",
    options: FREQUENCY_5,
    questions: [
      { id: "s1", text: "Dalam sebulan terakhir, seberapa sering kamu merasa kesal karena hal yang tidak terduga terjadi?" },
      { id: "s2", text: "Seberapa sering kamu merasa tidak mampu mengendalikan hal-hal penting dalam hidupmu?" },
      { id: "s3", text: "Seberapa sering kamu merasa gugup dan tertekan?" },
      { id: "s4", text: "Seberapa sering kamu merasa yakin mampu menangani masalah pribadimu?", reverse: true },
      { id: "s5", text: "Seberapa sering kamu merasa segala sesuatunya berjalan sesuai keinginanmu?", reverse: true },
      { id: "s6", text: "Seberapa sering kamu merasa tidak sanggup mengatasi semua hal yang harus kamu lakukan?" },
      { id: "s7", text: "Seberapa sering kamu mampu mengendalikan hal-hal yang mengganggu dalam hidupmu?", reverse: true },
      { id: "s8", text: "Seberapa sering kamu merasa dapat menguasai keadaan?", reverse: true },
      { id: "s9", text: "Seberapa sering kamu marah karena hal-hal yang berada di luar kendalimu?" },
      { id: "s10", text: "Seberapa sering kamu merasa kesulitan menumpuk begitu tinggi sehingga tidak mampu mengatasinya?" },
    ],
    scoring: {
      kind: "scale",
      bands: [
        {
          id: "rendah",
          label: "Rendah",
          min: 0,
          max: 13,
          tone: "calm",
          headline: "Tingkat stresmu sedang di zona tenang",
          summary:
            "Sejauh ini kamu cukup mampu menyeimbangkan tuntutan dan waktu pemulihan. Tubuh serta pikiranmu punya ruang untuk bernapas — ini modal penting untuk menghadapi hal-hal yang datang nanti.",
          signs: [
            "Kamu masih bisa fokus pada tugas harian.",
            "Tidur dan nafsu makan relatif stabil.",
            "Masalah terasa mengganggu, tetapi tidak menguasai hari-harimu.",
          ],
          strengths: [
            "Ritme pemulihanmu bekerja dengan baik.",
            "Kamu cenderung melihat masalah secara proporsional.",
          ],
          growth: [
            "Tetap jaga batas antara kerja, belajar, dan istirahat.",
            "Siapkan rutinitas kecil untuk momen ketika tekanan meningkat.",
          ],
          actions: [
            "Luangkan 10 menit tanpa layar setiap hari.",
            "Catat satu hal yang berjalan baik hari ini.",
            "Kenali tanda awal tubuh saat mulai tegang.",
          ],
          articleSlug: "mengelola-stres-sehari-hari",
        },
        {
          id: "sedang",
          label: "Sedang",
          min: 14,
          max: 26,
          tone: "watch",
          headline: "Tingkat stresmu di zona waspada",
          summary:
            "Ada ketegangan yang cukup terasa dalam keseharianmu. Belum tentu berbahaya, tetapi tubuhmu mulai mengirim sinyal bahwa beban dan waktu pulih belum seimbang.",
          signs: [
            "Sulit rileks meski sedang tidak mengerjakan apa pun.",
            "Mudah tersinggung atau kehilangan fokus.",
            "Tidur kurang nyenyak, atau bangun dengan perasaan belum segar.",
          ],
          strengths: [
            "Kesadaranmu terhadap kondisi diri mulai terbentuk.",
            "Kamu masih punya energi untuk melakukan perubahan kecil.",
          ],
          growth: [
            "Turunkan satu tuntutan yang sebenarnya opsional.",
            "Beri jeda nyata di antara aktivitas, bukan sekadar berpindah layar.",
          ],
          actions: [
            "Coba pernapasan 4-7-8 selama dua menit, dua kali sehari.",
            "Tentukan satu jam tanpa tuntutan setiap hari.",
            "Ceritakan bebanmu pada satu orang yang kamu percaya.",
          ],
          articleSlug: "mengelola-stres-sehari-hari",
        },
        {
          id: "tinggi",
          label: "Tinggi",
          min: 27,
          max: 40,
          tone: "alert",
          headline: "Tingkat stresmu tinggi — saatnya melambat",
          summary:
            "Kamu sedang menanggung tekanan yang cukup berat. Ini bukan tanda kelemahan; ini tanda bahwa kapasitasmu sedang dipakai sampai batasnya. Prioritaskan pemulihan, dan pertimbangkan dukungan profesional.",
          signs: [
            "Perasaan kewalahan yang sering muncul.",
            "Keluhan fisik seperti tegang leher, sakit kepala, atau gangguan pencernaan.",
            "Sulit tidur, atau justru tidur berlebihan.",
          ],
          strengths: [
            "Kamu bertahan sejauh ini, dan itu berarti sesuatu.",
            "Kamu sedang jujur pada diri sendiri dengan mengakui beban ini.",
          ],
          growth: [
            "Kurangi atau delegasikan tuntutan yang paling mendesak.",
            "Jangan menunggu sampai terasa lebih parah untuk meminta bantuan.",
          ],
          actions: [
            "Hubungi psikolog atau layanan konseling dalam minggu ini.",
            "Pilih satu tugas yang bisa ditunda tanpa konsekuensi besar.",
            "Beri tahu orang terdekat bahwa kamu sedang butuh ruang.",
          ],
          articleSlug: "mengelola-stres-sehari-hari",
        },
      ],
    },
    benefits: [
      "Melihat gambaran beban stres dalam sebulan terakhir.",
      "Mengenali sinyal tubuh yang sering terlewat.",
      "Mendapat langkah pemulihan yang bisa langsung dicoba.",
    ],
    audience: "Untuk siapa saja yang merasa hari-harinya sedang padat dan penuh tuntutan.",
    disclaimer:
      "Hasil tes ini bersifat edukatif dan bukan diagnosis medis. Jika kamu merasa kesulitan berfungsi sehari-hari, pertimbangkan untuk berbicara dengan psikolog atau tenaga kesehatan profesional.",
    reportExtras: [
      {
        title: "Peta pemicu & pola stres",
        body: "Laporan lengkap membedah pola jawabanmu untuk melihat area hidup yang paling banyak menyumbang tekanan, serta respons otomatis yang mungkin sedang memperkuatnya.",
        points: [
          "Area tuntutan utama: pekerjaan, relasi, atau ketidakpastian.",
          "Pola pikiran yang membuat tekanan terasa lebih berat.",
          "Kebiasaan pemulihan yang sudah berjalan dan yang masih bolong.",
        ],
      },
      {
        title: "Rencana pemulihan 7 hari",
        body: "Rencana harian yang realistis untuk menurunkan ketegangan tanpa mengubah seluruh hidupmu sekaligus.",
        points: [
          "Jeda napas terpandu dan latihan grounding singkat.",
          "Cara menetapkan satu batas sehat per hari.",
          "Ritual penutup hari untuk membantu tidur lebih tenang.",
        ],
      },
      {
        title: "Kapan perlu bantuan profesional",
        body: "Tanda-tanda yang perlu diperhatikan dan cara memilih jenis dukungan yang sesuai — konseling, asesmen psikolog, atau layanan medis.",
      },
    ],
  },
  {
    slug: "burnout-kerja",
    title: "Tes Burnout Kerja",
    shortTitle: "Burnout Kerja",
    category: "Karier & produktivitas",
    tagline: "Lelah yang tak hilang meski sudah beristirahat.",
    description:
      "Kenali apakah kelelahanmu masih bisa diatasi dengan jeda, atau sudah berkembang menjadi burnout yang butuh perubahan lebih mendasar.",
    intro: [
      "Burnout bukan sekadar rasa lelah setelah hari yang panjang. Ia adalah kondisi kelelahan kronis akibat tekanan kerja atau belajar yang berlangsung lama, sering disertai rasa sinis dan penurunan rasa mampu.",
      "Tes ini melihat tiga dimensi utama burnout: kelelahan emosional, sinisme, dan efektivitas diri. Jawab dengan jujur sesuai pengalamanmu beberapa bulan terakhir.",
    ],
    durationMin: 6,
    icon: "flame",
    accent: "apricot",
    options: FREQUENCY_5,
    questions: [
      { id: "b1", text: "Aku merasa lelah secara emosional karena pekerjaan atau studiku.", dimension: "EE" },
      { id: "b2", text: "Aku merasa terkuras di akhir hari kerja atau hari kuliah.", dimension: "EE" },
      { id: "b3", text: "Aku bangun dengan perasaan lelah meskipun sudah tidur.", dimension: "EE" },
      { id: "b4", text: "Menjalani pekerjaan atau perkuliahan terasa seperti beban yang berat.", dimension: "EE" },
      { id: "b5", text: "Aku menjadi lebih sinis terhadap orang-orang di sekitarku.", dimension: "DP" },
      { id: "b6", text: "Aku merasa kurang peduli dengan hasil pekerjaan atau tugasku.", dimension: "DP" },
      { id: "b7", text: "Aku meragukan makna dari apa yang sedang aku kerjakan.", dimension: "DP" },
      { id: "b8", text: "Aku menarik diri dari teman atau rekan kerja.", dimension: "DP" },
      { id: "b9", text: "Aku merasa berenergi saat mengerjakan hal-hal yang berarti bagiku.", dimension: "PA", reverse: true },
      { id: "b10", text: "Aku merasa mampu menyelesaikan tugasku dengan baik.", dimension: "PA", reverse: true },
      { id: "b11", text: "Aku masih menemukan hal yang membuatku bersemangat.", dimension: "PA", reverse: true },
      { id: "b12", text: "Aku bangga dengan apa yang sudah aku kerjakan.", dimension: "PA", reverse: true },
    ],
    scoring: {
      kind: "scale",
      dimensions: [
        {
          key: "EE",
          label: "Kelelahan emosional",
          short: "Emosi",
          description: "Seberapa terkuras energi emosionalmu oleh tuntutan kerja atau studi.",
        },
        {
          key: "DP",
          label: "Sinisme",
          short: "Sinisme",
          description: "Jarak emosional dan sikap acuh yang muncul sebagai bentuk perlindungan diri.",
        },
        {
          key: "PA",
          label: "Efektivitas diri",
          short: "Efektivitas",
          description: "Perasaan mampu, berarti, dan bangga terhadap apa yang kamu kerjakan.",
        },
      ],
      bands: [
        {
          id: "rendah",
          label: "Rendah",
          min: 0,
          max: 15,
          tone: "calm",
          headline: "Energi kerjamu masih cukup terjaga",
          summary:
            "Kelelahan yang kamu rasakan masih dalam batas wajar dan cenderung pulih setelah istirahat. Kamu masih menemukan makna dan rasa mampu dalam aktivitasmu.",
          signs: [
            "Kelelahan muncul, tetapi membaik setelah jeda.",
            "Kamu masih peduli dan terlibat dengan pekerjaan atau studimu.",
            "Rasa mampu dan bangga masih hadir dalam keseharian.",
          ],
          strengths: [
            "Kamu punya ritme pemulihan yang cukup baik.",
            "Keterlibatanmu masih terasa hidup.",
          ],
          growth: [
            "Jaga batas agar energi tidak terkuras tanpa sadar.",
            "Perhatikan tanda awal kelelahan sebelum menumpuk.",
          ],
          actions: [
            "Tentukan satu hari tanpa notifikasi kerja setiap minggu.",
            "Rayakan satu pencapaian kecil di akhir pekan.",
            "Cek beban kerjamu bersama atasan atau dosen pembimbing.",
          ],
          articleSlug: "burnout-bukan-malas",
        },
        {
          id: "sedang",
          label: "Sedang",
          min: 16,
          max: 31,
          tone: "watch",
          headline: "Tanda-tanda lelah mulai menumpuk",
          summary:
            "Ada kelelahan yang tidak sepenuhnya pulih dengan istirahat biasa. Kamu mungkin mulai menjaga jarak dari pekerjaan atau merasa hasilmu tidak lagi berarti seperti dulu.",
          signs: [
            "Akhir pekan tidak cukup untuk memulihkan energimu.",
            "Mulai muncul rasa acuh pada tugas atau rekan kerja.",
            "Kamu mempertanyakan apakah semua usaha ini layak.",
          ],
          strengths: [
            "Kamu masih sadar bahwa ada sesuatu yang perlu diubah.",
            "Masih ada area kerja yang memberimu rasa mampu.",
          ],
          growth: [
            "Kurangi intensitas, bukan hanya menambah waktu istirahat.",
            "Bicarakan beban dengan orang yang bisa mengubahnya.",
          ],
          actions: [
            "Identifikasi satu sumber kelelahan terbesar minggu ini.",
            "Tolak atau tunda satu komitmen opsional.",
            "Luangkan 15 menit untuk aktivitas yang tidak menghasilkan apa pun.",
          ],
          articleSlug: "burnout-bukan-malas",
        },
        {
          id: "tinggi",
          label: "Tinggi",
          min: 32,
          max: 48,
          tone: "alert",
          headline: "Kamu mungkin sedang mengalami burnout",
          summary:
            "Pola jawabanmu menunjukkan kelelahan emosional yang tinggi, jarak dari orang lain, dan rasa mampu yang menurun. Ini kondisi yang nyata dan layak ditangani dengan serius.",
          signs: [
            "Merasa kosong dan terkuras hampir setiap hari.",
            "Menjauh dari rekan kerja atau menurunnya kualitas kerja.",
            "Meragukan kemampuan dan makna dari apa yang kamu lakukan.",
          ],
          strengths: [
            "Kamu berhasil mengenali kondisi ini — langkah pertama yang penting.",
            "Masih ada hal yang kamu pedulikan, atau kamu tidak akan sampai di sini.",
          ],
          growth: [
            "Pemulihan burnout biasanya butuh perubahan struktur, bukan hanya liburan.",
            "Dukungan profesional dapat membantu memetakan batas dan rencana yang realistis.",
          ],
          actions: [
            "Jadwalkan sesi konseling untuk membahas beban kerja dan batasmu.",
            "Bicarakan pengurangan beban dengan atasan atau pihak kampus.",
            "Hindari mengambil komitmen baru sampai energimu pulih.",
          ],
          articleSlug: "burnout-bukan-malas",
        },
      ],
    },
    benefits: [
      "Memetakan tiga dimensi burnout secara terpisah.",
      "Membedakan kelelahan biasa dan kelelahan kronis.",
      "Membantu menentukan langkah pemulihan yang tepat.",
    ],
    audience: "Untuk pekerja, mahasiswa, dan siapa pun yang merasa lelah tak kunjung pulih.",
    disclaimer:
      "Tes ini bersifat skrining edukatif, bukan diagnosis. Burnout perlu dinilai oleh profesional, terutama jika sudah mengganggu kesehatan fisik dan kemampuanmu menjalani hari.",
    reportExtras: [
      {
        title: "Profil tiga dimensi burnout",
        body: "Laporan lengkap menjelaskan kombinasi kelelahan emosional, sinisme, dan efektivitas dirimu, serta arti kombinasi tersebut dalam keseharian.",
        points: [
          "Dimensi yang paling membutuhkan perhatian lebih dulu.",
          "Cara dimensi lain ikut menutupi atau memperburuk kondisimu.",
          "Perbedaan burnout dengan depresi dan kelelahan biasa.",
        ],
      },
      {
        title: "Protokol pemulihan 4 minggu",
        body: "Rangkaian langkah mingguan untuk mengembalikan energi, memperbaiki batas, dan merawat kembali rasa mampu.",
        points: [
          "Audit beban kerja dan 'biaya' setiap komitmen.",
          "Latihan menetapkan batas dengan kalimat yang bisa dipakai.",
          "Ritual pemulihan yang tidak menuntut produktivitas.",
        ],
      },
      {
        title: "Percakapan sulit yang perlu disiapkan",
        body: "Panduan menyusun percakapan dengan atasan, dosen, atau keluarga tentang beban yang perlu dikurangi.",
      },
    ],
  },
  {
    slug: "tingkat-kecemasan",
    title: "Tes Tingkat Kecemasan",
    shortTitle: "Tingkat Kecemasan",
    category: "Kesehatan mental",
    tagline: "Saat pikiran terus waspada pada kemungkinan terburuk.",
    description:
      "Dalam dua minggu terakhir, seberapa sering rasa cemas mengganggu harimu? Kenali intensitasnya dan cara menenangkan pikiran dengan lebih baik.",
    intro: [
      "Cemas adalah sinyal yang normal. Namun ketika rasa waspada muncul hampir setiap hari, sulit dikendalikan, dan mulai mengganggu tidur, pekerjaan, atau relasi, ia layak diperhatikan lebih serius.",
      "Tes ini diadaptasi dari pendekatan GAD-7. Renungkan dua minggu terakhir dan pilih jawaban yang paling menggambarkan pengalamanmu.",
    ],
    durationMin: 3,
    icon: "wind",
    accent: "sky",
    options: FREQUENCY_4,
    questions: [
      { id: "a1", text: "Merasa gugup, cemas, atau tegang.", dimension: "GAD" },
      { id: "a2", text: "Tidak mampu menghentikan atau mengendalikan rasa khawatir.", dimension: "GAD" },
      { id: "a3", text: "Terlalu banyak mengkhawatirkan berbagai hal.", dimension: "GAD" },
      { id: "a4", text: "Kesulitan bersantai.", dimension: "GAD" },
      { id: "a5", text: "Merasa gelisah hingga sulit duduk tenang.", dimension: "GAD" },
      { id: "a6", text: "Mudah tersinggung atau cepat marah.", dimension: "GAD" },
      { id: "a7", text: "Merasa takut seolah ada hal buruk yang akan terjadi.", dimension: "GAD" },
    ],
    scoring: {
      kind: "scale",
      bands: [
        {
          id: "minimal",
          label: "Minimal",
          min: 0,
          max: 4,
          tone: "calm",
          headline: "Rasa cemas masih dalam kadar yang wajar",
          summary:
            "Dalam dua minggu terakhir, kecemasan yang kamu rasakan relatif ringan. Kamu cukup mampu kembali tenang setelah momen yang menegangkan.",
          signs: [
            "Pikiran cemas muncul sesekali, tetapi tidak bertahan lama.",
            "Kamu masih bisa menikmati aktivitas sehari-hari.",
            "Tubuhmu jarang menunjukkan ketegangan yang berlebihan.",
          ],
          strengths: [
            "Kemampuanmu untuk kembali tenang cukup baik.",
            "Kamu peka terhadap sinyal tubuh sendiri.",
          ],
          growth: [
            "Tetap latih cara menenangkan diri saat tekanan datang.",
            "Perhatikan pola munculnya kecemasan agar lebih siap.",
          ],
          actions: [
            "Sisihkan 5 menit untuk mencatat kekhawatiran dan faktanya.",
            "Coba latihan pernapasan sebelum tidur.",
            "Batasi paparan berita yang memicu rasa waspada.",
          ],
          articleSlug: "cemas-yang-tidak-perlu-ditakuti",
        },
        {
          id: "ringan",
          label: "Ringan",
          min: 5,
          max: 9,
          tone: "watch",
          headline: "Ada kecemasan ringan yang hadir cukup sering",
          summary:
            "Rasa khawatir muncul lebih sering dari yang kamu inginkan, tetapi belum mendominasi harimu. Ini waktu yang baik untuk memperkuat cara-cara menenangkan diri.",
          signs: [
            "Sulit berhenti memikirkan kemungkinan buruk.",
            "Tubuh terasa tegang di momen-momen tertentu.",
            "Kadang sulit fokus karena pikiran terus berjalan.",
          ],
          strengths: [
            "Kamu masih bisa menjalani rutinitas dengan cukup baik.",
            "Ada kesadaran bahwa pikiranmu sedang waspada berlebihan.",
          ],
          growth: [
            "Latih grounding saat pikiran mulai berputar.",
            "Kurangi kebiasaan memeriksa hal-hal yang memicu cemas.",
          ],
          actions: [
            "Gunakan teknik 5-4-3-2-1 saat cemas muncul.",
            "Tuliskan kekhawatiran, lalu tandai mana yang bisa dikendalikan.",
            "Bicarakan rasa cemas dengan orang yang aman.",
          ],
          articleSlug: "cemas-yang-tidak-perlu-ditakuti",
        },
        {
          id: "sedang",
          label: "Sedang",
          min: 10,
          max: 14,
          tone: "watch",
          headline: "Kecemasanmu cukup mengganggu keseharian",
          summary:
            "Rasa khawatir dan tegang muncul cukup sering hingga memengaruhi fokus, tidur, atau suasana hatimu. Dukungan tambahan akan sangat membantu di titik ini.",
          signs: [
            "Khawatir hampir setiap hari tentang banyak hal.",
            "Sulit rileks, tidur, atau berkonsentrasi.",
            "Mudah tersinggung atau merasa gelisah.",
          ],
          strengths: [
            "Kamu mengakui kondisi ini dengan jujur.",
            "Kamu masih punya ruang untuk mencoba strategi baru.",
          ],
          growth: [
            "Pertimbangkan bantuan profesional sebelum gejala makin kuat.",
            "Bangun rutinitas harian yang memberi rasa aman.",
          ],
          actions: [
            "Jadwalkan konseling dengan psikolog dalam beberapa minggu ke depan.",
            "Kurangi kafein dan waktu layar sebelum tidur.",
            "Beri tahu satu orang terdekat apa yang bisa membantumu.",
          ],
          articleSlug: "cemas-yang-tidak-perlu-ditakuti",
        },
        {
          id: "berat",
          label: "Berat",
          min: 15,
          max: 21,
          tone: "alert",
          headline: "Kecemasanmu terasa berat — kamu tidak perlu menghadapinya sendiri",
          summary:
            "Dalam dua minggu terakhir, kecemasan tampaknya hadir hampir setiap hari dan cukup mengganggu hidupmu. Ini kondisi yang pantas mendapat perhatian profesional, bukan sesuatu yang harus kamu paksakan untuk dilewati sendirian.",
          signs: [
            "Rasa cemas hampir selalu ada dan sulit dikendalikan.",
            "Gangguan tidur, gelisah, atau ketegangan fisik yang menetap.",
            "Aktivitas sehari-hari terasa lebih sulit dijalani.",
          ],
          strengths: [
            "Kamu menyelesaikan tes ini — tanda bahwa kamu peduli pada dirimu.",
            "Kejujuranmu membuka jalan untuk mendapat bantuan yang tepat.",
          ],
          growth: [
            "Cari dukungan profesional sesegera mungkin.",
            "Fokus pada kebutuhan dasar: tidur, makan, dan rasa aman.",
          ],
          actions: [
            "Hubungi psikolog atau layanan kesehatan jiwa terdekat.",
            "Ceritakan kondisimu pada orang yang bisa menemanimu.",
            "Hindari mengisolasi diri saat rasa cemas memuncak.",
          ],
          articleSlug: "cemas-yang-tidak-perlu-ditakuti",
        },
      ],
    },
    benefits: [
      "Mengukur seberapa sering cemas mengganggu harimu.",
      "Membedakan rasa cemas biasa dan yang perlu perhatian.",
      "Menemukan strategi menenangkan diri yang praktis.",
    ],
    audience: "Untuk kamu yang sering merasa gelisah, tegang, atau sulit berhenti khawatir.",
    disclaimer:
      "Tes ini bukan alat diagnosis gangguan kecemasan. Jika rasa cemas memburuk, disertai serangan panik, atau membuatmu sulit menjalani hari, segera cari bantuan profesional. Dalam keadaan darurat, hubungi layanan kesehatan jiwa setempat.",
    reportExtras: [
      {
        title: "Pola pemicu kecemasan",
        body: "Laporan lengkap membantu memetakan situasi, pikiran, dan sensasi tubuh yang paling sering mendahului rasa cemasmu.",
        points: [
          "Pemicu internal seperti overthinking dan self-talk.",
          "Pemicu eksternal seperti pekerjaan, relasi, dan media sosial.",
          "Siklus pikiran–tubuh yang menjaga kecemasan tetap hidup.",
        ],
      },
      {
        title: "Kotak alat menenangkan diri",
        body: "Kumpulan teknik yang bisa dipakai kapan saja, lengkap dengan durasi dan cara memilihnya sesuai situasi.",
        points: [
          "Pernapasan terpandu dan relaksasi otot singkat.",
          "Teknik grounding saat pikiran berputar.",
          "Cara menyusun 'kekhawatiran terstruktur' 10 menit.",
        ],
      },
      {
        title: "Rencana mencari dukungan",
        body: "Panduan menentukan kapan perlu konseling, apa yang bisa diceritakan di sesi pertama, dan bagaimana memilih psikolog yang cocok.",
      },
    ],
  },
  {
    slug: "kepribadian-big-five",
    title: "Tes Kepribadian Big Five",
    shortTitle: "Kepribadian Big Five",
    category: "Mengenal diri",
    tagline: "Peta lima dimensi yang membentuk caramu menjalani hidup.",
    description:
      "Big Five memotret kecenderunganmu pada keterbukaan, keteraturan, sosialitas, kehangatan, dan kepekaan emosi — bukan untuk mengekotakmu, tapi untuk memahamimu.",
    intro: [
      "Big Five adalah salah satu kerangka kepribadian paling banyak diteliti. Alih-alih mengelompokkan orang ke dalam tipe, ia menggambarkan lima dimensi yang ada pada semua orang dengan kadar berbeda.",
      "Jawablah sesuai kecenderunganmu yang sebenarnya, bukan versi ideal dirimu. Tidak ada jawaban benar atau salah dalam tes ini.",
    ],
    durationMin: 7,
    icon: "compass",
    accent: "lilac",
    options: AGREEMENT_5,
    questions: [
      { id: "p1", text: "Aku senang mencoba pengalaman baru meski belum tahu hasilnya.", dimension: "O" },
      { id: "p2", text: "Aku sering membayangkan kemungkinan yang belum terpikirkan orang lain.", dimension: "O" },
      { id: "p3", text: "Aku lebih suka rutinitas yang sama setiap hari.", dimension: "O", reverse: true },
      { id: "p4", text: "Diskusi tentang ide-ide abstrak membuatku bosan.", dimension: "O", reverse: true },
      { id: "p5", text: "Aku membuat rencana sebelum memulai sesuatu.", dimension: "C" },
      { id: "p6", text: "Aku menyelesaikan tugas sampai tuntas, bahkan ketika sudah bosan.", dimension: "C" },
      { id: "p7", text: "Aku sering menunda pekerjaan sampai menit terakhir.", dimension: "C", reverse: true },
      { id: "p8", text: "Meja atau ruang kerjaku cenderung berantakan.", dimension: "C", reverse: true },
      { id: "p9", text: "Aku menikmati percakapan dengan orang yang baru dikenal.", dimension: "E" },
      { id: "p10", text: "Aku merasa berenergi setelah bertemu banyak orang.", dimension: "E" },
      { id: "p11", text: "Aku menghindari situasi yang membuatku menjadi pusat perhatian.", dimension: "E", reverse: true },
      { id: "p12", text: "Aku lebih memilih menghabiskan waktu sendirian daripada berkumpul.", dimension: "E", reverse: true },
      { id: "p13", text: "Aku berusaha memahami sudut pandang orang lain sebelum menilai.", dimension: "A" },
      { id: "p14", text: "Aku mudah memaafkan orang yang berbuat salah padaku.", dimension: "A" },
      { id: "p15", text: "Aku sering memenangkan argumen dengan cara apa pun.", dimension: "A", reverse: true },
      { id: "p16", text: "Aku sulit mempercayai niat baik orang lain.", dimension: "A", reverse: true },
      { id: "p17", text: "Aku mudah merasa cemas meski masalahnya belum terjadi.", dimension: "N" },
      { id: "p18", text: "Kritik kecil bisa mengganggu pikiranku seharian.", dimension: "N" },
      { id: "p19", text: "Aku tetap tenang saat menghadapi tekanan.", dimension: "N", reverse: true },
      { id: "p20", text: "Aku pulih dengan cepat setelah pengalaman yang tidak menyenangkan.", dimension: "N", reverse: true },
    ],
    scoring: {
      kind: "profile",
      dimensions: [
        {
          key: "O",
          label: "Keterbukaan",
          short: "Openness",
          description: "Seberapa terbuka kamu pada ide, pengalaman, dan cara pandang baru.",
        },
        {
          key: "C",
          label: "Keteraturan",
          short: "Conscientiousness",
          description: "Seberapa terorganisir, disiplin, dan gigih kamu dalam mencapai tujuan.",
        },
        {
          key: "E",
          label: "Ekstraversi",
          short: "Extraversion",
          description: "Seberapa besar energimu berasal dari interaksi sosial.",
        },
        {
          key: "A",
          label: "Kehangatan",
          short: "Agreeableness",
          description: "Seberapa mudah kamu bekerja sama, percaya, dan peduli pada orang lain.",
        },
        {
          key: "N",
          label: "Kepekaan emosi",
          short: "Neuroticism",
          description: "Seberapa kuat kamu merasakan tekanan, kecemasan, dan naik-turun emosi.",
        },
      ],
      archetypes: [
        {
          key: "O+C",
          title: "Arsitek Ide",
          line: "Menyusun visi besar lalu merapikannya menjadi rencana.",
          description:
            "Kombinasi keterbukaan dan keteraturan membuatmu nyaman bermain dengan gagasan baru sekaligus tekun mewujudkannya. Kamu bisa menjadi perancang yang langka: imajinatif tanpa kehilangan pijakan.",
        },
        {
          key: "O+E",
          title: "Penjelajah Sosial",
          line: "Haus pengalaman baru dan senang membaginya dengan orang lain.",
          description:
            "Kamu menikmati hal-hal baru dan interaksi sosial secara bersamaan. Energimu menular, tetapi penting untuk tetap punya ruang hening agar ide-ide besar tidak cepat menguap.",
        },
        {
          key: "O+A",
          title: "Pemimpi Empatik",
          line: "Imajinatif, peka, dan hangat pada orang lain.",
          description:
            "Kamu melihat banyak kemungkinan dan memperhatikan perasaan orang di sekitarmu. Kekuatanmu ada pada kreativitas yang membumi dan kemampuan mendengar — jaga agar kebutuhanmu sendiri tidak tenggelam.",
        },
        {
          key: "O+N",
          title: "Perenung Kreatif",
          line: "Kaya gagasan dan perasaan; butuh ruang untuk jeda.",
          description:
            "Dunia batinmu luas dan detail. Kepekaan ini bisa menjadi bahan bakar karya yang mendalam, asalkan kamu punya ritual untuk menenangkan pikiran yang terlalu ramai.",
        },
        {
          key: "C+E",
          title: "Pemimpin Terarah",
          line: "Terorganisir dan mampu menggerakkan orang di sekitarnya.",
          description:
            "Kamu menggabungkan disiplin dengan energi sosial. Orang cenderung mengandalkanmu, jadi penting untuk mendelegasikan dan menyisakan ruang agar kamu tidak selalu menjadi yang mengurus segalanya.",
        },
        {
          key: "C+A",
          title: "Penjaga Aman",
          line: "Dapat diandalkan, teliti, dan penuh perhatian.",
          description:
            "Kamu adalah orang yang datang tepat waktu, menepati janji, dan memperhatikan detail orang lain. Kekuatan ini luar biasa, tetapi jangan lupa memberi ruang untuk spontanitas dan kesalahan kecil.",
        },
        {
          key: "C+N",
          title: "Perfeksionis Lembut",
          line: "Standar tinggi, hati-hati, dan mudah mengkritik diri.",
          description:
            "Kamu peduli pada kualitas dan peka terhadap konsekuensi. Perfeksionisme bisa membuatmu menghasilkan karya hebat, tetapi juga perlu belajar membedakan 'cukup baik' dan 'sempurna'.",
        },
        {
          key: "E+A",
          title: "Perekat Sosial",
          line: "Hangat, ekspresif, dan piawai merawat relasi.",
          description:
            "Kamu membuat orang merasa diterima. Energi sosialmu besar dan disertai kepekaan pada kebutuhan orang lain. Ingat bahwa merawat diri juga termasuk bentuk menjaga relasi.",
        },
        {
          key: "E+N",
          title: "Jiwa Ekspresif",
          line: "Energi sosial besar dengan perasaan yang dalam.",
          description:
            "Kamu merasakan segala sesuatu dengan kuat dan senang membagikannya. Dinamika emosimu bisa menjadi kekuatan besar untuk terhubung, asalkan kamu punya cara untuk pulang ke ketenangan.",
        },
        {
          key: "A+N",
          title: "Pendengar Lembut",
          line: "Penuh empati dan peka pada dinamika emosi.",
          description:
            "Kamu mudah memahami perasaan orang lain dan sering menjadi tempat bercerita. Kekuatan ini berharga, tetapi perlu batas agar kamu tidak menyerap terlalu banyak beban emosi orang lain.",
        },
      ],
    },
    benefits: [
      "Melihat lima dimensi kepribadianmu secara lebih utuh.",
      "Memahami kekuatan alami dan area yang menantang.",
      "Mendapat cara menggunakan profilmu di kerja, belajar, dan relasi.",
    ],
    audience: "Untuk kamu yang ingin mengenal pola diri tanpa kotak tipe kepribadian yang kaku.",
    disclaimer:
      "Kepribadian bukan takdir dan tidak menggambarkan kemampuan atau nilai dirimu. Hasil tes ini bersifat reflektif, bukan diagnosis psikologis. Manusia bisa berubah seiring pengalaman dan konteks.",
    traitNotes: {
      O: {
        high: "Kamu menikmati ide dan pengalaman baru, mudah penasaran, dan senang melihat berbagai kemungkinan.",
        low: "Kamu lebih nyaman dengan yang sudah dikenal, menghargai kepraktisan, dan tidak mudah teralihkan oleh tren baru.",
      },
      C: {
        high: "Kamu cenderung terencana, disiplin, dan gigih menyelesaikan apa yang sudah dimulai.",
        low: "Kamu lebih fleksibel dan spontan; rencana bisa berubah sesuai situasi tanpa membuatmu terlalu gelisah.",
      },
      E: {
        high: "Interaksi sosial mengisi energimu. Kamu senang berbagi ruang dan mudah memulai percakapan.",
        low: "Kamu mengisi energi melalui waktu sendiri. Percakapan mendalam lebih menarik daripada keramaian.",
      },
      A: {
        high: "Kamu mudah percaya, berusaha memahami orang lain, dan menjaga harmoni dalam relasi.",
        low: "Kamu kritis, berani berbeda pendapat, dan tidak mudah mengalah hanya demi kenyamanan.",
      },
      N: {
        high: "Kamu merasakan emosi dengan kuat dan peka terhadap tekanan. Ini juga membuatmu mudah memahami kerumitan perasaan.",
        low: "Kamu cenderung stabil secara emosional dan pulih relatif cepat setelah tekanan.",
      },
    },
    reportExtras: [
      {
        title: "Peta lima dimensi secara rinci",
        body: "Laporan lengkap menjabarkan setiap dimensi kepribadianmu, termasuk nuansa yang tidak terlihat pada skor ringkas.",
        points: [
          "Makna kombinasi skor tinggi dan rendah pada tiap dimensi.",
          "Kekuatan yang sering tidak disadari pemilik profil ini.",
          "Titik gesek yang mungkin muncul dengan tipe kepribadian lain.",
        ],
      },
      {
        title: "Cara memakai profil ini",
        body: "Panduan praktis menerjemahkan profil kepribadian ke dalam konteks kerja, belajar, relasi, dan pengambilan keputusan.",
        points: [
          "Lingkungan kerja atau belajar yang paling mendukung.",
          "Cara mengelola kelelahan sosial atau kebosanan.",
          "Pertanyaan refleksi untuk menilai kecocokan karier.",
        ],
      },
      {
        title: "Rencana pengembangan diri 30 hari",
        body: "Latihan mingguan untuk merawat kekuatan dan melenturkan area yang ingin kamu kembangkan.",
        points: [
          "Eksperimen kecil sesuai dimensi yang ingin dilatih.",
          "Cara meminta umpan balik yang membangun.",
          "Jurnal refleksi terstruktur setiap minggu.",
        ],
      },
    ],
  },
];

export const TEST_BY_SLUG = new Map(TESTS.map((test) => [test.slug, test]));

export function getTest(slug: string): PsyTest | undefined {
  return TEST_BY_SLUG.get(slug);
}
