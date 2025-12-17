# AcehCMS Theme Development - Tema Bencana

Repository pengembangan tema untuk AcehCMS, sistem manajemen konten yang digunakan oleh Pemerintah Provinsi Aceh. Tema utama dalam repository ini adalah **_bencana** (tema tanggap darurat/bencana).

- 🌐 **Live Production:** [https://bencana.acehprov.go.id/](https://bencana.acehprov.go.id/)
- 🎨 **Live Demo:** [https://tema-posko-tanggap-bencana-aceh-2025.acehcms.id](https://tema-posko-tanggap-bencana-aceh-2025.acehcms.id)
- 📦 **GitHub Repository:** [https://github.com/saipulbahri-it/acehcms-theme-dev](https://github.com/saipulbahri-it/acehcms-theme-dev)

[🇬🇧 English Version](README_EN.md)

## 📋 Daftar Isi

- [Tentang Proyek](#tentang-proyek)
- [Struktur File](#struktur-file)
- [Cara Memulai](#cara-memulai)
- [Mock Server Development](#mock-server-development)
- [Panduan Pengembangan](#panduan-pengembangan)
- [Fitur Utama](#fitur-utama)
- [Dokumentasi](#dokumentasi)

## 🎯 Tentang Proyek

Tema **_bencana** dirancang khusus untuk website informasi bencana Pemerintah Aceh dengan fitur-fitur:

- 📰 Widget berita terkini dengan thumbnail
- 🌤️ Integrasi cuaca AccuWeather
- 📊 Dashboard bencana dari Pintu Aceh
- 📋 Integrasi Google Sheets untuk formulir
- 💰 Widget harga pangan (GPR Kominfo)
- 🗺️ Integrasi peta Leaflet
- 🎬 Dukungan video YouTube di slider
- 📱 Desain responsif mobile-first

**Website Production:**
- **Production URL:** [https://bencana.acehprov.go.id/](https://bencana.acehprov.go.id/)
- **Demo URL:** [https://tema-posko-tanggap-bencana-aceh-2025.acehcms.id](https://tema-posko-tanggap-bencana-aceh-2025.acehcms.id)
- **Status:** ✅ Live & Active
- **Dikelola oleh:** Dinas Komunikasi dan Informatika Provinsi Aceh

## 📁 Struktur File

```
acehcms-theme-dev/
├── custom.css           ✅ File CSS kustom site-wide (bisa diedit)
├── custom.js            ✅ File JS kustom site-wide (bisa diedit)
├── acehcms.css          ❌ Core system (JANGAN EDIT)
├── acehcms.js           ❌ Core system (JANGAN EDIT)
├── widgets.js           ❌ Core system (JANGAN EDIT)
└── themes/
    └── _bencana/        ✅ Folder tema (semua file bisa diedit)
        ├── config.json       # Konfigurasi tema & widget
        ├── script.js         # JavaScript khusus tema
        ├── index.html        # Template halaman utama
        ├── single.html       # Template artikel tunggal
        ├── list.html         # Template daftar/arsip
        ├── download.html     # Template halaman unduhan
        ├── header.html       # Template header
        ├── footer.html       # Template footer
        └── assets/
            ├── css/          # Stylesheet tema
            ├── js/           # JavaScript tema
            ├── images/       # Gambar tema
            └── vendor/       # Library pihak ketiga
```

## 🚀 Cara Memulai

### Prasyarat

- Server web (Apache/Nginx)
- PHP 7.x atau lebih baru
- AcehCMS sudah terinstal

### Instalasi

1. **Clone repository**
   ```bash
   git clone https://github.com/your-org/acehcms-theme-dev.git
   cd acehcms-theme-dev
   ```

2. **Deploy ke AcehCMS**
   - Copy folder `themes/_bencana` ke direktori `themes/` instalasi AcehCMS Anda
   - Copy `custom.css` dan `custom.js` ke root directory AcehCMS

3. **Aktifkan tema**
   - Login ke Admin Panel AcehCMS
   - Buka menu **Pengaturan > Tema**
   - Pilih tema **Bencana**
   - Klik **Aktifkan**

## 🖥️ Mock Server Development

Untuk development lokal tanpa koneksi ke server AcehCMS production, gunakan mock server yang sudah disediakan.

### Setup Mock Server

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Jalankan mock server**
   ```bash
   # Mode production
   npm start

   # Mode development (auto-reload)
   npm run dev
   ```

3. **Buka di browser**
   ```
   http://localhost:3000
   ```

### Fitur Mock Server

- ✅ Mock semua endpoint JSON API (`/json/*`)
- ✅ Serve static files (CSS, JS, images)
- ✅ Auto routing ke template HTML
- ✅ CORS enabled untuk development
- ✅ Hot reload dengan nodemon
- ✅ Logging semua request
- ✅ Thumbnail placeholder otomatis

### API Endpoints Tersedia

```
GET /json/setting.json              # Konfigurasi CMS
GET /json/berita.json               # List berita
GET /json/berita/:slug.json         # Detail berita
GET /json/berita/kategori.json      # Kategori berita
GET /json/halaman.json              # List halaman
GET /json/agenda.json               # List agenda
GET /json/pejabat.json              # List pejabat
GET /json/menu/header.json          # Menu header
GET /json/slider.json               # Slider homepage
GET /json/banner.json               # Banner
GET /json/popup.json                # Popup
GET /json/download.json             # File downloads
```

Untuk dokumentasi lengkap mock server, lihat [SERVER_README.md](SERVER_README.md)

## 💻 Panduan Pengembangan

### File yang Bisa Diedit

**✅ File Site-wide (berlaku untuk semua tema):**
- `custom.css` - Styling global
- `custom.js` - JavaScript global (API eksternal, analytics, dll)

**✅ File Tema (hanya untuk tema _bencana):**
- Semua file dalam folder `themes/_bencana/`

**❌ File yang TIDAK BOLEH diedit:**
- `acehcms.js` - Core framework
- `acehcms.css` - Core styles
- `widgets.js` - Core widgets

### Workflow Development

#### 1. Memodifikasi Layout Halaman

Edit file HTML di `themes/_bencana/`:

```html
<cms:pre:render>CMS_Include('header.html')</cms:pre:render>
<main role="main">
    <!-- Konten halaman Anda -->
    <cms:widgets name="widget_sidebar"></cms:widgets>
</main>
<cms:pre:render>CMS_Include('footer.html')</cms:pre:render>
```

#### 2. Menambah Styling

Tambahkan CSS di `themes/_bencana/assets/css/style.css`:

```css
.my-custom-class {
    color: #333;
    padding: 20px;
}
```

Atau buat file CSS baru dan include di `header.html`:

```html
<link rel="stylesheet" href="/themes/_bencana/assets/css/my-styles.css">
```

#### 3. Menambah Fungsi JavaScript

**Untuk fitur khusus tema**, edit `themes/_bencana/script.js`:

```javascript
function myThemeFunction() {
    // Kode khusus tema
}

CMS.Loaded(function() {
    // Inisialisasi setelah CMS ready
    myThemeFunction();
});
```

**Untuk fitur global (semua tema)**, edit `custom.js`:

```javascript
CMS.Loaded(function() {
    // Integrasi API eksternal
    const script = document.createElement('script');
    script.src = '//api-eksternal.com/widget.js';
    document.head.append(script);
});
```

#### 4. Konfigurasi Widget

Edit `themes/_bencana/config.json`:

```json
{
    "widget_layouts_default": {
        "widget_sidebar": [
            {
                "widget_name": "berita_terkini",
                "widget_label": "Berita Terkini",
                "widget_option": [
                    {
                        "name": "judul",
                        "label": "Judul",
                        "type": "string",
                        "value": "Judul Custom"
                    },
                    {
                        "name": "limit",
                        "label": "Jumlah Tampil",
                        "type": "numeric",
                        "value": "5"
                    }
                ]
            }
        ]
    }
}
```

### API & Helper Functions

#### CMS Functions

```javascript
// Ambil konfigurasi
var siteName = CMS_Setting('judul');
var siteIcon = CMS_Setting('icon');

// Ambil konfigurasi tema
var themeConfig = CMS_Setting('theme_config');
var welcomeText = themeConfig['welcome_text'];

// Ambil meta data
var pageTitle = CMS_Meta('title');
var pageDesc = CMS_Meta('description');
```

#### Utility Functions (dari script.js)

```javascript
// Navigasi
var segment1 = segments(1);  // Ambil segment URL pertama
var allSegments = segments(); // Ambil semua segments
var baseUrl = baseUrl();      // Ambil base URL

// Generate UI
var breadcrumb = generate_breadcrumb();
var menuHtml = menus();
var bannerHtml = generate_banner();
var sliderHtml = generate_slider();

// Konversi & Format
var slug = convertToSlug('Judul Artikel');
var title = judulHalaman('Prefix');
```

#### Fetching Data

```javascript
CMS.Loaded(function() {
    // Fetch berita
    fetch('/json/berita.json?mode=dataonly&limit=5')
        .then(res => res.json())
        .then(data => {
            console.log(data);
        });

    // Fetch kategori
    fetch('/json/berita/kategori.json?mode=dataonly')
        .then(res => res.json())
        .then(categories => {
            console.log(categories);
        });
});
```

## 🎨 Fitur Utama

### 1. Widget System

Widget yang tersedia:

- **berita_terkini** - Menampilkan daftar berita dengan thumbnail
- **custom_html** - Menyisipkan HTML kustom
- **custom_menu** - Menampilkan menu navigasi
- **daftar_kategori** - Menampilkan daftar kategori berita
- **agenda_terkini** - Menampilkan agenda/jadwal
- **daftar_pejabat** - Menampilkan daftar pejabat
- **gpr_kominfo** - Widget harga pangan

### 2. Template Directives

```html
<!-- Server-side rendering -->
<cms:pre:render>
    CMS_Setting('judul')
</cms:pre:render>

<!-- Client-side rendering -->
<cms:render>
    return generate_breadcrumb();
</cms:render>

<!-- Widget area -->
<cms:widgets name="widget_sidebar"></cms:widgets>
```

### 3. Progressive Image Loading

Untuk performa optimal, gunakan pola progressive loading:

```html
<a href="/thumbnail/640x480/image.jpg" class="progressive replace">
    <img class="preview" src="/thumbnail/20x15/image.jpg" loading="lazy"/>
</a>
```

### 4. Integrasi Eksternal

#### AccuWeather
Cuaca otomatis berdasarkan geolocation atau koordinat manual:

```javascript
// Di theme config
{
    "koordinat": "5.5483,95.3238",  // Banda Aceh
    "kota_id": "205110",
    "kota_kab": "Banda Aceh"
}
```

#### Pintu Aceh Dashboard
Dashboard bencana terintegrasi (di `custom.js`):

```javascript
$.getJSON("https://pintu.acehprov.go.id/api/v1/public/dashboards?topic=bencana-alam",
    function(res) {
        // Render dashboard
    }
);
```

#### GPR Kominfo
Widget harga pangan (di `custom.js`):

```javascript
const script = document.createElement('script');
script.src = '//gpr.acehprov.go.id/hargapangan-widget.js';
document.head.append(script);
```

## 📖 Dokumentasi

### Dokumentasi Lengkap

Lihat [CLAUDE.md](CLAUDE.md) untuk dokumentasi teknis lengkap termasuk:

- Arsitektur sistem
- API reference
- Lifecycle rendering
- Pattern & best practices
- Debugging tips

### Vendor Libraries

Tema menggunakan library berikut (sudah termasuk di `themes/_bencana/assets/vendor/`):

- **jQuery 3.3.1** - DOM manipulation
- **DataTables** - Tabel interaktif
- **Slick Carousel** - Image slider
- **Leaflet** - Maps
- **Fancybox** - Lightbox
- **Custombox** - Modal/popup
- **YouTube IFrame API** - Video embed

### RF Framework

Tema menggunakan **RF (Responsive Framework)** untuk komponen UI:

```html
<!-- Carousel -->
<div class="js-carousel rf-slick rf-slick--gutters-1"
     data-autoplay="true"
     data-slides-show="3">
    <!-- Slides -->
</div>

<!-- Modal -->
<div class="js-modal-window rf-modal-window"
     data-modal-type="aftersometime">
    <!-- Content -->
</div>
```

## 🐛 Debugging

### Tips Debugging

1. **Console errors** - Periksa browser console untuk error dari `<cms:render>` blocks
2. **Session Storage** - Verifikasi `sessionStorage.CMS_Setting` berisi konfigurasi yang benar
3. **Network** - Cek network tab untuk failed `/json/` endpoint calls
4. **Widget issues** - Pastikan widget function mengembalikan HTML string yang valid
5. **DataTables errors** - Biasanya karena malformed JSON response

### Common Issues

**Problem:** Widget tidak muncul
- Cek apakah widget sudah terdaftar di `config.json`
- Verifikasi widget name sesuai dengan function di `widgets.js`
- Pastikan widget area ada di template HTML

**Problem:** JavaScript error "CMS_Setting is not defined"
- Pastikan kode dibungkus dalam `CMS.Loaded()` callback
- Framework CMS harus selesai load terlebih dahulu

**Problem:** Styling tidak apply
- Cek urutan loading CSS (core → theme → custom)
- Gunakan selector yang lebih spesifik untuk override
- Clear browser cache

## 🤝 Kontribusi

1. Fork repository ini
2. Buat branch fitur (`git checkout -b feature/AmazingFeature`)
3. Commit perubahan (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buat Pull Request

## 📝 Lisensi

Proyek ini adalah milik Pemerintah Provinsi Aceh.

## 👥 Tim

Dikembangkan oleh Tim IT Dinas Komunikasi dan Informatika Provinsi Aceh.

**Developer:**
- Saipul Bahri - saipulbahri.it@gmail.com

## 📞 Kontak

- **Website Utama:** [https://acehprov.go.id](https://acehprov.go.id)
- **Website Bencana:** [https://bencana.acehprov.go.id](https://bencana.acehprov.go.id)
- **Email:** diskominfo@acehprov.go.id
- **Kantor:** Dinas Komunikasi dan Informatika Provinsi Aceh
  - Alamat: Jl. T. Panglima Nyak Makam No. 8, Banda Aceh
  - Telepon: (0651) 21222

## 🔗 Link Terkait

- [Website Pemerintah Aceh](https://acehprov.go.id)
- [Pintu Aceh Dashboard](https://pintu.acehprov.go.id)
- [GPR Aceh](https://gpr.acehprov.go.id)

---

**Catatan Penting:** Jangan pernah memodifikasi file core system (`acehcms.js`, `acehcms.css`, `widgets.js`). Semua kustomisasi harus dilakukan di folder tema atau file `custom.css`/`custom.js`.
