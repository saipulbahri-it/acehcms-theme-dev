function segments(index = null) {
    var path = cleanSlash(window.location.pathname)
    s = path.split('/')
    s.shift()
    if (index == null) {
        return s
    }
    if (index > s.length) {
        return ''
    } else {
        return s[index - 1]
    }
}

function baseUrl() {
    var baseUrl = window.location.origin;
    return baseUrl;
}

function Page404() {
    return `<div class="card 404-page" style="width: 100%; padding: 20px; text-align: center;">Halaman Tidak Tersedia!</div>`;
}

function cleanSlash(url) {
    var str = url;
    var last = str.slice(-1);
    if (last == "/") {
        str = str.substr(0, str.length - 1);
    } else {
        str = str;
    }

    return str;
}

function getJSON(url, mode = true) {
    var path = cleanSlash(url);

    var modeJSON = (mode) ? "origin" : "datatable"
    pathJSON = "/json" + path + ".json?mode=" + modeJSON;
    return pathJSON;
}

function judulHalaman(prefix = '') {
    var path = cleanSlash(window.location.pathname)
    segment = path.split('/')
    judul = "";

    segment.forEach(function (item, index, array) {
        item = item.replace(/-/g, " ");
        judul += capitalizeFirstLetter(item) + " ";
    });

    return prefix + ' ' + judul;
}

function capitalizeFirstLetter(string) {
    var word = string.split(" ")
    kata = "";
    word.forEach(function (item, index) {
        kata += item.charAt(0).toUpperCase() + item.slice(1) + " ";
    })
    return kata;
}

function setTitle(data) {
    var judul = CMS_Setting('judul') ? CMS_Setting('judul') : " ";
    document.title = judul + " | " + data;
}

// Dashboard helper functions
function isDashboardPage() {
    return segments(1) === 'halaman' && segments(2) === 'dashboard';
}

function loadDashboardData(config) {
    // Helper function to load external dashboard data
    if (config.dataUrl) {
        return fetch(config.dataUrl)
            .then(response => response.json())
            .catch(err => {
                console.error('Error loading dashboard data:', err);
                return null;
            });
    }
    return Promise.resolve(null);
}

function updateDashboardStats(data) {
    // Update dashboard statistics dynamically
    const statsContainer = document.getElementById('dashboard-stats');
    if (!statsContainer || !data) return;

    statsContainer.innerHTML = '';
    if (data.stats && Array.isArray(data.stats)) {
        data.stats.forEach(stat => {
            const statCard = document.createElement('div');
            statCard.className = 'bg-white rounded-lg shadow-sm border border-gray-200 p-6';
            statCard.innerHTML = `
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-sm font-medium text-gray-600">${stat.label || 'N/A'}</p>
                        <p class="text-3xl font-bold text-gray-900 mt-2">${stat.value || '0'}</p>
                        ${stat.change ? `<p class="text-sm text-${stat.change > 0 ? 'green' : 'red'}-600 mt-1">
                            ${stat.change > 0 ? '↑' : '↓'} ${Math.abs(stat.change)}%
                        </p>` : ''}
                    </div>
                    ${stat.icon ? `<div class="text-4xl text-blue-600">
                        <i class="${stat.icon}"></i>
                    </div>` : ''}
                </div>
            `;
            statsContainer.appendChild(statCard);
        });
    }
}

function generate_breadcrumb() {
    var path = cleanSlash(window.location.pathname)
    segment = path.split('/')
    slug = "/"

    result = '<ul class="breadcrumb-list">'
    result += '<li><a href="/"><i class="fa fa-home"></i> Beranda</a></li>'
    segment.forEach(function (item, index, array) {
        if (item != '') {
            slug += item + '/';
            item = item.replace(/-/g, " ")
            result += '<li>&nbsp;/&nbsp;<a href="' + slug + '">' + item + '</a></li>'
        }
    });
    result += '</ul>'

    return result;
}

