const express = require('express');
const path = require('path');
const fs = require('fs');
const cors = require('cors');
const mockData = require('./mock-data');

const app = express();
const PORT = process.env.PORT || 3000;
const PRODUCTION_BASE_URL = process.env.PRODUCTION_BASE_URL || 'https://bencana.acehprov.go.id';

// Helper function untuk preprocessing CMS tags
function preprocessHTML(html) {
    // Replace <cms:pre:render>CMS_Setting('key')</cms:pre:render>
    html = html.replace(/<cms:pre:render>CMS_Setting\('([^']+)'\)<\/cms:pre:render>/g, (match, key) => {
        if (mockData.setting[key]) {
            return mockData.setting[key];
        }
        if (key === 'theme_config' && mockData.setting.theme_config) {
            return JSON.stringify(mockData.setting.theme_config);
        }
        return '';
    });

    // Replace <cms:pre:render>CMS_Meta('key')</cms:pre:render>
    html = html.replace(/<cms:pre:render>CMS_Meta\('([^']+)'(?:,\s*\d+)?(?:,\s*\d+)?\)<\/cms:pre:render>/g, (match, key) => {
        // CMS_Meta() maps to specific fields in setting
        const metaMap = {
            'title': mockData.setting.judul || '',
            'description': mockData.setting.deskripsi || mockData.setting.tagline || '',
            'keyword': mockData.setting.keyword || '',
            'author': mockData.setting.judul || '',
            'url': mockData.setting.url || 'http://localhost:3000',
            'image': mockData.setting.logo || mockData.setting.icon || ''
        };
        return metaMap[key] || '';
    });

    // Replace <cms:pre:render>CMS_Include('filename.html')</cms:pre:render>
    html = html.replace(/<cms:pre:render>CMS_Include\('([^']+)'\)<\/cms:pre:render>/g, (match, filename) => {
        try {
            const includePath = path.join(__dirname, 'themes/_bencana', filename);
            if (fs.existsSync(includePath)) {
                let includeContent = fs.readFileSync(includePath, 'utf8');
                // Recursively preprocess included files
                return preprocessHTML(includeContent);
            }
        } catch (err) {
            console.error(`Error including ${filename}:`, err.message);
        }
        return '';
    });

    return html;
}

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Logging middleware
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

// Proxy JSON requests ke server produksi untuk kesetaraan data
async function proxyJson(req, res, next) {
    try {
        const targetUrl = new URL(req.originalUrl, PRODUCTION_BASE_URL).toString();
        const response = await fetch(targetUrl, {
            method: req.method,
            headers: {
                // Forward minimal headers; skip host to avoid upstream rejection
                'Content-Type': req.headers['content-type'] || undefined
            },
            // JSON endpoints are GET; skip body forwarding for simplicity/safety
        });

        const body = await response.text();
        const contentType = response.headers.get('content-type') || 'application/json';
        res.status(response.status).set('content-type', contentType).send(body);
    } catch (err) {
        console.error('Proxy JSON error:', err.message);
        next();
    }
}

app.use('/json', proxyJson);
app.use('/cuaca.json', proxyJson);

// Proxy media ke produksi agar file mengikuti live
async function proxyMedia(req, res, next) {
    try {
        const targetUrl = new URL(req.originalUrl, PRODUCTION_BASE_URL).toString();
        const response = await fetch(targetUrl);
        const buffer = Buffer.from(await response.arrayBuffer());
        const contentType = response.headers.get('content-type') || 'application/octet-stream';
        res.status(response.status).set('content-type', contentType).send(buffer);
    } catch (err) {
        console.error('Proxy media error:', err.message);
        next();
    }
}

app.use('/media', proxyMedia);
app.use('/thumbnail', proxyMedia);

// Proxy halaman berita ke produksi (HTML/data) agar konsisten dengan live
async function proxyBerita(req, res, next) {
    try {
        const targetUrl = new URL(req.originalUrl, PRODUCTION_BASE_URL).toString();
        const response = await fetch(targetUrl);
        const buffer = Buffer.from(await response.arrayBuffer());
        const contentType = response.headers.get('content-type') || 'text/html';
        res.status(response.status).set('content-type', contentType).send(buffer);
    } catch (err) {
        console.error('Proxy berita error:', err.message);
        next();
    }
}

app.use('/berita', proxyBerita);

// Static files - serve tema dan assets
app.use(express.static(path.join(__dirname)));
app.use('/themes', express.static(path.join(__dirname, 'themes')));
app.use('/assets', express.static(path.join(__dirname, 'assets')));
app.use('/media', express.static(path.join(__dirname, 'media')));

// Mock API Endpoints untuk JSON data
app.get('/json/setting.json', (req, res) => {
    res.json(mockData.setting);
});

