var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_GoogleSatellite_1 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_gemo_2 = new ol.format.GeoJSON();
var features_gemo_2 = format_gemo_2.readFeatures(json_gemo_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_gemo_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_gemo_2.addFeatures(features_gemo_2);
var lyr_gemo_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_gemo_2, 
                style: style_gemo_2,
                popuplayertitle: 'gemo',
                interactive: false,
    title: 'gemo<br />\
    <img src="styles/legend/gemo_2_0.png" /> Lower Plateau (Lateritic) - Dissected<br />\
    <img src="styles/legend/gemo_2_1.png" /> Piedmont Zone<br />\
    <img src="styles/legend/gemo_2_2.png" /> Residual Mount<br />\
    <img src="styles/legend/gemo_2_3.png" /> Valley Fill<br />\
    <img src="styles/legend/gemo_2_4.png" /> Water Body<br />\
    <img src="styles/legend/gemo_2_5.png" /> <br />' });

lyr_OSMStandard_0.setVisible(true);lyr_GoogleSatellite_1.setVisible(true);lyr_gemo_2.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_GoogleSatellite_1,lyr_gemo_2];
lyr_gemo_2.set('fieldAliases', {'fid': 'fid', 'NAME': 'NAME', 'TYPE1': 'TYPE1', 'TYPE2': 'TYPE2', });
lyr_gemo_2.set('fieldImages', {'fid': 'TextEdit', 'NAME': 'TextEdit', 'TYPE1': 'TextEdit', 'TYPE2': 'TextEdit', });
lyr_gemo_2.set('fieldLabels', {'fid': 'no label', 'NAME': 'no label', 'TYPE1': 'no label', 'TYPE2': 'no label', });
lyr_gemo_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});