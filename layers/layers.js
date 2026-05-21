var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Batas_Administrasi_1 = new ol.format.GeoJSON();
var features_Batas_Administrasi_1 = format_Batas_Administrasi_1.readFeatures(json_Batas_Administrasi_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Batas_Administrasi_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Batas_Administrasi_1.addFeatures(features_Batas_Administrasi_1);
var lyr_Batas_Administrasi_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Batas_Administrasi_1, 
                style: style_Batas_Administrasi_1,
                popuplayertitle: 'Batas_Administrasi',
                interactive: true,
                title: '<img src="styles/legend/Batas_Administrasi_1.png" /> Batas_Administrasi'
            });
var format_Penggunaan_Lahan_2 = new ol.format.GeoJSON();
var features_Penggunaan_Lahan_2 = format_Penggunaan_Lahan_2.readFeatures(json_Penggunaan_Lahan_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Penggunaan_Lahan_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Penggunaan_Lahan_2.addFeatures(features_Penggunaan_Lahan_2);
var lyr_Penggunaan_Lahan_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Penggunaan_Lahan_2, 
                style: style_Penggunaan_Lahan_2,
                popuplayertitle: 'Penggunaan_Lahan',
                interactive: true,
                title: '<img src="styles/legend/Penggunaan_Lahan_2.png" /> Penggunaan_Lahan'
            });
var format_Exploded_3 = new ol.format.GeoJSON();
var features_Exploded_3 = format_Exploded_3.readFeatures(json_Exploded_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Exploded_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Exploded_3.addFeatures(features_Exploded_3);
var lyr_Exploded_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Exploded_3, 
                style: style_Exploded_3,
                popuplayertitle: 'Exploded',
                interactive: true,
                title: '<img src="styles/legend/Exploded_3.png" /> Exploded'
            });
var format_Buffered800_4 = new ol.format.GeoJSON();
var features_Buffered800_4 = format_Buffered800_4.readFeatures(json_Buffered800_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Buffered800_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Buffered800_4.addFeatures(features_Buffered800_4);
var lyr_Buffered800_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Buffered800_4, 
                style: style_Buffered800_4,
                popuplayertitle: 'Buffered 800',
                interactive: true,
                title: '<img src="styles/legend/Buffered800_4.png" /> Buffered 800'
            });
var format_Servicearea400mlines_5 = new ol.format.GeoJSON();
var features_Servicearea400mlines_5 = format_Servicearea400mlines_5.readFeatures(json_Servicearea400mlines_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Servicearea400mlines_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Servicearea400mlines_5.addFeatures(features_Servicearea400mlines_5);
var lyr_Servicearea400mlines_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Servicearea400mlines_5, 
                style: style_Servicearea400mlines_5,
                popuplayertitle: 'Service area 400m (lines)',
                interactive: true,
                title: '<img src="styles/legend/Servicearea400mlines_5.png" /> Service area 400m (lines)'
            });
var format_Buffered400_6 = new ol.format.GeoJSON();
var features_Buffered400_6 = format_Buffered400_6.readFeatures(json_Buffered400_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Buffered400_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Buffered400_6.addFeatures(features_Buffered400_6);
var lyr_Buffered400_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Buffered400_6, 
                style: style_Buffered400_6,
                popuplayertitle: 'Buffered 400',
                interactive: true,
                title: '<img src="styles/legend/Buffered400_6.png" /> Buffered 400'
            });
var format_AreaPerumahanFixedgeometriesIntersect800SA_7 = new ol.format.GeoJSON();
var features_AreaPerumahanFixedgeometriesIntersect800SA_7 = format_AreaPerumahanFixedgeometriesIntersect800SA_7.readFeatures(json_AreaPerumahanFixedgeometriesIntersect800SA_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AreaPerumahanFixedgeometriesIntersect800SA_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AreaPerumahanFixedgeometriesIntersect800SA_7.addFeatures(features_AreaPerumahanFixedgeometriesIntersect800SA_7);
var lyr_AreaPerumahanFixedgeometriesIntersect800SA_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AreaPerumahanFixedgeometriesIntersect800SA_7, 
                style: style_AreaPerumahanFixedgeometriesIntersect800SA_7,
                popuplayertitle: 'Area Perumahan Fixed geometries Intersect 800SA',
                interactive: true,
                title: '<img src="styles/legend/AreaPerumahanFixedgeometriesIntersect800SA_7.png" /> Area Perumahan Fixed geometries Intersect 800SA'
            });