function dataTables_init(url, column) {
    $('#ceudah').DataTable({
        "info": false,
        "searching": false,
        "lengthChange": false,
        "pageLength": 5,
        "language": {
            "search": "Cari:",
            "paginate": {
                "first": "<span aria-hidden=\"true\">«</span>",
                "previous": "<span class='small' aria-hidden=\"true\">&lsaquo;</span>",
                "next": "<span class='small' aria-hidden=\"true\">&rsaquo;</span>",
                "last": "<span aria-hidden=\"true\">»</span>"
            },
        },
        "serverSide": true,
        "ajax": {
            "url": url,
            "data": function (e) {
                e.mode = "datatable";
            }
        },
        "columns": column
    });
    $("#tabel-pagination").append($(".dataTables_paginate"))
}

function setIcon(image = null) {
    $("#image-icon").attr("href", image)
}


function menus() {
    var menus_data = CMS_Setting('menus');
    var list_menu = loadMenu(menus_data.header);

    var menus = `<div class="collapse navbar-collapse" id="navbarCollapse">
    <ul class="navbar-nav mr-auto">` + list_menu + `</ul></div>`;

    return menus;
}

function loadMenu(data) {
    let value = '';
    if (data) {
        data.forEach(function (item, index, array) {
            // Check if menu has children for dropdown
            const hasChildren = item.childs && item.childs.length > 0;
            const liClass = hasChildren ? 'nav-item dropdown' : 'nav-item';

            if (typeof item.tipe != 'undefined') {
                if (typeof item.target == 'undefined') {
                    item.target = '_self';
                }

                if (typeof item.deskripsi_menu == 'undefined' || item.deskripsi_menu == null || item.deskripsi_menu == 'null') {
                    item.deskripsi_menu = '';
                }

                // Base nav-link class with dropdown toggle if has children
                const linkClass = hasChildren ? 'nav-link dropdown-toggle' : 'nav-link';
                const dropdownAttr = hasChildren ? 'data-toggle="dropdown" aria-haspopup="true" aria-expanded="false"' : '';

                switch (item.tipe) {
                    case '1':
                        value += `<li class="${liClass}">
                            <a class="${linkClass}" href="${item.url}" target="${item.target}"
                               data-toggle="${hasChildren ? 'dropdown' : 'tooltip'}"
                               title="${item.deskripsi_menu}" ${dropdownAttr}>
                                <img src="${item.icon}" loading="lazy" class="img-circle"
                                     width="16px" style="margin-right:7px; vertical-align: middle;">
                                <span class="menu-text">${item.judul.toUpperCase()}</span>
                                ${hasChildren ? '<i class="fas fa-angle-down ml-1" style="font-size: 12px;"></i>' : ''}
                            </a>`;
                        break;
                    case '2':
                        value += `<li class="${liClass}">
                            <a class="${linkClass}" href="${item.url}" target="${item.target}"
                               data-toggle="${hasChildren ? 'dropdown' : 'tooltip'}"
                               title="${item.deskripsi_menu}" ${dropdownAttr}>
                                <i class="${item.icon}" style="margin-right:7px; font-size: 14px;"></i>
                                <span class="menu-text">${item.judul.toUpperCase()}</span>
                                ${hasChildren ? '<i class="fas fa-angle-down ml-1" style="font-size: 12px;"></i>' : ''}
                            </a>`;
                        break;
                    default:
                        value += `<li class="${liClass}">
                            <a class="${linkClass}" href="${item.url}" target="${item.target}"
                               data-toggle="${hasChildren ? 'dropdown' : 'tooltip'}"
                               title="${item.deskripsi_menu}" ${dropdownAttr}>
                                <span class="menu-text">${item.judul.toUpperCase()}</span>
                                ${hasChildren ? '<i class="fas fa-angle-down ml-1" style="font-size: 12px;"></i>' : ''}
                            </a>`;
                }
            } else {
                const linkClass = hasChildren ? 'nav-link dropdown-toggle' : 'nav-link';
                const dropdownAttr = hasChildren ? 'data-toggle="dropdown" aria-haspopup="true" aria-expanded="false"' : '';

                value += `<li class="${liClass}">
                    <a class="${linkClass}" href="${item.url}" ${dropdownAttr}>
                        <span class="menu-text">${item.judul.toUpperCase()}</span>
                        ${hasChildren ? '<i class="fas fa-angle-down ml-1" style="font-size: 12px;"></i>' : ''}
                    </a>`;
            }

            if (hasChildren) {
                value += '<div class="dropdown-menu dropdown-menu-modern">';
                value += loadSubmenu(item.childs);
                value += '</div>';
            }
            value += '</li>';
        })
    }
    return value;
}

