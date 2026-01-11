# GUIDE.md

This file provides guidance to Guide Code when working with code in this repository.

## ⚠️ CRITICAL RULE: File Modification Restrictions

**Files that CAN be edited via Admin Panel Theme Editor:**

1. **All files inside `themes/{theme_name}/` directory** - Theme-specific files
2. **`custom.css`** (root directory) - Site-wide custom styling
3. **`custom.js`** (root directory) - Site-wide custom JavaScript

**CORE SYSTEM FILES (CANNOT be edited):**
- ❌ `acehcms.js` - Core framework
- ❌ `acehcms.css` - Core styles
- ❌ `widgets.js` - Core widgets
- ❌ All other root files and folders (assets/, media/, thumbnail/)

**Important Context:**
- The AcehCMS admin panel has a **Theme Editor** feature
- Theme Editor allows editing: `themes/{folder_theme}/`, `custom.css`, and `custom.js`
- `custom.css` and `custom.js` are for **site-wide** customizations that apply across all themes
- Theme-specific customizations should go in `themes/{theme_name}/`
- This restriction is by design to protect core system integrity

## Project Overview

This is an **AcehCMS Theme Development** repository for creating custom themes for the AcehCMS content management system. The primary theme in this repository is `_bencana` (disaster/emergency theme) designed for the Aceh Provincial Government's disaster information website.

**Development Philosophy:**
- The CMS core is immutable (`acehcms.js`, `acehcms.css`, `widgets.js` cannot be modified)
- Theme development happens in isolated theme folders (`themes/{theme_name}/`)
- Site-wide customizations use `custom.css` and `custom.js` (apply to all themes)
- This architecture allows multiple themes to coexist and easy theme switching

**Quick Reference - Where to Edit:**

| File/Folder | Editable? | Purpose | Scope |
|-------------|-----------|---------|-------|
| `custom.css` | ✅ Yes | Site-wide custom styling | All themes |
| `custom.js` | ✅ Yes | Site-wide custom JavaScript | All themes |
| `themes/{name}/` | ✅ Yes | Theme files (HTML, CSS, JS, config) | Current theme only |
| `acehcms.js` | ❌ No | Core framework | System |
| `acehcms.css` | ❌ No | Core styles | System |
| `widgets.js` | ❌ No | Core widgets | System |
| `assets/` | ❌ No | Core assets | System |

## Mock Server for Local Development

For local theme development without needing a full AcehCMS installation, this repository includes a Node.js mock server that simulates the CMS backend.

### Quick Start

```bash
# Install dependencies
npm install

# Run in production mode
npm start

# Run in development mode (auto-reload)
npm run dev

# Or use quick start script
./start-dev.sh      # Linux/Mac
start-dev.bat       # Windows
```

Server runs at: `http://localhost:3000`

### Mock Server Features

- **Mock API Endpoints** - All `/json/*` endpoints are mocked with realistic data
- **Static File Serving** - Serves theme assets (CSS, JS, images)
- **Template Routing** - Auto-routes URLs to appropriate HTML templates
- **CORS Enabled** - Cross-origin requests allowed for development
- **Request Logging** - Logs all requests to console
- **Thumbnail Placeholders** - Auto-generates placeholder images

### Available Mock Endpoints

```
/json/setting.json              # CMS settings and theme config
/json/berita.json               # News/posts list
/json/berita/:slug.json         # Single news detail
/json/berita/kategori.json      # News categories
/json/halaman.json              # Pages list
/json/halaman/:slug.json        # Single page detail
/json/agenda.json               # Events/agenda
/json/pejabat.json              # Officials list
/json/jabatan.json              # Positions list
/json/menu/header.json          # Header menu
/json/menu/footer.json          # Footer menu
/json/slider.json               # Homepage slider
/json/banner.json               # Banners
/json/popup.json                # Popup announcements
/json/download.json             # Downloadable files
```

### Mock Data Customization

Edit `mock-data.js` to customize the mock data returned by the server. This file contains:
- Site settings and configuration
- Sample news articles
- Categories, pages, events
- Officials and positions
- Menu structure
- Slider and banner content

See [SERVER_README.md](SERVER_README.md) for complete documentation.

## Architecture

### Core Component System

AcehCMS uses a custom web component architecture with special HTML tags:

- **`<cms:render>`** - Main rendering container that handles opacity transitions when content is loaded
- **`<cms:widgets>`** - Flexbox container for widget layouts
- **`<cms:pre:render>`** - Server-side rendering directive for configuration values (e.g., `CMS_Setting('judul')`)

### File Structure