var format_AreaKomersialIntersect400SA_8 = new ol.format.GeoJSON();
var features_AreaKomersialIntersect400SA_8 = format_AreaKomersialIntersect400SA_8.readFeatures(json_AreaKomersialIntersect400SA_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AreaKomersialIntersect400SA_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AreaKomersialIntersect400SA_8.addFeatures(features_AreaKomersialIntersect400SA_8);
var lyr_AreaKomersialIntersect400SA_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AreaKomersialIntersect400SA_8, 
                style: style_AreaKomersialIntersect400SA_8,
                popuplayertitle: 'Area Komersial Intersect 400SA',
                interactive: true,
                title: '<img src="styles/legend/AreaKomersialIntersect400SA_8.png" /> Area Komersial Intersect 400SA'
            });
var format_AreaPublikIntersect400SAFIX_9 = new ol.format.GeoJSON();
var features_AreaPublikIntersect400SAFIX_9 = format_AreaPublikIntersect400SAFIX_9.readFeatures(json_AreaPublikIntersect400SAFIX_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AreaPublikIntersect400SAFIX_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AreaPublikIntersect400SAFIX_9.addFeatures(features_AreaPublikIntersect400SAFIX_9);
var lyr_AreaPublikIntersect400SAFIX_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AreaPublikIntersect400SAFIX_9, 
                style: style_AreaPublikIntersect400SAFIX_9,
                popuplayertitle: 'Area Publik Intersect 400SA FIX',
                interactive: true,
                title: '<img src="styles/legend/AreaPublikIntersect400SAFIX_9.png" /> Area Publik Intersect 400SA FIX'
            });
var format_JalanSnappedFixed_10 = new ol.format.GeoJSON();
var features_JalanSnappedFixed_10 = format_JalanSnappedFixed_10.readFeatures(json_JalanSnappedFixed_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanSnappedFixed_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanSnappedFixed_10.addFeatures(features_JalanSnappedFixed_10);
var lyr_JalanSnappedFixed_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanSnappedFixed_10, 
                style: style_JalanSnappedFixed_10,
                popuplayertitle: 'Jalan Snapped Fixed',
                interactive: true,
                title: '<img src="styles/legend/JalanSnappedFixed_10.png" /> Jalan Snapped Fixed'
            });
var format_Halte_11 = new ol.format.GeoJSON();
var features_Halte_11 = format_Halte_11.readFeatures(json_Halte_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Halte_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Halte_11.addFeatures(features_Halte_11);
cluster_Halte_11 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_Halte_11
});
var lyr_Halte_11 = new ol.layer.Vector({
                declutter: false,
                source:cluster_Halte_11, 
                style: style_Halte_11,
                popuplayertitle: 'Halte',
                interactive: true,
                title: '<img src="styles/legend/Halte_11.png" /> Halte'
            });