function loadSubmenu(data) {
    let value = '';
    if (data) {
        data.forEach(function (item, index) {
            const hasGrandchildren = item.childs && item.childs.length > 0;

            if (hasGrandchildren) {
                value += `<div class="dropdown-submenu">
                    <a class="dropdown-item dropdown-toggle" href="${item.url || '#'}">
                        ${item.icon ? `<i class="${item.icon}" style="margin-right:8px; width:16px;"></i>` : ''}
                        ${item.judul}
                        <i class="fas fa-angle-right float-right mt-1"></i>
                    </a>
                    <div class="dropdown-menu">
                        ${loadSubmenu(item.childs)}
                    </div>
                </div>`;
            } else {
                value += `<a class="dropdown-item" href="${item.url || '#'}"
                            ${item.target ? `target="${item.target}"` : ''}>
                    ${item.icon ? `<i class="${item.icon}" style="margin-right:8px; width:16px;"></i>` : ''}
                    ${item.judul}
                </a>`;
            }
        });
    }
    return value;
}

function generate_banner() {
    var banner_data = CMS_Setting('banner'),
        gambar = '',
        banner = '';

    if (typeof banner_data.status != "undefined") {
        //logic baru untuk banner yg ada key status
        if (banner_data.status == 1) {
            //Status Aktif
            if (banner_data.data.length == 0) {
                //default
                gambar += `<div class="js-slide">
                <a href="/"><img loading="lazy" class="banner-cover owl-lazy" src="/themes/_bencana/assets/images/data/banner.jpg" loading="lazy"></a>
                </div>`;
            } else {
                //data banner
                banner_data.data.forEach(function (item, index, array) {
                    gambar += `<div class="js-slide">
                    <a href="`+ item.tautan + `" ><img class="banner-cover owl-lazy" src="` + item.gambar + `" loading="lazy"></a>
                    </div>`;
                });
            }
        } else {
            //Tidak Aktif
            gambar += `<div class="js-slide"></div>`;
        }
    } else {
        //logic lama sebelum ada key status untuk menghindari eror
        if (banner_data.length == 0) {
            gambar += `<div class="js-slide">
            <a href="/"><img class="banner-cover" src="/themes/_bencana/assets/images/data/banner.jpg" loading="lazy"></a>
            </div>`;
        } else {
            banner_data.forEach(function (item, index, array) {
                gambar += `<div class="js-slide">
                <a href="`+ item.tautan + `" ><img class="banner-cover lazy" data-src="` + item.gambar + `" loading="lazy"></a>
                </div>`;
            });
        }
    }


    banner = `<div class="js-carousel rf-slick rf-slick--gutters-1 mb-3"
    data-autoplay="true"
    data-lazy-load="true"
    data-speed="10000"
    data-infinite="true"
    data-slides-show="1"
    data-slides-scroll="1">` + gambar + ``;
    return banner;
}

function popUp() {
    var popups = CMS_Setting('popup');
    if (popups.length == 0) {
        return "";
    }
    var random = Math.floor(Math.random() * (popups.length));
    var config = CMS_Setting('theme_config');
    var speed;

    var sleep_timeout_speed = 10000;
    if (config['sleep_timeout_speed']) {
        sleep_timeout_speed = parseInt(config['sleep_timeout_speed']) * 1000;
    }

    var htmlPopup = `<div id="aftersometimeModal" class="js-modal-window rf-modal-window mx-3" style="width: auto; max-width: 800px;"
                             data-modal-type="aftersometime"
                             data-modal-is-closing-by-overlay="false"
                             data-overlay-opacity=".82"
                             data-session-show-limit="5"
                             data-open-effect="zoomIn"
                             data-close-effect="zoomOut"
                             data-breakpoint="2000"
                             data-speed="1000"
                             data-sleep-timeout="true"
                             data-sleep-timeout-speed="`+ sleep_timeout_speed + `">

                            <div class="card">
                                <!-- Header -->
                                <button type="button" class="close" aria-label="Close" onclick="Custombox.modal.close();">
                                    <span aria-hidden="true">×</span>
                                </button>
                                <!-- End Header -->

                                <!-- Body -->
                                <div class="card-body">
                                   <a class="slug-popup" href="`+ popups[random].tautan + `" target="_blank"><img class="gambar-popup" src="` + popups[random].gambar + `"></a>
                                </div>
                                <!-- End Body -->
                            </div>

                        </div>`;

    $("#pop-up").html(htmlPopup);
    $("#init-popup").fadeIn(1000);
    return "";
}

