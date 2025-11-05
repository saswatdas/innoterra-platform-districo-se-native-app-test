import * as React from 'react';
import MapView, { Marker } from 'react-native-maps'


const MultiMarkerMapView = (props) => {
  const {initialLatitude, initialLongitude, markerArray} = props;
  return (
    <MapView style={{flex: 1, marginVertical: 15}}
        initialRegion={{
            latitude: 12.990442,//initialLatitude,
            longitude: 77.584343//initialLongitude,
        }}>
        {
            markerArray && markerArray.length > 0 && markerArray.map((markerObj, index) => (
                <Marker
                    key={index}
                    coordinate={markerObj}
                    title={markerObj.title}
                />
            ))
        }
    </MapView>
  );
};

export default MultiMarkerMapView;