```
/
├── acehcms.css          # ❌ CORE SYSTEM - DO NOT EDIT
├── acehcms.js           # ❌ CORE SYSTEM - DO NOT EDIT
├── widgets.js           # ❌ CORE SYSTEM - DO NOT EDIT
├── custom.js            # ✅ EDITABLE - Site-wide custom JavaScript
├── custom.css           # ✅ EDITABLE - Site-wide custom styling
├── assets/              # ❌ CORE SYSTEM - DO NOT EDIT
├── media/               # ❌ CORE SYSTEM - DO NOT EDIT
├── thumbnail/           # ❌ CORE SYSTEM - DO NOT EDIT
└── themes/              # ✅ EDITABLE - Theme-specific files
    └── _bencana/        # ✅ Your theme directory
        ├── config.json  # Theme configuration and widget layouts
        ├── script.js    # Theme-specific JavaScript utilities
        ├── index.html   # Homepage template
        ├── single.html  # Single post/page template
        ├── list.html    # List/archive template
        ├── download.html # Download page template
        ├── header.html  # Header template
        ├── footer.html  # Footer template
        └── assets/      # Theme assets (CSS, JS, images, fonts, vendor libs)
```

### Theme Configuration System

The `themes/_bencana/config.json` file defines:

1. **Widget Layouts** - Named positions where widgets can be placed:
   - `widget_home_kiri_atas` / `widget_home_kanan_atas` (Home top left/right)
   - `widget_home_kiri_bawah` / `widget_home_kanan_bawah` (Home bottom left/right)
   - `widget_footer_1` through `widget_footer_4`
   - `widget_sidebar_home` / `widget_sidebar`

2. **Theme Config Options** - Custom settings like:
   - `welcome_text`, `welcome_running` (marquee)
   - `home_news_slider`, `thumbnail_as_large_image`
   - `sleep_timeout_speed` (popup auto-close)
   - `kota_id` (city/regency selection)

3. **Widget Definitions** - Each widget has configurable options (title, category, limits, display toggles)

### JavaScript Architecture

#### Global Functions (script.js)

- **Navigation**: `segments()`, `baseUrl()`, `cleanSlash()`, `generate_breadcrumb()`
- **Data fetching**: `getJSON()`, Data fetching uses `/json/[path].json?mode=` endpoints
- **UI Generation**: `menus()`, `generate_banner()`, `generate_slider()`, `popUp()`
- **Weather Integration**: `getWeather_JSON()`, `accuweather_JSON()` - AccuWeather API integration
- **Video Handling**: YouTube iframe API integration with custom controls
- **DataTables**: `dataTables_init()`, `dataTables_download()` for tabular data

#### Widget System (widgets.js)

Async widget functions return HTML strings:
- `berita_terkini(options)` - News widget with thumbnails, dates, descriptions
- `custom_html(options)` - Custom HTML injection (unescapes HTML entities)
- `custom_menu(options)` - Menu widget using `CMS_Setting('menus')`
- `daftar_kategori(options)` - Category listing widget

All widgets follow pattern:
```javascript
async function widget_name(options) {
    const defoptions = { /* defaults */ };
    const o = Object.assign({}, defoptions, options);
    // Fetch data from /json/ endpoints
    // Return HTML string
}
```

#### Custom Integrations (custom.js)

Uses `CMS.Loaded()` callback pattern for:
- **GPR Kominfo** widget (hargapangan-widget.js, gpr-aceh.js)
- **Dashboard embedding** from Pintu Aceh API (sorts by title order)
- **Google Sheets integration** for disaster response forms

### Data Flow

1. **JSON Endpoints**: Content fetched from `/json/[path].json?mode=[origin|dataonly|datatable]`
2. **Thumbnails**: Images resized via `/thumbnail/[width]x[height]/[path]`
3. **External APIs**:
   - AccuWeather for weather data
   - Pintu Aceh for dashboards
   - Google Sheets for form responses

### Template System

HTML templates use:
- Standard HTML5 structure
- `<cms:pre:render>CMS_Setting('key')</cms:pre:render>` for server-side values
- Meta tags for SEO and social media (Facebook, Twitter)
- Responsive design with Bootstrap-based classes

## Key Patterns

### Progressive Image Loading
Templates use progressive image loading:
```html
<a href="large.jpg" class="progressive replace">
    <img class="preview" src="tiny.jpg"/>
</a>
```

### Menu System
Menus support hierarchical structure with icons (image or font icon) and target attributes. Use `loadMenu()` recursively for nested menus.