async function generateBeritaTerkini() {

    var response = await fetch("/json/berita.json?mode=dataonly&limit=5")
    if (!response.ok) {
        console.log(response.status + " " + response.statusText);
        return "";
    } else {
        var json = await response.json()

        var berita = `<div style="margin:20px 0 40px"><div id="sliderSyncingNav" class="js-carousel rf-slick rf-slick--gutters-1 mb-3"
        data-infinite="true"
        data-lazy-load="true"
        data-autoplay="true"
        data-slides-show="1"
        data-slides-scroll="1"
        data-center-mode="true"
        data-arrows-classes="d-none d-lg-inline-block rf-slick__arrow-classic rf-slick__arrow-centered--y rounded-circle"
        data-arrow-left-classes="fas fa-arrow-left rf-slick__arrow-classic-inner rf-slick__arrow-classic-inner--left ml-lg-3 ml-xl-5"
        data-arrow-right-classes="fas fa-arrow-right rf-slick__arrow-classic-inner rf-slick__arrow-classic-inner--right mr-lg-3 mr-xl-5"
        data-responsive='[{
            "breakpoint": 992,
            "settings": {
                "centerPadding": "0"
            }
        }, {
            "breakpoint": 768,
            "settings": {
                "centerPadding": "0"
            }
        }, {
            "breakpoint": 554,
            "settings": {
                "centerPadding": "0"
            }
        }]'>`;

        var slider_berita = `<div id="sliderSyncingThumb" class="js-carousel rf-slick rf-slick--gutters-1 rf-slick--transform-off d-none d-sm-block"
        data-infinite="true"
        data-lazy-load="true"
        data-autoplay="true"
        data-speed="10000"
        data-center-mode="true"
        data-slides-show="5"
        data-is-thumbs="true"
        data-nav-for="#sliderSyncingNav"
        >`;

        var from_db = true;
        if (json.length == 0) {
            from_db = false;
            for (x = 0; x < 5; x++) {
                json.push({
                    'judul': 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
                    'slug': '#',
                    'deskripsi': 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry standard dummy text ever since the 1500s',
                    'gambar': 'https://picsum.photos/id/' + (x + 1039) + '/600/600',
                    'gambar_kecil': 'https://picsum.photos/id/' + (x + 1039) + '/135/90',
                    'tanggal': '10 November 2019',
                    'kategori': {
                        'nama': 'Pemerintahan'
                    }
                })
            }
        }

        json.forEach(function (item, index, array) {

            berita += `<div class="js-slide cbp-item rf-cursor-pointer berita-t" data-url="` + item.slug + `">
            <div class="cbp-item-wrapper">
            <div class="cbp-caption">
            <!-- Blog Card -->
            <article class="d-flex align-items-start flex-wrap rf-height-350 gradient-overlay-half-dark-v2 bg-img-hero transition-3d-hover p-3 p-md-5 mt-1">
            <header class="w-100 d-flex justify-content-between mb-3">
            <!-- Author -->
            <div class="media align-items-center">
            <div class="media-body">
            <h3 class="h4 text-white mb-0">`+ item.kategori.nama + `</h3>
            </div>
            </div>
            <!-- End Author -->

            <small class="text-white-70 d-none d-sm-block my-auto">`+ item.tanggal + `</small>
            </header>

            <!-- Info -->
            <div class="mt-auto">
            <h2 class="h5 text-white">`+ item.judul + `</h2>
            <p class="text-white-70 mb-0">`+ item.deskripsi + `</p>
            </div>
            <!-- End Info -->
            <a href="`+ (from_db ? '/thumbnail/640x350' + item.gambar : item.gambar) + `" class="progressive replace" style="position:absolute;z-index:-1;width:100%;">
                <img class="img-fluid owl-lazy preview" loading="lazy" src="https://via.placeholder.com/20x15" alt="`+ item.judul + `">
            </a>
            </article>
            <!-- End Blog Card -->
            </div>
            </div>
            </div>`;

            slider_berita += `<div class="js-slide" style="cursor: pointer;">
            <a href="`+ (from_db ? '/thumbnail/135x90' + item.gambar : item.gambar_kecil) + `" class="progressive replace">
                <img class="img-fluid owl-lazy preview" loading="lazy" src="https://via.placeholder.com/20x15" alt="`+ item.judul + `">
            </a>
            </div>`;

        });

        berita += '</div>';
        slider_berita += '</div></div>';

        return berita + slider_berita;
    }
};

