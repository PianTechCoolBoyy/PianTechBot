const quizData = [
  {
    "soal": "Kepanjangan dari URL adalah...",
    "jawaban": "Uniform Resource Locator",
    "kategori": "Teknologi"
  },
  {
    "soal": "Bahasa pemrograman yang digunakan untuk membuat tampilan halaman web menjadi interaktif adalah...",
    "jawaban": "JavaScript",
    "kategori": "Teknologi"
  },
  {
    "soal": "Siapa pendiri Microsoft?",
    "jawaban": "Bill Gates",
    "kategori": "Teknologi"
  },
  {
    "soal": "Apa nama sistem operasi sumber terbuka (open-source) yang paling populer?",
    "jawaban": "Linux",
    "kategori": "Teknologi"
  },
  {
    "soal": "Komponen komputer yang berfungsi sebagai 'otak' pemrosesan data adalah...",
    "jawaban": "CPU",
    "kategori": "Teknologi"
  },
  {
    "soal": "Format file gambar yang mendukung transparansi dan paling umum digunakan di web adalah...",
    "jawaban": "PNG",
    "kategori": "Teknologi"
  },
  {
    "soal": "Apa nama protokol standar untuk mentransfer *hypertext* di web?",
    "jawaban": "HTTP",
    "kategori": "Teknologi"
  },
  {
    "soal": "Kepanjangan dari RAM adalah...",
    "jawaban": "Random Access Memory",
    "kategori": "Teknologi"
  },
  {
    "soal": "Perusahaan teknologi yang mengembangkan sistem operasi Android adalah...",
    "jawaban": "Google",
    "kategori": "Teknologi"
  },
  {
    "soal": "Apa yang dimaksud dengan *firewall* dalam keamanan jaringan?",
    "jawaban": "Sistem keamanan jaringan",
    "kategori": "Teknologi"
  },
  {
    "soal": "Teknologi yang memungkinkan transfer daya tanpa kabel (nirkabel) dikenal sebagai...",
    "jawaban": "NFC",
    "kategori": "Teknologi"
  },
  {
    "soal": "Struktur data yang paling sering digunakan untuk menyimpan data dalam basis data relasional adalah...",
    "jawaban": "Tabel",
    "kategori": "Teknologi"
  },
  {
    "soal": "Apa kepanjangan dari IoT?",
    "jawaban": "Internet of Things",
    "kategori": "Teknologi"
  },
  {
    "soal": "Nama lain dari *bug* dalam pemrograman adalah...",
    "jawaban": "Kesalahan",
    "kategori": "Teknologi"
  },
  {
    "soal": "Siapa yang menciptakan bahasa pemrograman Python?",
    "jawaban": "Guido van Rossum",
    "kategori": "Teknologi"
  },
  {
    "soal": "Apa nama mata uang kripto yang paling terkenal?",
    "jawaban": "Bitcoin",
    "kategori": "Teknologi"
  },
  {
    "soal": "Komponen yang mengatur aliran data antara CPU dan komponen lain adalah...",
    "jawaban": "Chipset",
    "kategori": "Teknologi"
  },
  {
    "soal": "Apa nama *browser* web yang dikembangkan oleh Mozilla?",
    "jawaban": "Firefox",
    "kategori": "Teknologi"
  },
  {
    "soal": "Protokol yang digunakan untuk mengirim email adalah...",
    "jawaban": "SMTP",
    "kategori": "Teknologi"
  },
  {
    "soal": "Kepanjangan dari CSS adalah...",
    "jawaban": "Cascading Style Sheets",
    "kategori": "Teknologi"
  },
  {
    "soal": "Apa nama *framework* JavaScript populer untuk membangun *user interface*?",
    "jawaban": "React",
    "kategori": "Teknologi"
  },
  {
    "soal": "Satuan terkecil data dalam komputasi adalah...",
    "jawaban": "Bit",
    "kategori": "Teknologi"
  },
  {
    "soal": "Apa nama perusahaan di balik iPhone?",
    "jawaban": "Apple",
    "kategori": "Teknologi"
  },
  {
    "soal": "Apa yang disebut dengan *phishing*?",
    "jawaban": "Pencurian informasi pribadi",
    "kategori": "Teknologi"
  },
  {
    "soal": "Apa kepanjangan dari IP pada alamat IP?",
    "jawaban": "Internet Protocol",
    "kategori": "Teknologi"
  },
  {
    "soal": "Basis data tanpa skema terstruktur yang fleksibel disebut...",
    "jawaban": "NoSQL",
    "kategori": "Teknologi"
  },
  {
    "soal": "Siapa yang dianggap sebagai penemu World Wide Web (WWW)?",
    "jawaban": "Tim Berners-Lee",
    "kategori": "Teknologi"
  },
  {
    "soal": "Apa nama bahasa standar untuk mendefinisikan struktur dokumen web?",
    "jawaban": "HTML",
    "kategori": "Teknologi"
  },
  {
    "soal": "Proses mengubah kode sumber menjadi kode mesin yang dapat dieksekusi disebut...",
    "jawaban": "Kompilasi",
    "kategori": "Teknologi"
  },
  {
    "soal": "Apa nama jaringan komputer skala luas yang mencakup seluruh dunia?",
    "jawaban": "Internet",
    "kategori": "Teknologi"
  },
  {
    "soal": "Jenis memori yang isinya hilang ketika daya dimatikan adalah...",
    "jawaban": "Volatile Memory",
    "kategori": "Teknologi"
  },
  {
    "soal": "Apa nama alat untuk mengontrol versi kode sumber (source code)?",
    "jawaban": "Git",
    "kategori": "Teknologi"
  },
  {
    "soal": "Kepanjangan dari API adalah...",
    "jawaban": "Application Programming Interface",
    "kategori": "Teknologi"
  },
  {
    "soal": "Apa nama istilah untuk program yang mereplikasi dirinya sendiri dan menyebar ke komputer lain?",
    "jawaban": "Virus Komputer",
    "kategori": "Teknologi"
  },
  {
    "soal": "Perangkat keras yang menghubungkan beberapa jaringan adalah...",
    "jawaban": "Router",
    "kategori": "Teknologi"
  },
  {
    "soal": "Apa nama perusahaan induk dari Facebook, Instagram, dan WhatsApp?",
    "jawaban": "Meta",
    "kategori": "Teknologi"
  },
  {
    "soal": "Teknik pengamanan data dengan mengubahnya menjadi format tidak terbaca disebut...",
    "jawaban": "Enkripsi",
    "kategori": "Teknologi"
  },
  {
    "soal": "Apa nama *library* JavaScript untuk visualisasi data?",
    "jawaban": "D3.js",
    "kategori": "Teknologi"
  },
  {
    "soal": "Jenis *storage* yang lebih cepat dan menggunakan *flash memory* adalah...",
    "jawaban": "SSD",
    "kategori": "Teknologi"
  },
  {
    "soal": "Apa kepanjangan dari ERP?",
    "jawaban": "Enterprise Resource Planning",
    "kategori": "Teknologi"
  },
  {
    "soal": "Sistem yang memberikan nama domain ke alamat IP disebut...",
    "jawaban": "DNS",
    "kategori": "Teknologi"
  },
  {
    "soal": "Apa nama istilah untuk kecerdasan buatan (AI) yang dapat belajar dari data?",
    "jawaban": "Machine Learning",
    "kategori": "Teknologi"
  },
  {
    "soal": "Nama bahasa pemrograman yang dikembangkan oleh Sun Microsystems adalah...",
    "jawaban": "Java",
    "kategori": "Teknologi"
  },
  {
    "soal": "Apa nama protokol yang digunakan untuk komunikasi aman di web?",
    "jawaban": "HTTPS",
    "kategori": "Teknologi"
  },
  {
    "soal": "Layanan komputasi yang menyediakan sumber daya melalui internet adalah...",
    "jawaban": "Cloud Computing",
    "kategori": "Teknologi"
  },
  {
    "soal": "Apa nama *framework* PHP yang populer?",
    "jawaban": "Laravel",
    "kategori": "Teknologi"
  },
  {
    "soal": "Jumlah bit dalam satu byte adalah...",
    "jawaban": "8",
    "kategori": "Teknologi"
  },
  {
    "soal": "Apa nama istilah untuk data yang sangat besar dan kompleks?",
    "jawaban": "Big Data",
    "kategori": "Teknologi"
  },
  {
    "soal": "Komponen yang bertugas menampilkan gambar di monitor adalah...",
    "jawaban": "VGA",
    "kategori": "Teknologi"
  },
  {
    "soal": "Apa kepanjangan dari E-Sport?",
    "jawaban": "Electronic Sport",
    "kategori": "Teknologi"
  },
  {
    "soal": "Kapan Indonesia memproklamasikan kemerdekaannya?",
    "jawaban": "17 Agustus 1945",
    "kategori": "Sejarah"
  },
  {
    "soal": "Siapa presiden pertama Republik Indonesia?",
    "jawaban": "Soekarno",
    "kategori": "Sejarah"
  },
  {
    "soal": "Perang Dunia II berakhir pada tahun...",
    "jawaban": "1945",
    "kategori": "Sejarah"
  },
  {
    "soal": "Ibu kota negara Jepang adalah...",
    "jawaban": "Tokyo",
    "kategori": "Geografi"
  },
  {
    "soal": "Sungai terpanjang di dunia adalah...",
    "jawaban": "Sungai Nil",
    "kategori": "Geografi"
  },
  {
    "soal": "Monumen yang menjadi lambang kota Paris, Prancis, adalah...",
    "jawaban": "Menara Eiffel",
    "kategori": "Geografi"
  },
  {
    "soal": "Siapa penemu lampu pijar?",
    "jawaban": "Thomas Edison",
    "kategori": "Sejarah"
  },
  {
    "soal": "Gunung tertinggi di dunia adalah...",
    "jawaban": "Mount Everest",
    "kategori": "Geografi"
  },
  {
    "soal": "Negara terkecil di dunia berdasarkan luas wilayah adalah...",
    "jawaban": "Vatikan",
    "kategori": "Geografi"
  },
  {
    "soal": "Peristiwa penting yang menandai berakhirnya masa Orde Baru di Indonesia adalah...",
    "jawaban": "Reformasi 1998",
    "kategori": "Sejarah"
  },
  {
    "soal": "Berapa jumlah benua di dunia?",
    "jawaban": "7",
    "kategori": "Geografi"
  },
  {
    "soal": "Siapa tokoh yang memimpin revolusi Kuba tahun 1959?",
    "jawaban": "Fidel Castro",
    "kategori": "Sejarah"
  },
  {
    "soal": "Samudra terluas di dunia adalah...",
    "jawaban": "Samudra Pasifik",
    "kategori": "Geografi"
  },
  {
    "soal": "Siapa yang menulis buku 'Das Kapital'?",
    "jawaban": "Karl Marx",
    "kategori": "Sejarah"
  },
  {
    "soal": "Negara yang dikenal sebagai 'Negeri Matahari Terbit' adalah...",
    "jawaban": "Jepang",
    "kategori": "Geografi"
  },
  {
    "soal": "Peradaban kuno yang membangun piramida adalah...",
    "jawaban": "Mesir Kuno",
    "kategori": "Sejarah"
  },
  {
    "soal": "Negara yang memiliki Tembok Besar adalah...",
    "jawaban": "Tiongkok",
    "kategori": "Geografi"
  },
  {
    "soal": "Siapa penjelajah yang menemukan benua Amerika pada tahun 1492?",
    "jawaban": "Christopher Columbus",
    "kategori": "Sejarah"
  },
  {
    "soal": "Apa nama ibu kota negara Australia?",
    "jawaban": "Canberra",
    "kategori": "Geografi"
  },
  {
    "soal": "Kapan terjadi peristiwa Serangan Pearl Harbor?",
    "jawaban": "7 Desember 1941",
    "kategori": "Sejarah"
  },
  {
    "soal": "Danau terbesar di dunia berdasarkan volume air adalah...",
    "jawaban": "Danau Baikal",
    "kategori": "Geografi"
  },
  {
    "soal": "Siapa yang menciptakan teori relativitas?",
    "jawaban": "Albert Einstein",
    "kategori": "Sejarah"
  },
  {
    "soal": "Negara di Amerika Selatan yang terkenal dengan tarian Tango adalah...",
    "jawaban": "Argentina",
    "kategori": "Geografi"
  },
  {
    "soal": "Kaisar terakhir Rusia adalah...",
    "jawaban": "Nikolai II",
    "kategori": "Sejarah"
  },
  {
    "soal": "Berapa jumlah negara anggota PBB saat ini (jawaban umum terdekat)?",
    "jawaban": "193",
    "kategori": "Geografi"
  },
  {
    "soal": "Siapa pelukis terkenal Mona Lisa?",
    "jawaban": "Leonardo da Vinci",
    "kategori": "Sejarah"
  },
  {
    "soal": "Negara di Asia Tenggara yang tidak pernah dijajah adalah...",
    "jawaban": "Thailand",
    "kategori": "Sejarah"
  },
  {
    "soal": "Apa nama terusan buatan yang menghubungkan Laut Tengah dan Laut Merah?",
    "jawaban": "Terusan Suez",
    "kategori": "Geografi"
  },
  {
    "soal": "Siapa tokoh proklamator kemerdekaan Vietnam?",
    "jawaban": "Ho Chi Minh",
    "kategori": "Sejarah"
  },
  {
    "soal": "Pusat pemerintahan Amerika Serikat berada di kota...",
    "jawaban": "Washington D.C.",
    "kategori": "Geografi"
  },
  {
    "soal": "Kerajaan maritim terbesar di Nusantara pada masa lampau adalah...",
    "jawaban": "Sriwijaya",
    "kategori": "Sejarah"
  },
  {
    "soal": "Apa nama garis lintang 0 derajat?",
    "jawaban": "Ekuator",
    "kategori": "Geografi"
  },
  {
    "soal": "Siapa pemimpin Uni Soviet selama Perang Dunia II?",
    "jawaban": "Joseph Stalin",
    "kategori": "Sejarah"
  },
  {
    "soal": "Negara yang berbatasan langsung dengan Amerika Serikat di utara adalah...",
    "jawaban": "Kanada",
    "kategori": "Geografi"
  },
  {
    "soal": "Perang yang terjadi antara Inggris dan Prancis pada abad ke-14 dan ke-15 dikenal sebagai...",
    "jawaban": "Perang Seratus Tahun",
    "kategori": "Sejarah"
  },
  {
    "soal": "Titik terdalam di lautan dikenal sebagai Palung...",
    "jawaban": "Palung Mariana",
    "kategori": "Geografi"
  },
  {
    "soal": "Siapa tokoh yang dikenal sebagai Bapak Teori Evolusi?",
    "jawaban": "Charles Darwin",
    "kategori": "Sejarah"
  },
  {
    "soal": "Negara di Eropa yang terkenal dengan keju, jam, dan bank adalah...",
    "jawaban": "Swiss",
    "kategori": "Geografi"
  },
  {
    "soal": "Peristiwa jatuhnya Tembok Berlin terjadi pada tahun...",
    "jawaban": "1989",
    "kategori": "Sejarah"
  },
  {
    "soal": "Negara yang memiliki Gurun Sahara adalah...",
    "jawaban": "Aljazair (atau Mesir, Libya, dll.)",
    "kategori": "Geografi"
  },
  {
    "soal": "Siapa yang menandatangani Deklarasi Kemerdekaan Amerika Serikat?",
    "jawaban": "Thomas Jefferson",
    "kategori": "Sejarah"
  },
  {
    "soal": "Pegunungan terpanjang di Amerika Selatan adalah...",
    "jawaban": "Pegunungan Andes",
    "kategori": "Geografi"
  },
  {
    "soal": "Siapa yang menulis lagu kebangsaan Indonesia Raya?",
    "jawaban": "Wage Rudolf Supratman",
    "kategori": "Sejarah"
  },
  {
    "soal": "Kota yang dikenal sebagai 'Kota Abadi' di Italia adalah...",
    "jawaban": "Roma",
    "kategori": "Geografi"
  },
  {
    "soal": "Apa nama perjanjian yang mengakhiri Perang Dunia I?",
    "jawaban": "Perjanjian Versailles",
    "kategori": "Sejarah"
  },
  {
    "soal": "Negara yang memiliki ibukota di New Delhi adalah...",
    "jawaban": "India",
    "kategori": "Geografi"
  },
  {
    "soal": "Siapa yang melakukan perjalanan mengelilingi dunia pertama kali?",
    "jawaban": "Ferdinand Magellan",
    "kategori": "Sejarah"
  },
  {
    "soal": "Apa nama ibu kota provinsi Jawa Barat?",
    "jawaban": "Bandung",
    "kategori": "Geografi"
  },
  {
    "soal": "Tahun terjadinya pengeboman Hiroshima dan Nagasaki adalah...",
    "jawaban": "1945",
    "kategori": "Sejarah"
  },
  {
    "soal": "Terusan buatan yang menghubungkan Samudra Atlantik dan Pasifik adalah...",
    "jawaban": "Terusan Panama",
    "kategori": "Geografi"
  },
  {
    "soal": "Berapa jumlah hari dalam satu tahun kabisat?",
    "jawaban": "366",
    "kategori": "Umum"
  },
  {
    "soal": "Apa nama satuan dasar energi dalam sistem SI?",
    "jawaban": "Joule",
    "kategori": "Umum"
  },
  {
    "soal": "Bahan kimia dengan rumus $\\text{H}_2\\text{O}$ adalah...",
    "jawaban": "Air",
    "kategori": "Umum"
  },
  {
    "soal": "Siapa penulis novel 'Laskar Pelangi'?",
    "jawaban": "Andrea Hirata",
    "kategori": "Umum"
  },
  {
    "soal": "Warna pelangi tersusun atas berapa warna?",
    "jawaban": "7",
    "kategori": "Umum"
  },
  {
    "soal": "Apa nama benda langit yang memiliki cincin yang paling jelas terlihat?",
    "jawaban": "Saturnus",
    "kategori": "Umum"
  },
  {
    "soal": "Organ tubuh yang berfungsi memompa darah adalah...",
    "jawaban": "Jantung",
    "kategori": "Umum"
  },
  {
    "soal": "Apa nama senyawa garam dapur?",
    "jawaban": "Natrium Klorida",
    "kategori": "Umum"
  },
  {
    "soal": "Tahun berapakah Indonesia menjadi tuan rumah Asian Games terakhir?",
    "jawaban": "2018",
    "kategori": "Umum"
  },
  {
    "soal": "Apa nama proses perubahan wujud benda dari cair menjadi gas?",
    "jawaban": "Penguapan",
    "kategori": "Umum"
  },
  {
    "soal": "Siapa tokoh yang dijuluki 'Bapak Kedokteran'?",
    "jawaban": "Hippocrates",
    "kategori": "Umum"
  },
  {
    "soal": "Bunga nasional Indonesia adalah...",
    "jawaban": "Melati",
    "kategori": "Umum"
  },
  {
    "soal": "Berapa sisi yang dimiliki oleh sebuah segitiga?",
    "jawaban": "3",
    "kategori": "Umum"
  },
  {
    "soal": "Planet terdekat dengan Matahari adalah...",
    "jawaban": "Merkurius",
    "kategori": "Umum"
  },
  {
    "soal": "Apa nama ilmu yang mempelajari tentang hewan?",
    "jawaban": "Zoologi",
    "kategori": "Umum"
  },
  {
    "soal": "Gaya tarik-menarik antara benda yang bermassa disebut...",
    "jawaban": "Gravitasi",
    "kategori": "Umum"
  },
  {
    "soal": "Siapa nama penemu telepon?",
    "jawaban": "Alexander Graham Bell",
    "kategori": "Umum"
  },
  {
    "soal": "Warna yang dihasilkan dari campuran biru dan kuning adalah...",
    "jawaban": "Hijau",
    "kategori": "Umum"
  },
  {
    "soal": "Apa nama penyakit yang disebabkan oleh virus HIV?",
    "jawaban": "AIDS",
    "kategori": "Umum"
  },
  {
    "soal": "Alat yang digunakan untuk mengukur tekanan udara adalah...",
    "jawaban": "Barometer",
    "kategori": "Umum"
  },
  {
    "soal": "Apa nama olahraga yang dimainkan dengan tongkat dan bola kecil di lapangan rumput?",
    "jawaban": "Golf",
    "kategori": "Umum"
  },
  {
    "soal": "Siapa nama penyanyi legendaris 'Bohemian Rhapsody'?",
    "jawaban": "Freddie Mercury",
    "kategori": "Umum"
  },
  {
    "soal": "Proses pembuatan makanan pada tumbuhan disebut...",
    "jawaban": "Fotosintesis",
    "kategori": "Umum"
  },
  {
    "soal": "Apa nama satuan pengukuran resistensi listrik?",
    "jawaban": "Ohm",
    "kategori": "Umum"
  },
  {
    "soal": "Senjata tradisional khas suku Dayak di Kalimantan adalah...",
    "jawaban": "Mandau",
    "kategori": "Umum"
  },
  {
    "soal": "Berapa jumlah not dasar dalam musik (do-re-mi...)?",
    "jawaban": "7",
    "kategori": "Umum"
  },
  {
    "soal": "Hewan yang mengalami metamorfosis sempurna adalah...",
    "jawaban": "Kupu-kupu",
    "kategori": "Umum"
  },
  {
    "soal": "Apa nama tarian tradisional yang berasal dari Bali?",
    "jawaban": "Tari Pendet",
    "kategori": "Umum"
  },
  {
    "soal": "Unsur kimia dengan simbol Fe adalah...",
    "jawaban": "Besi",
    "kategori": "Umum"
  },
  {
    "soal": "Apa nama istilah untuk suhu 0 derajat Celsius?",
    "jawaban": "Titik beku air",
    "kategori": "Umum"
  },
  {
    "soal": "Siapa nama tokoh pewayangan yang terkenal dengan sifat bijaksananya?",
    "jawaban": "Arjuna",
    "kategori": "Umum"
  },
  {
    "soal": "Berapa jumlah pemain dalam satu tim sepak bola di lapangan?",
    "jawaban": "11",
    "kategori": "Umum"
  },
  {
    "soal": "Apa nama zat hijau pada tumbuhan yang berperan dalam fotosintesis?",
    "jawaban": "Klorofil",
    "kategori": "Umum"
  },
  {
    "soal": "Cabang ilmu yang mempelajari bumi dan isinya adalah...",
    "jawaban": "Geologi",
    "kategori": "Umum"
  },
  {
    "soal": "Apa nama negara di Afrika yang terkenal dengan piramida Giza?",
    "jawaban": "Mesir",
    "kategori": "Umum"
  },
  {
    "soal": "Jenis batuan yang terbentuk dari pendinginan magma adalah...",
    "jawaban": "Batuan Beku",
    "kategori": "Umum"
  },
  {
    "soal": "Siapa nama pahlawan yang dikenal sebagai 'Bapak Pendidikan Nasional'?",
    "jawaban": "Ki Hajar Dewantara",
    "kategori": "Umum"
  },
  {
    "soal": "Apa nama alat musik tiup tradisional Jawa Barat?",
    "jawaban": "Suling",
    "kategori": "Umum"
  },
  {
    "soal": "Berapa jumlah tulang pada tubuh manusia dewasa (jawaban umum terdekat)?",
    "jawaban": "206",
    "kategori": "Umum"
  },
  {
    "soal": "Apa nama planet yang dijuluki 'Bintang Fajar' atau 'Bintang Senja'?",
    "jawaban": "Venus",
    "kategori": "Umum"
  },
  {
    "soal": "Apa nama istilah untuk gerakan Bumi mengelilingi Matahari?",
    "jawaban": "Revolusi",
    "kategori": "Umum"
  },
  {
    "soal": "Siapa yang menciptakan karakter Sherlock Holmes?",
    "jawaban": "Sir Arthur Conan Doyle",
    "kategori": "Umum"
  },
  {
    "soal": "Apa nama organisasi yang mengatur persepakbolaan dunia?",
    "jawaban": "FIFA",
    "kategori": "Umum"
  },
  {
    "soal": "Zat yang berfungsi membawa oksigen dalam darah adalah...",
    "jawaban": "Hemoglobin",
    "kategori": "Umum"
  },
  {
    "soal": "Apa nama pulau terbesar di dunia?",
    "jawaban": "Greenland",
    "kategori": "Umum"
  },
  {
    "soal": "Simbol dari unsur Emas adalah...",
    "jawaban": "Au",
    "kategori": "Umum"
  },
  {
    "soal": "Apa nama alat optik yang digunakan untuk melihat benda jauh?",
    "jawaban": "Teleskop",
    "kategori": "Umum"
  },
  {
    "soal": "Cabang seni yang menggunakan tubuh sebagai media ekspresi adalah...",
    "jawaban": "Seni Tari",
    "kategori": "Umum"
  },
  {
    "soal": "Apa nama lapisan terluar dari atmosfer Bumi?",
    "jawaban": "Eksosfer",
    "kategori": "Umum"
  },
  {
    "soal": "Siapa penemu mesin uap?",
    "jawaban": "James Watt",
    "kategori": "Umum"
  },
  {
    "soal": "Apa nama proses pelepasan elektron dari atom?",
    "jawaban": "Oksidasi",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa satuan dari frekuensi?",
    "jawaban": "Hertz",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Hukum fisika yang menyatakan bahwa energi tidak dapat diciptakan atau dimusnahkan adalah...",
    "jawaban": "Hukum Kekekalan Energi",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Bagian dari sel tumbuhan yang berfungsi melakukan fotosintesis adalah...",
    "jawaban": "Kloroplas",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama penyakit yang disebabkan oleh bakteri *Mycobacterium tuberculosis*?",
    "jawaban": "TBC",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama gas yang paling banyak terdapat di atmosfer Bumi?",
    "jawaban": "Nitrogen",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Proses pembentukan urin terjadi di organ...",
    "jawaban": "Ginjal",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama istilah untuk hewan berdarah dingin?",
    "jawaban": "Poikiloterm",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Siapa yang merumuskan tiga hukum gerak?",
    "jawaban": "Isaac Newton",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Satuan turunan dari gaya adalah...",
    "jawaban": "Newton",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama planet terluar dari Tata Surya (berdasarkan definisi planet saat ini)?",
    "jawaban": "Neptunus",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Cabang biologi yang mempelajari pewarisan sifat adalah...",
    "jawaban": "Genetika",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama zat yang mempercepat reaksi kimia tanpa ikut bereaksi?",
    "jawaban": "Katalis",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Hewan yang hanya memakan tumbuhan disebut...",
    "jawaban": "Herbivora",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama unsur kimia dengan nomor atom 6?",
    "jawaban": "Karbon",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama gelombang yang tidak memerlukan medium perambatan?",
    "jawaban": "Gelombang Elektromagnetik",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Bagian dari sistem saraf yang mengontrol gerakan otot adalah...",
    "jawaban": "Sistem Saraf Somatik",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama gas yang dihasilkan dari proses fotosintesis?",
    "jawaban": "Oksigen",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Tipe ikatan kimia yang melibatkan serah terima elektron adalah...",
    "jawaban": "Ikatan Ion",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama proses pengubahan gula menjadi alkohol dan $\\text{CO}_2$ oleh ragi?",
    "jawaban": "Fermentasi",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Alat yang digunakan untuk mengukur suhu adalah...",
    "jawaban": "Termometer",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama istilah untuk hewan yang hidup di dua alam (air dan darat)?",
    "jawaban": "Amfibi",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Planet di Tata Surya yang paling besar adalah...",
    "jawaban": "Jupiter",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama sel yang berfungsi membawa oksigen ke seluruh tubuh?",
    "jawaban": "Sel Darah Merah",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Gaya yang timbul akibat gesekan antara dua permukaan benda disebut...",
    "jawaban": "Gaya Gesek",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama proses peleburan inti atom menjadi inti yang lebih besar?",
    "jawaban": "Fusi Nuklir",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Cabang ilmu yang mempelajari struktur dan fungsi sel adalah...",
    "jawaban": "Sitologi",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama gas mulia yang paling ringan?",
    "jawaban": "Helium",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Alat yang digunakan untuk mengukur kuat arus listrik adalah...",
    "jawaban": "Amperemeter",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama istilah untuk kemampuan hewan menyesuaikan diri dengan lingkungannya?",
    "jawaban": "Adaptasi",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Tipe gelombang yang arah getarnya tegak lurus dengan arah rambatnya adalah...",
    "jawaban": "Gelombang Transversal",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama jaringan pada tumbuhan yang berfungsi mengangkut air dan mineral?",
    "jawaban": "Xilem",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Teori yang menjelaskan pergerakan lempeng-lempeng Bumi adalah...",
    "jawaban": "Tektonik Lempeng",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama hormon yang berfungsi mengatur kadar gula darah?",
    "jawaban": "Insulin",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa satuan dari daya dalam sistem SI?",
    "jawaban": "Watt",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Jenis magnet yang dihasilkan oleh aliran listrik adalah...",
    "jawaban": "Elektromagnet",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama organ tubuh yang berfungsi menyaring racun dari darah?",
    "jawaban": "Hati",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Proses perubahan wujud benda dari padat menjadi gas tanpa mencair adalah...",
    "jawaban": "Menyublim",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama bagian terkecil dari unsur yang masih memiliki sifat unsur tersebut?",
    "jawaban": "Atom",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Garis khayal yang membelah Bumi menjadi utara dan selatan adalah...",
    "jawaban": "Garis Khatulistiwa",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama istilah untuk ekosistem yang didominasi oleh perairan?",
    "jawaban": "Akuatik",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Siapa penemu penisilin?",
    "jawaban": "Alexander Fleming",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama istilah untuk hilangnya keanekaragaman hayati secara besar-besaran?",
    "jawaban": "Kepunahan Massal",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama sel yang berfungsi dalam sistem kekebalan tubuh?",
    "jawaban": "Sel Darah Putih",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama penyakit yang disebabkan oleh kekurangan vitamin C?",
    "jawaban": "Sariawan",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Gaya yang diperlukan untuk memutar suatu benda pada porosnya disebut...",
    "jawaban": "Torsi",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama istilah untuk daerah tempat tinggal khas suatu spesies?",
    "jawaban": "Habitat",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama unsur kimia dengan simbol $\\text{Na}$?",
    "jawaban": "Natrium",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Hukum yang menjelaskan hubungan antara tekanan, volume, dan suhu gas adalah...",
    "jawaban": "Hukum Boyle-Gay Lussac",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama proses pemecahan molekul air oleh cahaya dalam fotosintesis?",
    "jawaban": "Fotolisis",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Siapa Bapak Biologi?",
    "jawaban": "Aristoteles",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama lapisan atmosfer tempat terjadinya cuaca?",
    "jawaban": "Troposfer",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Tipe persendian yang memungkinkan gerakan ke segala arah adalah...",
    "jawaban": "Sendi Peluru",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama zat yang digunakan tumbuhan untuk menyerap cahaya Matahari?",
    "jawaban": "Klorofil",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama fenomena alam berupa badai puting beliung di laut?",
    "jawaban": "Tornado Air",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama organ yang menghasilkan empedu?",
    "jawaban": "Hati",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Hukum yang menyatakan bahwa gaya berbanding lurus dengan massa dan percepatan adalah...",
    "jawaban": "Hukum II Newton",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama istilah untuk hewan yang makan bangkai?",
    "jawaban": "Scavenger",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama planet yang dijuluki 'Planet Merah'?",
    "jawaban": "Mars",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama penyakit yang disebabkan oleh Plasmodium?",
    "jawaban": "Malaria",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Alat untuk mengukur energi listrik yang terpakai adalah...",
    "jawaban": "KWh meter",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama cairan yang mengisi ruang antara sel-sel tubuh?",
    "jawaban": "Cairan Interstisial",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama unsur kimia dengan simbol $\\text{K}$?",
    "jawaban": "Kalium",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Hukum yang menyatakan bahwa tekanan fluida di tempat tertutup akan diteruskan ke segala arah sama besar adalah...",
    "jawaban": "Hukum Pascal",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama hormon pada tumbuhan yang merangsang pemanjangan sel?",
    "jawaban": "Auksin",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama istilah untuk hilangnya fungsi pendengaran sebagian atau total?",
    "jawaban": "Tuli",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Tipe cermin yang mengumpulkan cahaya adalah...",
    "jawaban": "Cermin Cekung",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama bagian sel yang berfungsi sebagai pusat pengendali?",
    "jawaban": "Inti Sel (Nukleus)",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama istilah untuk hewan pengerat terbesar di dunia?",
    "jawaban": "Capybara",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama unsur kimia dengan simbol $\\text{Ag}$?",
    "jawaban": "Perak",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama gaya yang menahan benda jatuh di air?",
    "jawaban": "Gaya Apung",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama proses pembentukan sel kelamin jantan?",
    "jawaban": "Spermatogenesis",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Berapa jumlah proton dalam atom Hidrogen?",
    "jawaban": "1",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama ilmu yang mempelajari tentang jamur?",
    "jawaban": "Mikologi",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama fenomena alam berupa cahaya terang di langit malam di daerah kutub?",
    "jawaban": "Aurora",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Organ yang bertugas membersihkan darah dari sisa metabolisme adalah...",
    "jawaban": "Ginjal",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama penyakit yang disebabkan oleh *Salmonella typhi*?",
    "jawaban": "Tifus",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama istilah untuk kecepatan yang memiliki arah?",
    "jawaban": "Kecepatan Vektor",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama senyawa yang menjadi bahan bakar utama sel?",
    "jawaban": "Glukosa",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Unsur kimia dengan simbol $\\text{He}$ adalah...",
    "jawaban": "Helium",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama hukum yang menjelaskan tegangan, arus, dan resistansi listrik?",
    "jawaban": "Hukum Ohm",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama istilah untuk seluruh gen yang dimiliki suatu organisme?",
    "jawaban": "Genom",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Tipe pembuluh darah yang membawa darah kaya oksigen dari jantung ke seluruh tubuh adalah...",
    "jawaban": "Arteri",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama zat yang dihasilkan oleh kelenjar endokrin?",
    "jawaban": "Hormon",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama istilah untuk proses penuaan sel atau jaringan?",
    "jawaban": "Senescence",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama satuan intensitas cahaya?",
    "jawaban": "Candela",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Jenis lensa yang bersifat menyebarkan cahaya adalah...",
    "jawaban": "Lensa Cekung",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama jaringan pada tumbuhan yang berfungsi mengangkut hasil fotosintesis?",
    "jawaban": "Floem",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama istilah untuk perubahan genetik yang terjadi secara acak?",
    "jawaban": "Mutasi",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Siapa penemu hukum gravitasi universal?",
    "jawaban": "Isaac Newton",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama protein yang berfungsi sebagai katalis biologis?",
    "jawaban": "Enzim",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Berapa jumlah periode dalam tabel periodik unsur?",
    "jawaban": "7",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama sistem yang mengatur keseimbangan tubuh?",
    "jawaban": "Sistem Vestibular",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama istilah untuk hewan yang hanya aktif di malam hari?",
    "jawaban": "Nokturnal",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama batuan yang terbentuk dari perubahan suhu dan tekanan?",
    "jawaban": "Batuan Metamorf",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama istilah untuk pembuangan sisa metabolisme pada tumbuhan?",
    "jawaban": "Ekskresi",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama proses pemisahan campuran berdasarkan perbedaan titik didih?",
    "jawaban": "Distilasi",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama istilah untuk sel yang tidak memiliki inti sejati?",
    "jawaban": "Prokariotik",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama zat yang digunakan sebagai bahan dasar pembuatan kaca?",
    "jawaban": "Silika",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama cabang ilmu yang mempelajari populasi manusia?",
    "jawaban": "Demografi",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Organ yang bertanggung jawab atas indra penciuman adalah...",
    "jawaban": "Hidung",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama istilah untuk kecepatan lepas dari gravitasi planet?",
    "jawaban": "Kecepatan Lepas",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama molekul pembawa informasi genetik?",
    "jawaban": "DNA",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Unsur kimia dengan simbol $\\text{Cl}$ adalah...",
    "jawaban": "Klorin",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama alat yang mengubah energi kimia menjadi energi listrik?",
    "jawaban": "Baterai",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama istilah untuk hubungan saling menguntungkan antara dua organisme?",
    "jawaban": "Simbiosis Mutualisme",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama bagian Matahari yang terlihat saat gerhana total?",
    "jawaban": "Korona",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Tipe pembuluh darah yang membawa darah kembali ke jantung adalah...",
    "jawaban": "Vena",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama istilah untuk suhu di mana zat cair mendidih?",
    "jawaban": "Titik Didih",
    "kategori": "Ilmu Alam"
  },
  {
    "soal": "Apa nama zat yang dapat menyebabkan kanker?",
    "jawaban": "Karsinogen",
    "kategori": "Ilmu Alam"
  }
];

module.exports = quizData;
