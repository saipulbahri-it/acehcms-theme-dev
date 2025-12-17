/** Javascript Custom Template */ 

CMS.Loaded(function(){
	const jqueryScript = document.createElement('script');
	jqueryScript.src = '//gpr.acehprov.go.id/hargapangan-widget.js';
	document.head.append(jqueryScript);
})

CMS.Loaded(function(){
  const jqueryScript = document.createElement('script')
  jqueryScript.src = '//gpr.acehprov.go.id/gpr-aceh.js'
  document.head.append(jqueryScript)
})

CMS.Loaded(function(){
  $.getJSON("https://pintu.acehprov.go.id/api/v1/public/dashboards?topic=bencana-alam", function(res) {

    // urutan yang diinginkan
    const order = ["Dashboard Provinsi", "Dashboard Kabupaten/Kota", "Infografik"];

    // sort array sesuai order
    const sorted = res.data.sort((a, b) => {
      return order.indexOf(a.title) - order.indexOf(b.title);
    });

    let html = '';

    sorted.forEach(v => {

      // tentukan tinggi iframe berdasarkan jenis
      let height = 1200; 
      if (v.title.includes("Kabupaten") || v.title.includes("Kota")) height = 1550;
      if (v.title.includes("Infografik")) height = 1000;

      html += `
        <div class="row mb-4">
          <div style="width: 100%; display: flex; justify-content: center; align-items: center; margin: 20px 0;">
            <iframe
              title="${v.title}"
              allowtransparency="true"
              allowfullscreen="true"
              src="${v.url}"
              style="margin: 0; padding: 0; border: none; position: relative; height: ${height}px; width: 90%;"
            ></iframe>
          </div>
        </div>
      `;
    });

    $("#list-dashboard").html(html);
  });
});

CMS.Loaded(function(){
		var url_list = "https://docs.google.com/spreadsheets/d/1h0MLyfOJOqCmlDL6JMeemvfauLRZ-2Yd5Rq0NdOxE6U/gviz/tq?tqx=out:json&sheet=Form responses 1";
		$.ajax({
			url: url_list,
			dataType: "text",
			success: function(res) {
				// buang wrapper Google
				let json = JSON.parse(res.substr(47).slice(0, -2));
				// console.log(json.table.rows);
				var html = '<ul class="list-unstyled">';
				$.each(json.table.rows, function(k,v){
					html += '<li class="media pb-4">';
						//gambar 
						var id_gbr = v.c[2].v.replace('https://drive.google.com/open?id=','');
						html += '<iframe src="https://drive.google.com/file/d/'+id_gbr+'/preview" width="240" height="380" frameborder="0" class="mr-3"></iframe>';
						
						html += '<div class="media-body">';
							html +='<h5 class="bg-info p-2 text-white">';
							html += '<span class="badge badge-danger">'+v.c[3].v+'</span> ';
							html += '<span class="badge badge-warning">dari '+v.c[4].v+'</span> ';
							html += v.c[1].v;
							html += '</h5>';
							
							html += '<p class="text-justify">';
							html += v.c[6].v;
							html +='</p>';
							html += '<div class="p-2 bg-dark">';
								html += '<span class="badge badge-secondary float-left">Tgl : '+v.c[0].f+'</span> ';
								html += '<span class="badge badge-secondary float-right">Narasumber : '+v.c[5].v+'</span> ';
							html += '</div>';
						html += '</div>';
					html += '</li>';

				});
				html +='</ul>';
				$('#list-response').html(html);
			}
		});
		
});

CMS.Loaded(function(){
  // Ganti dengan URL Cloudflare Worker Anda
  const WORKER_URL = "https://bencana-realtime.jackrul-matakaca.workers.dev"; // Ganti dengan URL production

  function loadTelcoData() {
    // Tampilkan loading indicator
    $("#data-telekomunikasi-table").html(
      '<div style="text-align: center; padding: 40px; color: #666;">' +
      '<i class="fa fa-spinner fa-spin"></i> Memuat data telekomunikasi semua kabupaten/kota...' +
      '</div>'
    );

    // Fetch data dari worker (endpoint convert-multiple untuk semua kabkota)
    $.ajax({
      url: WORKER_URL + "/api/telco/convert-multiple",
      method: "GET",
      dataType: "json",
      success: function(data) {
        if (data.success && data.results && data.results.length > 0) {
          // Sort results by datetime descending (terbaru di atas)
         const sortedResults = data.results.sort((a, b) => {
              return new Date(b.datetime) - new Date(a.datetime);
          });


          // Gabungkan semua HTML dari setiap kabupaten
          let html = '<div style="margin: 20px 0;">';

          data.results.forEach(function(item) {
            html += item.html;
          });

          html += '</div>';

          // Tampilkan HTML ke container
          $("#data-telekomunikasi-table").html(html);
          console.log("Data telekomunikasi berhasil dimuat:", data.count, "kabupaten/kota");
        } else {
          // Tampilkan error jika data tidak valid
          $("#data-telekomunikasi-table").html(
            '<div style="text-align: center; padding: 40px; color: #d32f2f; background-color: #ffebee; border-radius: 4px;">' +
            '<strong>Data tidak tersedia</strong><br>' +
            '<small>' + (data.error || 'Terjadi kesalahan') + '</small>' +
            '</div>'
          );
        }
      },
      error: function(xhr, status, error) {
        console.error("Error loading telco data:", error);
        $("#data-telekomunikasi-table").html(
          '<div style="text-align: center; padding: 40px; color: #d32f2f; background-color: #ffebee; border-radius: 4px;">' +
          '<strong>Gagal memuat data telekomunikasi</strong><br>' +
          '<small>' + error + '</small>' +
          '</div>'
        );
      }
    });
  }

  // Load data saat pertama kali
  loadTelcoData();

  // Auto refresh setiap 5 menit (300000 ms)
  setInterval(loadTelcoData, 300000);

  // Expose fungsi untuk manual reload (optional)
  window.reloadTelcoData = loadTelcoData;
});