//get weather from https://accuweather.com
var getWeather_JSON = function () {

    var default_city_id = '205110',
        default_city_name = 'Banda Aceh',
        default_key = 'hoArfRosT1215',
        apiKey = 'WhS1SCPzxaGVVQ9MuA8JUvk9WPEMHtLj';

    // koordinat dari db
    var koordinat = CMS_Setting('theme_config')['koordinat'];

    if (typeof koordinat !== "undefined" && koordinat != '') {
        var koordinat = koordinat.split(",");
        latitude = koordinat[0],
            longitude = koordinat[1];

        if (latitude != 0 && longitude != 0 & apiKey != 0) {
            accuweather_JSON(latitude, longitude, apiKey);
        }
    }
    else {
        if (navigator.geolocation) {
            //if allowed
            var geoSuccess = function () {
                navigator.geolocation.getCurrentPosition(showPosition);
            };
            //if blocked
            var geoError = function () {
                accuweather_JSON_default(default_city_id, default_city_name, default_key);
            };
            navigator.geolocation.getCurrentPosition(geoSuccess, geoError);
        } else {
            //if browser not support
            accuweather_JSON_default(default_city_id, default_city_name, default_key);
        }
    }

};

//get user location
function showPosition(position) {
    apiKey = 'WhS1SCPzxaGVVQ9MuA8JUvk9WPEMHtLj'; //change this api key from your account

    /**
     * get and post @latitude
     * get and post @longitude
     * sent api key
     */
    accuweather_JSON(position.coords.latitude, position.coords.longitude, apiKey);
}

var accuweather_JSON_default = function (city, locationData, apiKey) {
    locationUrl = "https://apidev.accuweather.com/currentconditions/v1/" + city + ".json?language=en&apikey=" + apiKey;
    $.ajax({
        type: "GET",
        url: locationUrl,
        dataType: "jsonp",
        cache: true,                    // Use cache for better reponse times
        //jsonpCallback: "awxCallback",   // Prevent unique callback name for better reponse times
        success: function (data) {
            renderWeather(data, locationData);
        }
    });
};

var accuweather_JSON = function (lat, long, apiKey) {
    locationUrl = "https://dataservice.accuweather.com/locations/v1/cities/geoposition/search?apikey=" + apiKey + "&q=" + lat + "%2C" + long + "&language=en-us&details=false&toplevel=false";
    $.ajax({
        type: "GET",
        url: locationUrl,
        dataType: "jsonp",
        cache: true,                    // Use cache for better reponse times
        //jsonpCallback: "awxCallback",   // Prevent unique callback name for better reponse times
        success: function (data) {
            awxCityLookUpFound(data, apiKey);
        }
    });
};

var awxCityLookUpFound = function (data, apiKey) {
    //get city id geolocation by latitude and longitude
    /**
     * get city id geolocation by latitude and longitude from json --> data
     * @key
     * @localizedName
     */
    accuweather_JSON_get(data.Key, apiKey, data.LocalizedName);
};

var accuweather_JSON_get = function (city, apiKey, locationData) {
    locationUrl = "https://dataservice.accuweather.com/currentconditions/v1/" + city + "?apikey=" + apiKey + "&language=en-us&details=false";
    $.ajax({
        type: "GET",
        url: locationUrl,
        dataType: "jsonp",
        cache: true,                    // Use cache for better reponse times
        //jsonpCallback: "awxCallback",   // Prevent unique callback name for better reponse times
        success: function (data) {
            renderWeather(data, locationData);
        }
    });
};