app.get('/json/berita.json', (req, res) => {
    const mode = req.query.mode;
    const limit = parseInt(req.query.limit) || 10;
    const kategori = req.query.kategori;

    let beritaData = [...mockData.berita.data];

    // Filter by kategori
    if (kategori) {
        beritaData = beritaData.filter(b =>
            (b.kategori && (b.kategori.slug === kategori || b.kategori.nama === kategori))
        );
    }

    // Limit results
    beritaData = beritaData.slice(0, limit);

    if (mode === 'dataonly') {
        res.json(beritaData);
    } else if (mode === 'datatable') {
        const draw = parseInt(req.query.draw, 10) || 1;
        res.json({
            draw,
            recordsTotal: mockData.berita.data.length,
            recordsFiltered: beritaData.length,
            data: beritaData
        });
    } else {
        res.json({
            ...mockData.berita,
            data: beritaData
        });
    }
});

app.get('/json/berita/kategori.json', (req, res) => {
    const mode = req.query.mode;
    if (mode === 'dataonly') {
        res.json(mockData.kategori_berita.data);
    } else {
        res.json(mockData.kategori_berita);
    }
});

app.get('/json/berita/*', (req, res) => {
    const slugPath = (req.params[0] || '').replace(/\.json$/, '');
    const fullSlug = `/berita/${slugPath}`;
    const berita = mockData.berita.data.find(b => b.slug === fullSlug);

    if (berita) {
        res.json({
            status: 'success',
            data: berita
        });
    } else {
        res.status(404).json({
            status: 'error',
            message: 'Berita tidak ditemukan'
        });
    }
});

app.get('/json/halaman.json', (req, res) => {
    const mode = req.query.mode;
    if (mode === 'dataonly') {
        res.json(mockData.halaman.data);
    } else {
        res.json(mockData.halaman);
    }
});

app.get('/json/halaman/:slug.json', (req, res) => {
    const slugParam = req.params.slug;
    const fullSlug = `/halaman/${slugParam}`;
    const halaman = mockData.halaman.data.find(h => h.slug === fullSlug);

    if (!halaman) {
        res.status(404).json({
            status: 'error',
            message: 'Halaman tidak ditemukan'
        });
        return;
    }

    const imageList = halaman.gambar ? [halaman.gambar] : [];

    res.json({
        judul: halaman.judul,
        slug: halaman.slug,
        konten: halaman.konten || halaman.deskripsi || '',
        show_comments: halaman.show_comments === true,
        gambar: halaman.gambar || '',
        gambar_caption: halaman.gambar_caption || '',
        gambar_alt: halaman.gambar_alt || '',
        gambar_title: halaman.gambar_title || '',
        tipe: mockData.halaman.tipe,
        sub_tipe: mockData.halaman.sub_tipe,
        meta: {
            title: halaman.judul,
            description: halaman.deskripsi || halaman.judul,
            keyword: halaman.deskripsi || halaman.judul,
            author: mockData.setting.judul || 'bencana.acehprov.go.id',
            image: halaman.gambar || ''
        },
        sitemap: {
            num_images: imageList.length.toString(),
            images: imageList,
            last_modified: mockData.halaman.sitemap.last_modified
        }
    });
});

app.get('/json/agenda.json', (req, res) => {
    const mode = req.query.mode;
    const limit = parseInt(req.query.limit) || 10;

    const agendaData = mockData.agenda.slice(0, limit);

    if (mode === 'dataonly') {
        res.json(agendaData);
    } else {
        res.json({
            status: 'success',
            data: agendaData
        });
    }
});

app.get('/json/pejabat.json', (req, res) => {
    const mode = req.query.mode;
    const jabatan = req.query.jabatan;

    let pejabatData = [...mockData.pejabat];

    if (jabatan) {
        pejabatData = pejabatData.filter(p => p.jabatan === jabatan);
    }

    if (mode === 'dataonly') {
        res.json(pejabatData);
    } else {
        res.json({
            status: 'success',
            data: pejabatData
        });
    }
});

app.get('/json/jabatan.json', (req, res) => {
    const mode = req.query.mode;
    if (mode === 'dataonly') {
        res.json(mockData.jabatan);
    } else {
        res.json({
            status: 'success',
            data: mockData.jabatan
        });
    }
});

app.get('/json/menu/:nama.json', (req, res) => {
    const nama = req.params.nama;
    const menuData = mockData.menu[nama] || [];

    res.json({
        status: 'success',
        data: menuData
    });
});

app.get('/json/slider.json', (req, res) => {
    const mode = req.query.mode;
    if (mode === 'dataonly') {
        res.json(mockData.slider);
    } else {
        res.json({
            status: 'success',
            data: mockData.slider
        });
    }
});

app.get('/json/banner.json', (req, res) => {
    const mode = req.query.mode;
    if (mode === 'dataonly') {
        res.json(mockData.banner);
    } else {
        res.json({
            status: 'success',
            data: mockData.banner
        });
    }
});

