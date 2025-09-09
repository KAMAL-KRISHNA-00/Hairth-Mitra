
'use client';

import React from 'react';
import { GoogleMap, useJsApiLoader, Marker } from '@react-google-maps/api';

const containerStyle = {
  width: '100%',
  height: '200px',
  borderRadius: '0.5rem',
};

const center = {
  lat: 9.9312,
  lng: 76.2673
};

function Map() {
  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || ''
  });

  return isLoaded ? (
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={center}
        zoom={12}
        options={{
          streetViewControl: false,
          mapTypeControl: false,
          fullscreenControl: false,
          styles: [
            {
              "featureType": "poi",
              "stylers": [
                { "visibility": "off" }
              ]
            },
            {
                "featureType": "transit",
                "stylers": [
                  { "visibility": "off" }
                ]
            }
          ]
        }}
      >
        <Marker position={center} />
      </GoogleMap>
  ) : <div style={containerStyle} className="bg-muted animate-pulse" />;
}

export default React.memo(Map);