### Video Sliders
YouTube videos in carousels require:
- YouTube IFrame API initialization
- Custom player instances stored in `players[]` array
- State management between slides

### Weather Widget
- Defaults to Banda Aceh (ID: 205110) if geolocation unavailable
- Uses `sessionStorage` for caching weather data
- Supports custom coordinates from theme config

## Development Notes

- **No build system**: This is a static theme repository with no npm/composer dependencies
- **Direct file editing**: Modify CSS/JS files directly within `themes/_bencana/` (no compilation step)
- **Theme-only editing**: All edits must be in `themes/_bencana/` directory - core files are read-only
- **Icon system**: Uses Font Awesome fonts loaded via `@font-face` in acehcms.css (core file)
- **jQuery dependency**: Core framework relies on jQuery for AJAX and DOM manipulation
- **Responsive framework**: Uses Bootstrap-like grid classes and RF (Responsive Framework) components

## External Dependencies

- jQuery (loaded by core CMS)
- DataTables.js for table functionality
- Slick carousel (rf-slick classes)
- YouTube IFrame API for video embeds
- AccuWeather API (key: WhS1SCPzxaGVVQ9MuA8JUvk9WPEMHtLj)
- Progressive image loading library

## Content Types

The CMS handles:
- **Berita** (News/Posts) - with categories, thumbnails, dates
- **Halaman** (Pages) - static content pages
- **Agenda** (Events/Calendar)
- **Pejabat** (Officials) - by position/jabatan
- **Download** - file management with directory structure
- **Banner/Slider** - homepage carousels (images and YouTube videos)
- **Popup** - modal announcements with timeout

## Core CMS API Functions

### Global Functions
- **`CMS_Setting(key)`** - Retrieve configuration values from sessionStorage (e.g., `CMS_Setting('judul')`, `CMS_Setting('icon')`)
- **`CMS_Meta(key)`** - Get meta information (title, description, keyword, author)
- **`CMS_Include(filename)`** - Include template partials (used in `<cms:pre:render>` tags)
- **`CMS.Loaded(callback)`** - Execute callback when CMS framework is fully loaded

### Template Directives
- **`<cms:pre:render>`** - Server-side evaluated code, executes before page render
- **`<cms:render>`** - Client-side evaluated code, returns HTML string
- **`<cms:widgets name="layout_name">`** - Renders widgets for specified layout

### Rendering Lifecycle
1. Server processes `<cms:pre:render>` tags first
2. Page HTML loads with widget placeholders
3. `CMS.Loaded()` callbacks execute
4. `<cms:render>` blocks evaluate and populate content
5. Widget layouts render asynchronously

## Template Structure

All templates follow this pattern:

```html
<cms:pre:render>CMS_Include('header.html')</cms:pre:render>
<main role="main">
    <!-- Page content -->
    <cms:widgets name="widget_sidebar"></cms:widgets>
</main>
<cms:pre:render>CMS_Include('footer.html')</cms:pre:render>
```

### Template Types

1. **index.html** - Homepage with slider, news widgets, and featured content
2. **single.html** - Single post/article detail view with social sharing
3. **list.html** - Archive/list view using DataTables for pagination
4. **download.html** - File browser with download functionality
5. **header.html** - Shared header (meta tags, navigation, scripts)
6. **footer.html** - Shared footer (widget areas, copyright)

## Important Implementation Notes

### acehcms.js is Minified/Obfuscated
The core `acehcms.js` file is heavily minified and obfuscated with variable name mangling. Do not attempt to modify this file. All customizations should go in:
- `custom.js` for JavaScript
- `custom.css` for styling
- `themes/_bencana/script.js` for theme-specific utilities

### Session Storage
CMS configuration is stored in `sessionStorage.CMS_Setting` as JSON. Access via `CMS_Setting(key)` function.

### RF Framework
The theme uses "RF" (Responsive Framework) components:
- `rf-slick` for carousels
- `rf-modal-window` for modals
- `rf-button-component`, `rf-space`, `rf-shadow`, `rf-rounded` for UI components
- Component initialization via `data-*` attributes (e.g., `data-autoplay="true"`)

### Vendor Libraries (in themes/_bencana/assets/)
- **Slick Carousel** - Image/content sliders
- **Custombox** - Modal/popup system
- **Leaflet** - Maps integration (with leaflet-search plugin)
- **SVG Injector** - SVG icon injection
- **YouTube IFrame API** - Video embedding
- **Fancybox** - Lightbox for images

### Image Optimization Pattern
Always use progressive loading for better performance:
```html
<a href="/thumbnail/640x480/image.jpg" class="progressive replace">
    <img class="preview" src="/thumbnail/20x15/image.jpg" loading="lazy"/>
</a>
```