app.get('/json/popup.json', (req, res) => {
    const mode = req.query.mode;
    if (mode === 'dataonly') {
        res.json(mockData.popup);
    } else {
        res.json({
            status: 'success',
            data: mockData.popup
        });
    }
});

app.get('/json/download.json', (req, res) => {
    const mode = req.query.mode;
    const folder = req.query.folder || '';

    let downloadData = [...mockData.download];

    if (folder) {
        downloadData = downloadData.filter(d => d.folder === folder);
    }

    if (mode === 'dataonly') {
        res.json(downloadData);
    } else {
        res.json({
            status: 'success',
            data: downloadData
        });
    }
});

// Cuaca endpoint
app.get('/cuaca.json', (req, res) => {
    res.json(mockData.cuaca);
});

// Thumbnail proxy endpoint
app.get('/thumbnail/:size/:path(*)', (req, res) => {
    const { size, path } = req.params;
    // Untuk development, redirect ke placeholder image
    const [width, height] = size.split('x');
    res.redirect(`https://via.placeholder.com/${width}x${height}/cccccc/333333?text=Image`);
});

// Serve HTML templates dengan preprocessing
app.get('*', (req, res) => {
    const requestPath = req.path;
    let templateFile = null;

    // Route handler untuk halaman utama
    if (requestPath === '/' || requestPath === '/index.html') {
        templateFile = path.join(__dirname, 'themes/_bencana/index.html');
    }
    // Route handler untuk single berita
    else if (requestPath.startsWith('/berita/')) {
        templateFile = path.join(__dirname, 'themes/_bencana/single.html');
    }
    // Route handler untuk list berita
    else if (requestPath === '/berita') {
        templateFile = path.join(__dirname, 'themes/_bencana/list.html');
    }
    // Route handler untuk halaman
    else if (requestPath.startsWith('/halaman/')) {
        templateFile = path.join(__dirname, 'themes/_bencana/single.html');
    }
    // Route handler untuk download
    else if (requestPath === '/download' || requestPath.startsWith('/download/')) {
        templateFile = path.join(__dirname, 'themes/_bencana/download.html');
    }

    // Jika template ditemukan, preprocess dan kirim
    if (templateFile && fs.existsSync(templateFile)) {
        try {
            let html = fs.readFileSync(templateFile, 'utf8');
            html = preprocessHTML(html);

            // Replace empty <title></title> with site title
            html = html.replace(/<title>\s*<\/title>/g, `<title>${mockData.setting.judul}</title>`);

            // Inject CMS settings ke sessionStorage sebelum </head>
            const settingsScript = `
    <script>
        // Initialize CMS Settings for mock development
        sessionStorage.setItem('CMS_Setting', JSON.stringify(${JSON.stringify(mockData.setting)}));

        // Global CMS functions for compatibility
        window.CMS_Setting = function(key) {
            try {
                const settings = JSON.parse(sessionStorage.getItem('CMS_Setting') || '{}');
                return settings[key] || '';
            } catch(e) {
                return '';
            }
        };

        window.CMS_Meta = function(key) {
            const settings = JSON.parse(sessionStorage.getItem('CMS_Setting') || '{}');
            const metaMap = {
                'title': settings.judul || '',
                'description': settings.deskripsi || settings.tagline || '',
                'keyword': settings.keyword || '',
                'author': settings.judul || '',
                'url': settings.url || window.location.origin,
                'image': settings.logo || settings.icon || ''
            };
            return metaMap[key] || '';
        };
    </script>
`;
            html = html.replace('</head>', settingsScript + '</head>');

            res.send(html);
        } catch (err) {
            console.error('Error processing template:', err.message);
            res.status(500).send('Internal Server Error');
        }
    }
    // Fallback 404
    else {
        res.status(404).send('404 - Page Not Found');
    }
});

// Start server
app.listen(PORT, () => {
    console.log('='.repeat(60));
    console.log('🚀 AcehCMS Mock Server');
    console.log('='.repeat(60));
    console.log(`Server berjalan di: http://localhost:${PORT}`);
    console.log(`Theme URL: http://localhost:${PORT}/`);
    console.log(`API Endpoint: http://localhost:${PORT}/json/`);
    console.log('='.repeat(60));
    console.log('📝 Endpoints yang tersedia:');
    console.log('  - GET /json/setting.json');
    console.log('  - GET /json/berita.json?mode=dataonly&limit=10');
    console.log('  - GET /json/berita/kategori.json');
    console.log('  - GET /json/berita/:slug.json');
    console.log('  - GET /json/halaman.json');
    console.log('  - GET /json/agenda.json');
    console.log('  - GET /json/pejabat.json');
    console.log('  - GET /json/slider.json');
    console.log('  - GET /json/banner.json');
    console.log('  - GET /json/popup.json');
    console.log('='.repeat(60));
    console.log('Press Ctrl+C to stop the server');
    console.log('='.repeat(60));
});