// Displays what location(s) were found.
var renderWeather = function (data, locationData) {
    if (!sessionStorage.accuweather) {
        sessionStorage.accuweather = true;
    }
    //save data to session storage
    var kotaKab = CMS_Setting('theme_config')['kota_kab'];
    if (typeof kotaKab !== 'undefined' && kotaKab != '') {
        sessionStorage.area = CMS_Setting('theme_config')['kota_kab'];
    }
    else {
        sessionStorage.area = locationData;
    }
    sessionStorage.accuweatherSVG = '<img src="/themes/_bencana/assets/images/accuweather/' + data[0].WeatherIcon + '.svg" class="accuweather-icon icon" loading="lazy">';
    sessionStorage.accuweatherTEMP = Math.round(data[0].Temperature.Metric.Value);

    //get data from session storage
    $('#weather-area').html(sessionStorage.area);
    $('#icon-accuweather').html(sessionStorage.accuweatherSVG);
    $('#temperatur').text(sessionStorage.accuweatherTEMP);
};

function get_day() {
    var hari = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'],
        bulan = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'],
        tanggal = new Date().getDate(),
        xhari = new Date().getDay(),
        xbulan = new Date().getMonth(),
        xtahun = new Date().getYear(),
        hari = hari[xhari],
        bulan = bulan[xbulan],
        tahun = (xtahun < 1000) ? xtahun + 1900 : xtahun;

    return hari + ', ' + tanggal + ' ' + bulan + ' ' + tahun;
}

function search(query) {
    if (query.slice(0, 8) == "https://") {
        window.open(query, "_blank");
    }
    else {
        window.open("https://www.google.com/search?q=" + query + "+site%3A" + window.location.hostname, "_blank");
    }
    document.getElementById('search').value = "";
}

function generate_slider() {
    var slider_data = CMS_Setting('sliders');

    /** Default slider jika tidak ada slider dari user! */
    if (!slider_data || slider_data.length == 0) {
        slider_data = [
            {
                "gambar": "/themes/_bencana/assets/images/slider/1.jpg",
                "deskripsi": "",
                "tipe": "gambar"
            },
            {
                "gambar": "/themes/_bencana/assets/images/slider/1.jpg",
                "deskripsi": "",
                "tipe": "gambar"
            },
        ]
    }

    var button = '';
    var images = '';
    var tipe = '';
    slider_data.forEach(function (value, index, array) {
        button += `<li data-target="#myCarousel" data-slide-to="` + index + `" ` + (index == 0 ? `class="active"` : ``) + `></li>`;
        tipe = value.tipe != 'video' ? 'gambar' : 'video';
        if (tipe == 'video') {
            images += `<div class="carousel-item ` + (index == 0 ? 'active' : '') + `" data-tipe="` + tipe + `" data-id="` + index + `">
                <div class="carousel-video-inner embed-responsive embed-responsive-21by9" id="btn-`+ value.gambar + `">
                  <div id="video-`+ value.gambar + `" class="video" data-video-id="` + value.gambar + `" ></div>
                </div>
            </div>`
        } else {
            images += `<div class="carousel-item ` + (index == 0 ? 'active' : '') + `" data-tipe="` + tipe + `" data-id="` + index + `">
            <img data-src="`+ value.gambar + `" loading="lazy" class="lazy" alt="image"></div>`
        }

    })

    var slider = `
    <div id="myCarousel" class="carousel slide" data-ride="carousel">
        <ol class="carousel-indicators">` + button + ` </ol>
        <div class="carousel-inner">` + images + `</div>
    </div>`

    return slider;
}

if ($(window).width() < 578) {
    var status = 1;
} else {
    var status = 2;
}

var players = [];