lyr_OSMStandard_0.setVisible(true);lyr_Batas_Administrasi_1.setVisible(true);lyr_Penggunaan_Lahan_2.setVisible(true);lyr_Exploded_3.setVisible(true);lyr_Buffered800_4.setVisible(true);lyr_Servicearea400mlines_5.setVisible(true);lyr_Buffered400_6.setVisible(true);lyr_AreaPerumahanFixedgeometriesIntersect800SA_7.setVisible(true);lyr_AreaKomersialIntersect400SA_8.setVisible(true);lyr_AreaPublikIntersect400SAFIX_9.setVisible(true);lyr_JalanSnappedFixed_10.setVisible(true);lyr_Halte_11.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_Batas_Administrasi_1,lyr_Penggunaan_Lahan_2,lyr_Exploded_3,lyr_Buffered800_4,lyr_Servicearea400mlines_5,lyr_Buffered400_6,lyr_AreaPerumahanFixedgeometriesIntersect800SA_7,lyr_AreaKomersialIntersect400SA_8,lyr_AreaPublikIntersect400SAFIX_9,lyr_JalanSnappedFixed_10,lyr_Halte_11];
lyr_Batas_Administrasi_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'WADMKD': 'WADMKD', 'WADMKC': 'WADMKC', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'SUMBER': 'SUMBER', 'LUASHA': 'LUASHA', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'Luas M2': 'Luas M2', });
lyr_Penggunaan_Lahan_2.set('fieldAliases', {'NAMZON': 'NAMZON', });
lyr_Exploded_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'ORDE01': 'ORDE01', 'ORDE02': 'ORDE02', 'ORDE03': 'ORDE03', 'ORDE04': 'ORDE04', 'JNSRSR': 'JNSRSR', 'STSJRN': 'STSJRN', 'WADMPR': 'WADMPR', 'WADMKK': 'WADMKK', 'REMARK': 'REMARK', 'SBDATA': 'SBDATA', 'SHAPE_Leng': 'SHAPE_Leng', 'Shape_Le_1': 'Shape_Le_1', });
lyr_Buffered800_4.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Name': 'Name', 'REMARK': 'REMARK', 'type': 'type', 'start': 'start', });
lyr_Servicearea400mlines_5.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Name': 'Name', 'REMARK': 'REMARK', 'type': 'type', 'start': 'start', });
lyr_Buffered400_6.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Name': 'Name', 'REMARK': 'REMARK', 'type': 'type', 'start': 'start', });
lyr_AreaPerumahanFixedgeometriesIntersect800SA_7.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Name': 'Name', 'REMARK': 'REMARK', 'type': 'type', 'start': 'start', 'NAMZON': 'NAMZON', 'Luas': 'Luas', });
lyr_AreaKomersialIntersect400SA_8.set('fieldAliases', {'NAMZON': 'NAMZON', 'OBJECTID': 'OBJECTID', 'Name': 'Name', 'REMARK': 'REMARK', 'type': 'type', 'start': 'start', 'Luas': 'Luas', });
lyr_AreaPublikIntersect400SAFIX_9.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Name': 'Name', 'REMARK': 'REMARK', 'type': 'type', 'start': 'start', 'NAMZON': 'NAMZON', 'Luas': 'Luas', });
lyr_JalanSnappedFixed_10.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'ORDE01': 'ORDE01', 'ORDE02': 'ORDE02', 'ORDE03': 'ORDE03', 'ORDE04': 'ORDE04', 'JNSRSR': 'JNSRSR', 'STSJRN': 'STSJRN', 'WADMPR': 'WADMPR', 'WADMKK': 'WADMKK', 'REMARK': 'REMARK', 'SBDATA': 'SBDATA', 'SHAPE_Leng': 'SHAPE_Leng', 'Shape_Le_1': 'Shape_Le_1', });
lyr_Halte_11.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Name': 'Name', 'REMARK': 'REMARK', 'Details': 'Details', 'Foto': 'Foto', });
lyr_Batas_Administrasi_1.set('fieldImages', {'OBJECTID': '', 'WADMKD': '', 'WADMKC': '', 'WADMKK': '', 'WADMPR': '', 'SUMBER': '', 'LUASHA': '', 'Shape_Leng': '', 'Shape_Area': '', 'Luas M2': '', });
lyr_Penggunaan_Lahan_2.set('fieldImages', {'NAMZON': '', });
lyr_Exploded_3.set('fieldImages', {'OBJECTID': '', 'NAMOBJ': '', 'ORDE01': '', 'ORDE02': '', 'ORDE03': '', 'ORDE04': '', 'JNSRSR': '', 'STSJRN': '', 'WADMPR': '', 'WADMKK': '', 'REMARK': '', 'SBDATA': '', 'SHAPE_Leng': '', 'Shape_Le_1': '', });
lyr_Buffered800_4.set('fieldImages', {'OBJECTID': '', 'Name': '', 'REMARK': '', 'type': '', 'start': '', });
lyr_Servicearea400mlines_5.set('fieldImages', {'OBJECTID': 'TextEdit', 'Name': 'TextEdit', 'REMARK': 'TextEdit', 'type': 'TextEdit', 'start': 'TextEdit', });
lyr_Buffered400_6.set('fieldImages', {'OBJECTID': 'TextEdit', 'Name': 'TextEdit', 'REMARK': 'TextEdit', 'type': 'TextEdit', 'start': 'TextEdit', });
lyr_AreaPerumahanFixedgeometriesIntersect800SA_7.set('fieldImages', {'OBJECTID': '', 'Name': '', 'REMARK': '', 'type': '', 'start': '', 'NAMZON': '', 'Luas': '', });
lyr_AreaKomersialIntersect400SA_8.set('fieldImages', {'NAMZON': '', 'OBJECTID': '', 'Name': '', 'REMARK': '', 'type': '', 'start': '', 'Luas': '', });
lyr_AreaPublikIntersect400SAFIX_9.set('fieldImages', {'OBJECTID': '', 'Name': '', 'REMARK': '', 'type': '', 'start': '', 'NAMZON': '', 'Luas': '', });
lyr_JalanSnappedFixed_10.set('fieldImages', {'fid': '', 'OBJECTID': '', 'NAMOBJ': '', 'ORDE01': '', 'ORDE02': '', 'ORDE03': '', 'ORDE04': '', 'JNSRSR': '', 'STSJRN': '', 'WADMPR': '', 'WADMKK': '', 'REMARK': '', 'SBDATA': '', 'SHAPE_Leng': '', 'Shape_Le_1': '', });
lyr_Halte_11.set('fieldImages', {'OBJECTID': 'TextEdit', 'Name': 'TextEdit', 'REMARK': 'TextEdit', 'Details': 'TextEdit', 'Foto': 'ExternalResource', });
lyr_Batas_Administrasi_1.set('fieldLabels', {'OBJECTID': 'no label', 'WADMKD': 'no label', 'WADMKC': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'SUMBER': 'no label', 'LUASHA': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'Luas M2': 'no label', });
lyr_Penggunaan_Lahan_2.set('fieldLabels', {'NAMZON': 'no label', });
lyr_Exploded_3.set('fieldLabels', {'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'ORDE01': 'no label', 'ORDE02': 'no label', 'ORDE03': 'no label', 'ORDE04': 'no label', 'JNSRSR': 'no label', 'STSJRN': 'no label', 'WADMPR': 'no label', 'WADMKK': 'no label', 'REMARK': 'no label', 'SBDATA': 'no label', 'SHAPE_Leng': 'no label', 'Shape_Le_1': 'no label', });
lyr_Buffered800_4.set('fieldLabels', {'OBJECTID': 'no label', 'Name': 'no label', 'REMARK': 'no label', 'type': 'no label', 'start': 'no label', });
lyr_Servicearea400mlines_5.set('fieldLabels', {'OBJECTID': 'no label', 'Name': 'no label', 'REMARK': 'no label', 'type': 'no label', 'start': 'no label', });
lyr_Buffered400_6.set('fieldLabels', {'OBJECTID': 'no label', 'Name': 'no label', 'REMARK': 'no label', 'type': 'no label', 'start': 'no label', });
lyr_AreaPerumahanFixedgeometriesIntersect800SA_7.set('fieldLabels', {'OBJECTID': 'no label', 'Name': 'no label', 'REMARK': 'no label', 'type': 'no label', 'start': 'no label', 'NAMZON': 'no label', 'Luas': 'no label', });
lyr_AreaKomersialIntersect400SA_8.set('fieldLabels', {'NAMZON': 'no label', 'OBJECTID': 'no label', 'Name': 'no label', 'REMARK': 'no label', 'type': 'no label', 'start': 'no label', 'Luas': 'no label', });
lyr_AreaPublikIntersect400SAFIX_9.set('fieldLabels', {'OBJECTID': 'no label', 'Name': 'no label', 'REMARK': 'no label', 'type': 'no label', 'start': 'no label', 'NAMZON': 'no label', 'Luas': 'no label', });
lyr_JalanSnappedFixed_10.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'ORDE01': 'no label', 'ORDE02': 'no label', 'ORDE03': 'no label', 'ORDE04': 'no label', 'JNSRSR': 'no label', 'STSJRN': 'no label', 'WADMPR': 'no label', 'WADMKK': 'no label', 'REMARK': 'no label', 'SBDATA': 'no label', 'SHAPE_Leng': 'no label', 'Shape_Le_1': 'no label', });
lyr_Halte_11.set('fieldLabels', {'OBJECTID': 'no label', 'Name': 'no label', 'REMARK': 'no label', 'Details': 'no label', 'Foto': 'no label', });
lyr_Halte_11.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});