### API Integrations (in custom.js)

The `custom.js` file contains site-wide integrations that work across all themes:

- **GPR (Gerakan Pangan Rakyat)** - Food price widget from gpr.acehprov.go.id
  - Loads `hargapangan-widget.js` and `gpr-aceh.js`
  - Initialized via `CMS.Loaded()` callback

- **Pintu Aceh Dashboard** - Embedded disaster dashboards via iframe
  - Fetches from `pintu.acehprov.go.id/api/v1/public/dashboards?topic=bencana-alam`
  - Sorts by predefined order: Dashboard Provinsi, Dashboard Kabupaten/Kota, Infografik
  - Dynamically sets iframe height based on dashboard type

- **Google Sheets Integration** - Form responses display
  - Fetches data from Google Sheets using Visualization API
  - Parses JSON data from Google's JSONP response
  - Renders form responses with media preview (Google Drive files)

These integrations are global and will work regardless of which theme is active.

### Weather Widget Configuration
AccuWeather integration supports:
- Geolocation-based detection
- Manual coordinates via `theme_config.koordinat` (latitude,longitude)
- Manual city selection via `theme_config.kota_id` and `theme_config.kota_kab`
- Fallback to Banda Aceh (ID: 205110)

## File Modification Guidelines

### ⚠️ CRITICAL: Editable Files

**Files accessible via Admin Panel Theme Editor:**

**1. Site-wide customizations (apply to ALL themes):**
- ✅ `custom.css` - Site-wide custom styling
- ✅ `custom.js` - Site-wide custom JavaScript (external integrations, global features)

**2. Theme-specific customizations (only for current theme):**
- ✅ All files inside `themes/{theme_name}/` directory

**CORE SYSTEM FILES (CANNOT be edited):**
- ❌ `acehcms.js` - Core framework
- ❌ `acehcms.css` - Core styles
- ❌ `widgets.js` - Core widgets
- ❌ `assets/`, `media/`, `thumbnail/` folders

### ✅ Where to Make Changes

**For site-wide customizations (all themes):**
- **`custom.css`** - Global CSS that applies across all themes
- **`custom.js`** - Global JavaScript (e.g., external API integrations, analytics, global utilities)

**For theme-specific customizations:**
- **Theme configuration:** `themes/_bencana/config.json`
- **HTML templates:** `themes/_bencana/*.html` (index.html, single.html, list.html, download.html, header.html, footer.html)
- **Theme JavaScript:** `themes/_bencana/script.js`
- **Theme CSS:** `themes/_bencana/assets/css/` (add new CSS files or edit existing)
- **Theme assets:** `themes/_bencana/assets/` (images, fonts, vendor libraries)
- **Custom components:** `themes/_bencana/assets/js/` (add custom JS modules here)

### When to Use custom.js vs themes/_bencana/script.js

**Use `custom.js` (root) for:**
- External API integrations that apply site-wide (GPR, Pintu Aceh, etc.)
- Third-party scripts (analytics, tracking, chat widgets)
- Global utilities needed across multiple themes
- Features that should persist when switching themes

**Use `themes/_bencana/script.js` for:**
- Theme-specific helper functions (generate_breadcrumb, menus, etc.)
- UI interactions specific to this theme
- Features tied to theme layout/structure
- Customizations that only make sense for this theme

### When to Use custom.css vs themes/_bencana/assets/css/

**Use `custom.css` (root) for:**
- Global style overrides needed across all themes
- Branding elements (colors, fonts) that apply site-wide
- CSS fixes for core system issues
- Styles for global widgets or components

**Use `themes/_bencana/assets/css/` for:**
- Theme-specific styling
- Layout and design unique to this theme
- Component styles for theme elements
- Responsive design for theme templates

### Adding Custom Functionality

You have multiple options for adding custom JavaScript:

**Option 1: Add to `custom.js` (for site-wide features)**
```javascript
// custom.js - Applies to ALL themes
CMS.Loaded(function() {
    // External API integration
    const script = document.createElement('script');
    script.src = '//external-api.com/widget.js';
    document.head.append(script);
});
```

**Option 2: Add to `themes/_bencana/script.js` (for theme-specific features)**
```javascript
// themes/_bencana/script.js - Only for this theme
function myCustomFunction() {
    // Theme-specific utility
}
```

**Option 3: Create new JS file in `themes/_bencana/assets/js/`**
```javascript
// themes/_bencana/assets/js/my-custom-feature.js
CMS.Loaded(function() {
    // Custom functionality here
});
```

