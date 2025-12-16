var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_PetaJumlahTenagaKesehatanMenurutKecamatandiKabupatenPati2019_1 = new ol.format.GeoJSON();
var features_PetaJumlahTenagaKesehatanMenurutKecamatandiKabupatenPati2019_1 = format_PetaJumlahTenagaKesehatanMenurutKecamatandiKabupatenPati2019_1.readFeatures(json_PetaJumlahTenagaKesehatanMenurutKecamatandiKabupatenPati2019_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PetaJumlahTenagaKesehatanMenurutKecamatandiKabupatenPati2019_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PetaJumlahTenagaKesehatanMenurutKecamatandiKabupatenPati2019_1.addFeatures(features_PetaJumlahTenagaKesehatanMenurutKecamatandiKabupatenPati2019_1);
var lyr_PetaJumlahTenagaKesehatanMenurutKecamatandiKabupatenPati2019_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PetaJumlahTenagaKesehatanMenurutKecamatandiKabupatenPati2019_1, 
                style: style_PetaJumlahTenagaKesehatanMenurutKecamatandiKabupatenPati2019_1,
                popuplayertitle: 'Peta Jumlah Tenaga Kesehatan Menurut Kecamatan di Kabupaten Pati 2019',
                interactive: true,
    title: 'Peta Jumlah Tenaga Kesehatan Menurut Kecamatan di Kabupaten Pati 2019<br />\
    <img src="styles/legend/PetaJumlahTenagaKesehatanMenurutKecamatandiKabupatenPati2019_1_0.png" /> sedikit<br />\
    <img src="styles/legend/PetaJumlahTenagaKesehatanMenurutKecamatandiKabupatenPati2019_1_1.png" /> sedang<br />\
    <img src="styles/legend/PetaJumlahTenagaKesehatanMenurutKecamatandiKabupatenPati2019_1_2.png" /> banyak<br />' });

lyr_OSMStandard_0.setVisible(true);lyr_PetaJumlahTenagaKesehatanMenurutKecamatandiKabupatenPati2019_1.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_PetaJumlahTenagaKesehatanMenurutKecamatandiKabupatenPati2019_1];
lyr_PetaJumlahTenagaKesehatanMenurutKecamatandiKabupatenPati2019_1.set('fieldAliases', {'fid': 'fid', 'KDCPUM': 'KDCPUM', 'WADMKC': 'Kecamatan', 'idshp': 'idshp', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kabupaten Pati, 2019_Kecamatan': 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kabupaten Pati, 2019_Kecamatan', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kabupaten Pati, 2019_Tenaga Kesehatan - Dokter': 'Dokter', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kabupaten Pati, 2019_Tenaga Kesehatan - Perawat': 'Perawat', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kabupaten Pati, 2019_Tenaga Kesehatan - Bidan': 'Bidan', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kabupaten Pati, 2019_Tenaga Kesehatan - Tenaga Kefarmasian': 'Kefarmasian', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kabupaten Pati, 2019_Tenaga Kesehatan - Tenaga Kesehatan Masyarakat': 'T.Kesehatan Masyarakat', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kabupaten Pati, 2019_Tenaga Kesehatan - Tenaga Kesehatan Lingkungan': 'T. Kesehatan Lingkungan', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kabupaten Pati, 2019_Tenaga Kesehatan - Tenaga Gizi': 'Tenaga Gizi', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kabupaten Pati, 2019_Jumlah Tenaga Medis': 'Tenaga Medis', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kabupaten Pati, 2019_Jumlah Tenaga Kesehatan Psikologi Klinis': 'Psikologi Klinis', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kabupaten Pati, 2019_Jumlah Tenaga Keterapian Fisik': 'Keterapian Fisik', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kabupaten Pati, 2019_Jumlah Tenaga Keteknisan Medis': 'Keteknisan Medis', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kabupaten Pati, 2019_Jumlah Tenaga Teknik Biomedika': 'Teknik Biomedika', });
lyr_PetaJumlahTenagaKesehatanMenurutKecamatandiKabupatenPati2019_1.set('fieldImages', {'fid': 'Hidden', 'KDCPUM': 'Hidden', 'WADMKC': 'TextEdit', 'idshp': 'Hidden', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kabupaten Pati, 2019_Kecamatan': 'Hidden', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kabupaten Pati, 2019_Tenaga Kesehatan - Dokter': 'TextEdit', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kabupaten Pati, 2019_Tenaga Kesehatan - Perawat': 'TextEdit', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kabupaten Pati, 2019_Tenaga Kesehatan - Bidan': 'TextEdit', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kabupaten Pati, 2019_Tenaga Kesehatan - Tenaga Kefarmasian': 'TextEdit', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kabupaten Pati, 2019_Tenaga Kesehatan - Tenaga Kesehatan Masyarakat': 'TextEdit', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kabupaten Pati, 2019_Tenaga Kesehatan - Tenaga Kesehatan Lingkungan': 'TextEdit', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kabupaten Pati, 2019_Tenaga Kesehatan - Tenaga Gizi': 'TextEdit', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kabupaten Pati, 2019_Jumlah Tenaga Medis': 'TextEdit', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kabupaten Pati, 2019_Jumlah Tenaga Kesehatan Psikologi Klinis': 'TextEdit', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kabupaten Pati, 2019_Jumlah Tenaga Keterapian Fisik': 'TextEdit', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kabupaten Pati, 2019_Jumlah Tenaga Keteknisan Medis': 'TextEdit', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kabupaten Pati, 2019_Jumlah Tenaga Teknik Biomedika': 'TextEdit', });
lyr_PetaJumlahTenagaKesehatanMenurutKecamatandiKabupatenPati2019_1.set('fieldLabels', {'WADMKC': 'inline label - always visible', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kabupaten Pati, 2019_Tenaga Kesehatan - Dokter': 'inline label - always visible', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kabupaten Pati, 2019_Tenaga Kesehatan - Perawat': 'inline label - always visible', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kabupaten Pati, 2019_Tenaga Kesehatan - Bidan': 'inline label - always visible', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kabupaten Pati, 2019_Tenaga Kesehatan - Tenaga Kefarmasian': 'inline label - always visible', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kabupaten Pati, 2019_Tenaga Kesehatan - Tenaga Kesehatan Masyarakat': 'inline label - always visible', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kabupaten Pati, 2019_Tenaga Kesehatan - Tenaga Kesehatan Lingkungan': 'inline label - always visible', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kabupaten Pati, 2019_Tenaga Kesehatan - Tenaga Gizi': 'inline label - always visible', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kabupaten Pati, 2019_Jumlah Tenaga Medis': 'inline label - always visible', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kabupaten Pati, 2019_Jumlah Tenaga Kesehatan Psikologi Klinis': 'inline label - always visible', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kabupaten Pati, 2019_Jumlah Tenaga Keterapian Fisik': 'inline label - always visible', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kabupaten Pati, 2019_Jumlah Tenaga Keteknisan Medis': 'inline label - visible with data', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kabupaten Pati, 2019_Jumlah Tenaga Teknik Biomedika': 'inline label - always visible', });
lyr_PetaJumlahTenagaKesehatanMenurutKecamatandiKabupatenPati2019_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});