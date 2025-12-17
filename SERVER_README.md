# Mock Server untuk Development AcehCMS Theme

Mock server ini dibuat untuk memudahkan development tema AcehCMS tanpa perlu koneksi ke server production.

## 📋 Fitur

- ✅ Mock semua endpoint JSON API AcehCMS
- ✅ Serve static files (CSS, JS, images)
- ✅ Routing untuk template HTML
- ✅ CORS enabled untuk development
- ✅ Hot reload dengan nodemon
- ✅ Logging semua request
- ✅ Thumbnail placeholder automatic

## 🚀 Cara Menggunakan

### 1. Install Dependencies

```bash
npm install
```

### 2. Jalankan Server

**Mode Production:**
```bash
npm start
```

**Mode Development (dengan auto-reload):**
```bash
npm run dev
```

Server akan berjalan di `http://localhost:3000`

### 3. Buka di Browser

```
http://localhost:3000
```

## 📡 API Endpoints

Mock server menyediakan endpoint-endpoint berikut:

### Setting & Configuration
- `GET /json/setting.json` - Konfigurasi CMS dan tema

### Berita (News)
- `GET /json/berita.json` - List semua berita
- `GET /json/berita.json?mode=dataonly&limit=5` - List berita (data only, dengan limit)
- `GET /json/berita.json?kategori=bencana-alam` - Filter berita by kategori
- `GET /json/berita/:slug.json` - Detail berita
- `GET /json/berita/kategori.json` - List kategori berita

### Halaman (Pages)
- `GET /json/halaman.json` - List semua halaman
- `GET /json/halaman/:slug.json` - Detail halaman

### Agenda (Events)
- `GET /json/agenda.json` - List agenda
- `GET /json/agenda.json?mode=dataonly&limit=10` - List agenda dengan limit

### Pejabat (Officials)
- `GET /json/pejabat.json` - List pejabat
- `GET /json/pejabat.json?jabatan=Kepala%20BPBD` - Filter by jabatan
- `GET /json/jabatan.json` - List jabatan

### Menu
- `GET /json/menu/header.json` - Menu header
- `GET /json/menu/footer.json` - Menu footer

### Media (Slider, Banner, Popup)
- `GET /json/slider.json` - Slider homepage
- `GET /json/banner.json` - Banner ads
- `GET /json/popup.json` - Popup announcements

### Download
- `GET /json/download.json` - List file downloads
- `GET /json/download.json?folder=SOP` - Filter by folder

### Thumbnail Proxy
- `GET /thumbnail/:size/:path` - Thumbnail dengan ukuran dinamis
  - Contoh: `/thumbnail/640x480/image.jpg`
  - Akan redirect ke placeholder image

## 🗂️ Struktur File

```
acehcms-theme-dev/
├── server.js              # Main server file
├── mock-data.js           # Mock data untuk API
├── package.json           # NPM dependencies
├── SERVER_README.md       # Dokumentasi ini
└── themes/_bencana/       # Theme files
```

## 🔧 Kustomisasi Mock Data

Edit file `mock-data.js` untuk mengubah data mock:

```javascript
// mock-data.js
module.exports = {
    setting: {
        judul: "Posko Tanggap Bencana Aceh",
        // ... setting lainnya
    },

    berita: {
        data: [
            {
                id: "1",
                judul: "Judul Berita",
                // ... data berita
            }
        ]
    },

    // ... data lainnya
};
```

## 📝 Route Template

Server otomatis meroute ke template HTML yang sesuai:

| URL Pattern | Template File |
|-------------|---------------|
| `/` atau `/index.html` | `themes/_bencana/index.html` |
| `/berita` | `themes/_bencana/list.html` |
| `/berita/:slug` | `themes/_bencana/single.html` |
| `/halaman/:slug` | `themes/_bencana/single.html` |
| `/download` | `themes/_bencana/download.html` |

## 🎯 Testing Endpoints

Gunakan curl atau browser untuk testing:

```bash
# Test setting
curl http://localhost:3000/json/setting.json

# Test berita dengan limit
curl "http://localhost:3000/json/berita.json?mode=dataonly&limit=5"

# Test berita by kategori
curl "http://localhost:3000/json/berita.json?kategori=bencana-alam"

# Test detail berita
curl http://localhost:3000/json/berita/pemerintah-aceh-siagakan-tim-tanggap-bencana.json
```

## 🐛 Debugging

Server akan menampilkan log untuk setiap request:

```
[2025-01-15T10:30:00.000Z] GET /json/berita.json
[2025-01-15T10:30:01.000Z] GET /themes/_bencana/assets/css/style.min.css
```

## 📦 Dependencies

- **express** - Web framework
- **cors** - CORS middleware
- **nodemon** - Auto-reload untuk development

## ⚙️ Environment Variables

Anda bisa set port custom dengan environment variable:

```bash
PORT=8080 npm start
```

Default port adalah `3000`.

## 🔗 Integration dengan Theme

Mock server sudah dikonfigurasi untuk serve file-file tema:

- Static files: `/themes/_bencana/assets/`
- CSS: Otomatis served
- JavaScript: Otomatis served
- Images: Otomatis served

Tidak perlu konfigurasi tambahan untuk development tema.

## 📌 Catatan Penting

1. **Mock Data** - Data yang disajikan adalah dummy data untuk development
2. **Thumbnail** - Thumbnail otomatis redirect ke placeholder image
3. **CORS** - CORS sudah enabled untuk semua origin (development only)
4. **Session** - Tidak ada session storage, semua data stateless
5. **Database** - Tidak ada database, semua data in-memory

## 🚫 Limitations

- Tidak support upload file
- Tidak support authentication
- Tidak support POST/PUT/DELETE operations
- Data tidak persisten (reset setiap restart)

## 🆘 Troubleshooting

### Port sudah digunakan
```bash
# Gunakan port lain
PORT=8080 npm start
```

### Module not found
```bash
# Install ulang dependencies
rm -rf node_modules
npm install
```

### Server tidak bisa diakses
```bash
# Pastikan firewall tidak memblock
# Check apakah server benar-benar running
curl http://localhost:3000/json/setting.json
```

## 📞 Support

Untuk pertanyaan atau issue, silakan hubungi tim development atau buat issue di repository.

---

**Dibuat oleh:** Tim IT Dinas Komunikasi dan Informatika Provinsi Aceh