function autoPlayVideo() {

    var tag = document.createElement('script');
    tag.src = "" + `${window.location.origin}` + '/themes/_bencana/assets/js/yt/www-widgetapi.js';
    var firstScriptTag = document.getElementsByTagName('script')[0];
    firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

    window.onYouTubeIframeAPIReady = function () {
        $(".carousel").on("slid.bs.carousel", function (e) {

            var next = $(e.relatedTarget).index();
            var video = $(e.relatedTarget).find('.video')[0];

            let fromTipe = $(this).find('.carousel-item').eq(e.from).attr('data-tipe');
            let toTipe = $(this).find('.carousel-item').eq(e.to).attr('data-tipe');
            let fromId = $(this).find('.carousel-item').eq(e.from).attr('data-id');
            let toId = $(this).find('.carousel-item').eq(e.to).attr('data-id');

            if (typeof video !== "undefined") {

                if (next) {
                    if (video.tagName == "IFRAME") {
                        $('#myCarousel').carousel('pause');
                        if (players[toId]) {
                            if (typeof players[toId].playVideo == 'function') {
                                players[toId].playVideo();
                            }
                        }

                        if (fromTipe != 'gambar') {
                            players[fromId].pauseVideo();
                        }

                    } else {
                        videoId = video.getAttribute("data-video-id");
                        createVideo(videoId, toId, status);

                        if (fromTipe != 'gambar') {
                            players[fromId].pauseVideo();
                        }
                        status = 2;
                    }

                }

            } else if (toTipe == 'gambar' && fromTipe == 'video') {
                players[fromId].pauseVideo();
            }

        });

    }

}


function createVideo(videoId, index, status) {

    players[index] = new YT.Player('video-' + videoId, {
        videoId: videoId,
        host: `${window.location.protocol}//www.youtube.com`,
        playerVars: {
            'enablejsapi': 1,
            'showinfo': 0,
            'origin': `${window.location.protocol}//${window.location.hostname}`,
            'loop': 1,
            'mute': status == 1 ? 1 : 0,
            'modestbranding': 1
        },
        events: {
            'onReady': onPlayerReady,
            'onStateChange': onPlayerStateChange
        }
    });

    let button = `<a href="#" id="pause-` + videoId + `" class="yt-btn yt-pause" data-id="` + index + `" ></a>
                  <a href="#" id="resume-`+ videoId + `" class="yt-btn yt-resume" data-id="` + index + `"></a>
                  <a href="#" id="mute-`+ videoId + `" class="yt-btn yt-mute yt-btn-item-1" data-id="` + index + `"></a>
                  <a href="#" id="unmute-`+ videoId + `" class="yt-btn yt-unmute yt-btn-item-1" data-id="` + index + `"></a>
                  <a href="#" id="fullscreen-`+ videoId + `" class="yt-btn yt-fullscreen yt-btn-item-2" data-id="` + index + `"></a>`;

    $("#btn-" + videoId).append(button);

    var selectorResume = document.querySelector('#resume-' + videoId);
    var selectorPause = document.querySelector('#pause-' + videoId);
    var selectorMute = document.querySelector('#mute-' + videoId);
    var selectorUnmute = document.querySelector('#unmute-' + videoId);

    selectorResume.style.display = "none";

    if (status != 1) {
        selectorUnmute.style.display = "none";
        selectorMute.style.display = "block";
    } else {
        selectorUnmute.style.display = "block";
        selectorMute.style.display = "none";
    }
    // Aksi Button Play/Resume
    $('#resume-' + videoId).click(function () {
        let i = selectorResume.dataset.id;
        players[i].playVideo();
        selectorResume.style.display = "none";
        selectorPause.style.display = "block";
        pauseCarousel()
    });

    // Aksi Button Pause
    $('#pause-' + videoId).click(function () {
        let i = selectorPause.dataset.id;
        players[i].pauseVideo();
        selectorPause.style.display = "none";
        selectorResume.style.display = "block";
        pauseCarousel()
    });

    // Aksi Button Mute
    $('#mute-' + videoId).click(function () {
        let i = selectorMute.dataset.id;
        players[i].mute();
        selectorMute.style.display = "none";
        selectorUnmute.style.display = "block";
        pauseCarousel()
    });

    // Aksi Button Unmute
    $('#unmute-' + videoId).click(function () {
        let i = selectorUnmute.dataset.id;
        players[i].unMute();
        selectorUnmute.style.display = "none";
        selectorMute.style.display = "block";
        pauseCarousel();
    });

    // Aksi Button FullScreen
    $('#fullscreen-' + videoId).click(function () {
        let i = selectorPause.dataset.id;
        fullScreen(videoId);
        pauseCarousel()
    });

}

