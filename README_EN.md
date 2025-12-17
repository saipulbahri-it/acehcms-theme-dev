# AcehCMS Theme Development - Bencana Theme

Theme development repository for AcehCMS, a content management system used by the Provincial Government of Aceh. The primary theme in this repository is **_bencana** (disaster/emergency response theme).

🌐 **Live Production:** [https://bencana.acehprov.go.id/](https://bencana.acehprov.go.id/)
🎨 **Live Demo:** [https://tema-posko-tanggap-bencana-aceh-2025.acehcms.id](https://tema-posko-tanggap-bencana-aceh-2025.acehcms.id)
📦 **GitHub Repository:** [https://github.com/saipulbahri-it/acehcms-theme-dev](https://github.com/saipulbahri-it/acehcms-theme-dev)

[🇮🇩 Bahasa Indonesia](README.md)

## 📋 Table of Contents

- [About](#about)
- [File Structure](#file-structure)
- [Getting Started](#getting-started)
- [Mock Server Development](#mock-server-development)
- [Development Guide](#development-guide)
- [Key Features](#key-features)
- [Documentation](#documentation)

## 🎯 About

The **_bencana** theme is specifically designed for Aceh Government's disaster information website with features including:

- 📰 Latest news widget with thumbnails
- 🌤️ AccuWeather integration
- 📊 Disaster dashboard from Pintu Aceh
- 📋 Google Sheets integration for forms
- 💰 Food price widget (GPR Kominfo)
- 🗺️ Leaflet maps integration
- 🎬 YouTube video support in slider
- 📱 Mobile-first responsive design

**Production Website:**
- **Production URL:** [https://bencana.acehprov.go.id/](https://bencana.acehprov.go.id/)
- **Demo URL:** [https://tema-posko-tanggap-bencana-aceh-2025.acehcms.id](https://tema-posko-tanggap-bencana-aceh-2025.acehcms.id)
- **Status:** ✅ Live & Active
- **Managed by:** Communication and Informatics Office of Aceh Province

## 📁 File Structure

```
acehcms-theme-dev/
├── custom.css           ✅ Site-wide custom CSS (editable)
├── custom.js            ✅ Site-wide custom JS (editable)
├── acehcms.css          ❌ Core system (DO NOT EDIT)
├── acehcms.js           ❌ Core system (DO NOT EDIT)
├── widgets.js           ❌ Core system (DO NOT EDIT)
└── themes/
    └── _bencana/        ✅ Theme folder (all files editable)
        ├── config.json       # Theme & widget configuration
        ├── script.js         # Theme-specific JavaScript
        ├── index.html        # Homepage template
        ├── single.html       # Single article template
        ├── list.html         # List/archive template
        ├── download.html     # Download page template
        ├── header.html       # Header template
        ├── footer.html       # Footer template
        └── assets/
            ├── css/          # Theme stylesheets
            ├── js/           # Theme JavaScript
            ├── images/       # Theme images
            └── vendor/       # Third-party libraries
```

## 🚀 Getting Started

### Prerequisites

- Web server (Apache/Nginx)
- PHP 7.x or newer
- AcehCMS installed

### Installation

1. **Clone repository**
   ```bash
   git clone https://github.com/your-org/acehcms-theme-dev.git
   cd acehcms-theme-dev
   ```

2. **Deploy to AcehCMS**
   - Copy `themes/_bencana` folder to the `themes/` directory of your AcehCMS installation
   - Copy `custom.css` and `custom.js` to AcehCMS root directory

3. **Activate theme**
   - Login to AcehCMS Admin Panel
   - Navigate to **Settings > Themes**
   - Select **Bencana** theme
   - Click **Activate**

## 🖥️ Mock Server Development

For local development without connection to AcehCMS production server, use the provided mock server.

### Setup Mock Server

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Run mock server**
   ```bash
   # Production mode
   npm start

   # Development mode (auto-reload)
   npm run dev
   ```

3. **Open in browser**
   ```
   http://localhost:3000
   ```

### Mock Server Features

- ✅ Mock all JSON API endpoints (`/json/*`)
- ✅ Serve static files (CSS, JS, images)
- ✅ Auto routing to HTML templates
- ✅ CORS enabled for development
- ✅ Hot reload with nodemon
- ✅ Request logging
- ✅ Automatic thumbnail placeholders

### Available API Endpoints

```
GET /json/setting.json              # CMS configuration
GET /json/berita.json               # News list
GET /json/berita/:slug.json         # News detail
GET /json/berita/kategori.json      # News categories
GET /json/halaman.json              # Pages list
GET /json/agenda.json               # Events list
GET /json/pejabat.json              # Officials list
GET /json/menu/header.json          # Header menu
GET /json/slider.json               # Homepage slider
GET /json/banner.json               # Banners
GET /json/popup.json                # Popups
GET /json/download.json             # File downloads
```

For complete mock server documentation, see [SERVER_README.md](SERVER_README.md)

## 💻 Development Guide

### Editable Files

**✅ Site-wide files (apply to all themes):**
- `custom.css` - Global styling
- `custom.js` - Global JavaScript (external APIs, analytics, etc.)

**✅ Theme files (only for _bencana theme):**
- All files within `themes/_bencana/` folder

**❌ Files that CANNOT be edited:**
- `acehcms.js` - Core framework
- `acehcms.css` - Core styles
- `widgets.js` - Core widgets

### Development Workflow

#### 1. Modifying Page Layout

Edit HTML files in `themes/_bencana/`:

```html
<cms:pre:render>CMS_Include('header.html')</cms:pre:render>
<main role="main">
    <!-- Your page content -->
    <cms:widgets name="widget_sidebar"></cms:widgets>
</main>
<cms:pre:render>CMS_Include('footer.html')</cms:pre:render>
```

#### 2. Adding Styles

Add CSS in `themes/_bencana/assets/css/style.css`:

```css
.my-custom-class {
    color: #333;
    padding: 20px;
}
```

Or create new CSS file and include in `header.html`:

```html
<link rel="stylesheet" href="/themes/_bencana/assets/css/my-styles.css">
```

#### 3. Adding JavaScript Functions

**For theme-specific features**, edit `themes/_bencana/script.js`:

```javascript
function myThemeFunction() {
    // Theme-specific code
}

CMS.Loaded(function() {
    // Initialize after CMS is ready
    myThemeFunction();
});
```

**For global features (all themes)**, edit `custom.js`:

```javascript
CMS.Loaded(function() {
    // External API integration
    const script = document.createElement('script');
    script.src = '//external-api.com/widget.js';
    document.head.append(script);
});
```

#### 4. Widget Configuration

Edit `themes/_bencana/config.json`:

```json
{
    "widget_layouts_default": {
        "widget_sidebar": [
            {
                "widget_name": "berita_terkini",
                "widget_label": "Latest News",
                "widget_option": [
                    {
                        "name": "judul",
                        "label": "Title",
                        "type": "string",
                        "value": "Custom Title"
                    },
                    {
                        "name": "limit",
                        "label": "Display Count",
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
// Get configuration
var siteName = CMS_Setting('judul');
var siteIcon = CMS_Setting('icon');

// Get theme configuration
var themeConfig = CMS_Setting('theme_config');
var welcomeText = themeConfig['welcome_text'];

// Get meta data
var pageTitle = CMS_Meta('title');
var pageDesc = CMS_Meta('description');
```

#### Utility Functions (from script.js)

```javascript
// Navigation
var segment1 = segments(1);  // Get first URL segment
var allSegments = segments(); // Get all segments
var baseUrl = baseUrl();      // Get base URL

// Generate UI
var breadcrumb = generate_breadcrumb();
var menuHtml = menus();
var bannerHtml = generate_banner();
var sliderHtml = generate_slider();

// Convert & Format
var slug = convertToSlug('Article Title');
var title = judulHalaman('Prefix');
```

#### Fetching Data

```javascript
CMS.Loaded(function() {
    // Fetch news
    fetch('/json/berita.json?mode=dataonly&limit=5')
        .then(res => res.json())
        .then(data => {
            console.log(data);
        });

    // Fetch categories
    fetch('/json/berita/kategori.json?mode=dataonly')
        .then(res => res.json())
        .then(categories => {
            console.log(categories);
        });
});
```

## 🎨 Key Features

### 1. Widget System

Available widgets:

- **berita_terkini** - Display news list with thumbnails
- **custom_html** - Insert custom HTML
- **custom_menu** - Display navigation menu
- **daftar_kategori** - Display category list
- **agenda_terkini** - Display events/schedule
- **daftar_pejabat** - Display officials list
- **gpr_kominfo** - Food price widget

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

For optimal performance, use progressive loading pattern:

```html
<a href="/thumbnail/640x480/image.jpg" class="progressive replace">
    <img class="preview" src="/thumbnail/20x15/image.jpg" loading="lazy"/>
</a>
```

### 4. External Integrations

#### AccuWeather
Automatic weather based on geolocation or manual coordinates:

```javascript
// In theme config
{
    "koordinat": "5.5483,95.3238",  // Banda Aceh
    "kota_id": "205110",
    "kota_kab": "Banda Aceh"
}
```

#### Pintu Aceh Dashboard
Integrated disaster dashboard (in `custom.js`):

```javascript
$.getJSON("https://pintu.acehprov.go.id/api/v1/public/dashboards?topic=bencana-alam",
    function(res) {
        // Render dashboard
    }
);
```

#### GPR Kominfo
Food price widget (in `custom.js`):

```javascript
const script = document.createElement('script');
script.src = '//gpr.acehprov.go.id/hargapangan-widget.js';
document.head.append(script);
```

## 📖 Documentation

### Complete Documentation

See [CLAUDE.md](CLAUDE.md) for complete technical documentation including:

- System architecture
- API reference
- Rendering lifecycle
- Patterns & best practices
- Debugging tips

### Vendor Libraries

Theme uses the following libraries (included in `themes/_bencana/assets/vendor/`):

- **jQuery 3.3.1** - DOM manipulation
- **DataTables** - Interactive tables
- **Slick Carousel** - Image slider
- **Leaflet** - Maps
- **Fancybox** - Lightbox
- **Custombox** - Modal/popup
- **YouTube IFrame API** - Video embed

### RF Framework

Theme uses **RF (Responsive Framework)** for UI components:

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

### Debugging Tips

1. **Console errors** - Check browser console for errors from `<cms:render>` blocks
2. **Session Storage** - Verify `sessionStorage.CMS_Setting` contains correct configuration
3. **Network** - Check network tab for failed `/json/` endpoint calls
4. **Widget issues** - Ensure widget function returns valid HTML string
5. **DataTables errors** - Usually caused by malformed JSON response

### Common Issues

**Problem:** Widget not showing
- Check if widget is registered in `config.json`
- Verify widget name matches function in `widgets.js`
- Ensure widget area exists in HTML template

**Problem:** JavaScript error "CMS_Setting is not defined"
- Ensure code is wrapped in `CMS.Loaded()` callback
- CMS framework must finish loading first

**Problem:** Styling not applied
- Check CSS loading order (core → theme → custom)
- Use more specific selectors to override
- Clear browser cache

## 🤝 Contributing

1. Fork this repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Create Pull Request

## 📝 License

This project is owned by the Provincial Government of Aceh.

## 👥 Team

Developed by IT Team of Communication and Informatics Office of Aceh Province.

**Developer:**
- Saipul Bahri - saipulbahri.it@gmail.com

## 📞 Contact

- **Main Website:** [https://acehprov.go.id](https://acehprov.go.id)
- **Disaster Website:** [https://bencana.acehprov.go.id](https://bencana.acehprov.go.id)
- **Email:** diskominfo@acehprov.go.id
- **Office:** Communication and Informatics Office of Aceh Province
  - Address: Jl. T. Panglima Nyak Makam No. 8, Banda Aceh
  - Phone: (0651) 21222

## 🔗 Related Links

- [Aceh Government Website](https://acehprov.go.id)
- [Pintu Aceh Dashboard](https://pintu.acehprov.go.id)
- [GPR Aceh](https://gpr.acehprov.go.id)

---

**Important Note:** Never modify core system files (`acehcms.js`, `acehcms.css`, `widgets.js`). All customizations must be done in theme folder or `custom.css`/`custom.js` files.