Then include it in your template:
```html
<!-- In themes/_bencana/header.html or footer.html -->
<script src="/themes/_bencana/assets/js/my-custom-feature.js"></script>
```

### Working with Existing Widgets

Since `widgets.js` is a core file, you cannot add new widgets. However, you can:

1. **Use existing widgets** configured in `themes/_bencana/config.json`:
   - `berita_terkini` - News listing widget
   - `custom_html` - Custom HTML content
   - `custom_menu` - Menu widget
   - `daftar_kategori` - Category listing

2. **Customize widget display** via theme CSS in `themes/_bencana/assets/css/`

3. **Modify widget layouts** in `themes/_bencana/config.json`:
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
                        "value": "Custom Title"
                    }
                ]
            }
        ]
    }
}
```

### Theme Assets Organization

```
themes/_bencana/assets/
├── css/
│   ├── style.min.css (main theme styles)
│   ├── weather.css (weather widget)
│   └── rf-component/ (responsive framework)
├── js/
│   ├── RFVenom.core.js (core RF functions)
│   ├── app.js (theme initialization)
│   └── rf-component/ (component modules)
├── images/ (theme images, icons)
├── fonts/ (custom fonts)
├── leaflet/ (map library)
└── vendor/ (third-party libraries)
```

## Debugging Tips

- Check browser console for errors from `<cms:render>` blocks
- Verify `sessionStorage.CMS_Setting` contains expected configuration
- Use `CMS.Loaded()` to ensure framework is ready before accessing CMS functions
- Check network tab for failed `/json/` endpoint calls
- For widget issues, verify widget function returns valid HTML string
- DataTables errors often stem from malformed JSON responses

## Common Patterns

### Conditional Rendering
```html
<cms:render>
    if (segments(1) == 'berita') {
        return '<div>News content</div>';
    }
    return '';
</cms:render>
```

### Fetching Content
```javascript
CMS.Loaded(function() {
    fetch('/json/berita.json?mode=dataonly&limit=5')
        .then(res => res.json())
        .then(data => {
            // Process data
        });
});
```

### Accessing Theme Config
```javascript
var config = CMS_Setting('theme_config');
var welcomeText = config['welcome_text'];
var showSlider = config['home_news_slider'];
```

## Development Workflow

### Typical Development Tasks

**1. Modifying page layout:**
   - Edit HTML templates in `themes/_bencana/*.html`
   - Modify structure, add/remove sections
   - Use `<cms:widgets>` tags to add widget areas

**2. Styling changes:**
   - Add/edit CSS in `themes/_bencana/assets/css/`
   - Create new CSS file or modify `style.css`/`style.min.css`
   - Include in `header.html` if adding new CSS file

**3. Adding JavaScript functionality:**
   - Add functions to `themes/_bencana/script.js`
   - Or create new JS file in `themes/_bencana/assets/js/`
   - Include in `header.html` or `footer.html`

**4. Configuring widgets:**
   - Edit `themes/_bencana/config.json`
   - Modify `widget_layouts_default` section
   - Adjust widget options (title, category, limits, etc.)

**5. Theme settings:**
   - Edit `config` section in `themes/_bencana/config.json`
   - Add custom theme options
   - Access via `CMS_Setting('theme_config')`

### Testing Changes

Since this is theme development:
- Changes to HTML/CSS/JS are immediately visible after browser refresh
- No compilation or build step required
- Test in the actual CMS environment for full functionality
- Check console for JavaScript errors
- Verify widget rendering and data fetching

### Common Customization Scenarios

**Adding a custom section to homepage:**
1. Edit `themes/_bencana/index.html`
2. Add HTML structure with `<cms:render>` blocks for dynamic content
3. Style in `themes/_bencana/assets/css/`
4. Add JavaScript logic in `themes/_bencana/script.js`

**Creating a custom template:**
1. Create new HTML file in `themes/_bencana/` (e.g., `custom-page.html`)
2. Include header/footer: `<cms:pre:render>CMS_Include('header.html')</cms:pre:render>`
3. Add content structure
4. CMS will automatically detect and use the template

**Overriding widget styling:**
1. Inspect widget HTML classes (e.g., `.widget-berita-terkini-thumb`)
2. Add CSS overrides in `themes/_bencana/assets/css/style.css`
3. Use more specific selectors to override core styles

**Adding external library:**
1. Download library files to `themes/_bencana/assets/vendor/{library-name}/`
2. Include CSS/JS in `header.html` or `footer.html`
3. Initialize in `themes/_bencana/script.js` using `CMS.Loaded()` callback