function onPlayerReady(event) {
    event.target.playVideo();
    $('#myCarousel').carousel('pause');
}

function onPlayerStateChange(event) {

    let videoId = event.target.f.dataset.videoId;
    let selectorResume = document.querySelector('#resume-' + videoId);
    let selectorPause = document.querySelector('#pause-' + videoId);

    if (event.data == YT.PlayerState.ENDED || event.data == 0) {
        $('#myCarousel').carousel('cycle');
    }

    if (event.data == YT.PlayerState.PAUSED || event.data == 2) {
        selectorResume.style.display = "block";
        selectorPause.style.display = "none";
    }

    if (event.data == YT.PlayerState.PLAYING || event.data == 1) {
        selectorResume.style.display = "none";
        selectorPause.style.display = "block";
    }
}

function fullScreen(id) {

    var e = document.getElementById("video-" + id);
    let requestFullScreen = e.requestFullScreen || e.webkitRequestFullScreen || e.mozRequestFullScreen || e.msRequestFullScreen;

    if (requestFullScreen) {
        requestFullScreen.bind(e)();
    }
}

function pauseCarousel() {
    $('#myCarousel').one('slide.bs.carousel', function (e) {
        e.preventDefault();
        $(this).carousel('pause');
    });
}

function filterDownload() {
    $('#dl_dokumen').DataTable().search(
        $('#global_filter').val()
    ).draw();
}

function stripTrailingSlash(str) {
    if (str.substr(-1) === '/') {
        return str.substr(0, str.length - 1);
    }
    return str;
}

function dataTables_download() {

    let value, judul;
    let url = window.location.pathname;
    let href = url.replace('/download', '').replace(/\/+$/, "").replace(/^\/+/, "");
    let allData = href.split('-')
    allData.shift();
    judul = allData.join(' ').toUpperCase();

    if (judul == '') {
        judul = 'DOWNLOAD';
    }

    $('#judul_download').html(judul + '<hr>');
    fetch("/json" + window.location.pathname.replace(/\/+$/, "") + ".json?mode=origin")
        .then(res => res.json())
        .then((out) => {
            out.data.forEach(function (data, index) {
                let fileName = data.file_ext != null ? data.file_ext != '' ? iconType(data.file_ext) : 'folder.png' : 'folder.png';
                let size = data.ukuran != null ? data.ukuran != '' ? formatBytes(data.ukuran * 1024, 2) : '' : '';
                let file_ext = data.file_ext != null ? data.file_ext != '' ? data.file_ext : 'directory' : 'directory';
                let slug = countWords(data.nama) > 1 ? convertToSlug(data.nama) : data.nama.toLowerCase();

                let url = file_ext == 'directory' ? '/download/' + data.id + '-' + slug : data.url;
                let buttonClass = file_ext == 'directory' ? 'btn-redirect' : 'btn-download';
                let buttonName = file_ext == 'directory' ? 'Lihat' : 'Download';
                value += `<tr>
                              <td></td>
                              <td id="nama_download"><img class="icon-ext" src="/assets/img/`+ fileName + `" loading="lazy">` + data.nama + `</td>
                              <td>`+ file_ext + `</td>
                              <td class="nowrap">`+ size + `</td>
                              <td><a href='`+ url + `' target="_blank" class="btn btn-sm ` + buttonClass + `">` + buttonName + `</a></td>
                          </tr>
                         `;
            });

            $('#dl_dokumen').append('<tbody>' + value + '</tbody>');
            $('#dl_dokumen').DataTable({
                "language": {
                    "search": "Cari:",
                    "paginate": {
                        "first": "<span aria-hidden=\"true\">«</span>",
                        "previous": "<span class='big' aria-hidden=\"true\">&lsaquo;</span>",
                        "next": "<span class='big' aria-hidden=\"true\">&rsaquo;</span>",
                        "last": "<span aria-hidden=\"true\">»</span>"
                    },
                },
                "responsive": {
                    "details": {
                        "type": 'column',
                        "target": 'tr'
                    }
                },
                "columnDefs": [{
                    "className": 'control',
                    "orderable": false,
                    "targets": 0
                }]
            });


        }).catch(err => console.error(err));

    $('input.global_filter').on('keyup click', function () {
        filterDownload();
    });
}

