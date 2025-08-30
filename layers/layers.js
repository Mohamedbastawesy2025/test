var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var lyr_19012500_1 = new ol.layer.Image({
        opacity: 1,
        
    title: '1901-2500<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/19012500_1.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [3460784.204342, 3561303.927713, 3462688.165490, 3563178.076717]
        })
    });
var lyr_clipped2_2 = new ol.layer.Image({
        opacity: 1,
        
    title: 'clipped2<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/clipped2_2.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [3461500.928634, 3561643.252455, 3463288.509839, 3562870.767944]
        })
    });
var format_Wells1932_3 = new ol.format.GeoJSON();
var features_Wells1932_3 = format_Wells1932_3.readFeatures(json_Wells1932_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Wells1932_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Wells1932_3.addFeatures(features_Wells1932_3);
var lyr_Wells1932_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Wells1932_3, 
                style: style_Wells1932_3,
                popuplayertitle: 'Wells1932',
                interactive: true,
                title: '<img src="styles/legend/Wells1932_3.png" /> Wells1932'
            });
var format_urban1901_4 = new ol.format.GeoJSON();
var features_urban1901_4 = format_urban1901_4.readFeatures(json_urban1901_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_urban1901_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_urban1901_4.addFeatures(features_urban1901_4);
var lyr_urban1901_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_urban1901_4, 
                style: style_urban1901_4,
                popuplayertitle: 'urban-1901',
                interactive: true,
                title: '<img src="styles/legend/urban1901_4.png" /> urban-1901'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_19012500_1.setVisible(true);lyr_clipped2_2.setVisible(true);lyr_Wells1932_3.setVisible(true);lyr_urban1901_4.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_19012500_1,lyr_clipped2_2,lyr_Wells1932_3,lyr_urban1901_4];
lyr_Wells1932_3.set('fieldAliases', {'Id': 'Id', 'basin': 'basin', 'parcel_num': 'parcel_num', });
lyr_urban1901_4.set('fieldAliases', {'Id': 'Id', });
lyr_Wells1932_3.set('fieldImages', {'Id': 'Range', 'basin': 'TextEdit', 'parcel_num': 'TextEdit', });
lyr_urban1901_4.set('fieldImages', {'Id': '', });
lyr_Wells1932_3.set('fieldLabels', {'Id': 'inline label - visible with data', 'basin': 'header label - visible with data', 'parcel_num': 'no label', });
lyr_urban1901_4.set('fieldLabels', {'Id': 'inline label - visible with data', });
lyr_urban1901_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});