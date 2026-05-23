import { useState, useRef, useEffect } from 'react';
import mapboxgl, { NavigationControl } from "mapbox-gl"; // eslint-disable-line import/no-webpack-loader-syntax

import styles from './Map.module.css';
import "mapbox-gl/dist/mapbox-gl.css";

export const Map = (props) => {

  mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN;
  const { lat, lng } = props.center;

  const mapContainer = useRef(null);
  const map = useRef(null);
  const [viewPort, setViewPort] = useState({
    latitude: lat,
    longitude: lng,
    zoom: 16,
  })

  useEffect(() => {
    if (map.current) return; // initialize map only once
    map.current = new mapboxgl.Map({
      container: mapContainer.current,//it adds the map to the mentioned div 
      style: 'mapbox://styles/mapbox/navigation-night-v1',
      center: [viewPort.longitude, viewPort.latitude],
      zoom: viewPort.zoom
    });

    // Create a new NavigationControl
    const navControl = new NavigationControl();

    // Add the NavigationControl to the map
    map.current.addControl(navControl);

    // Adds a Maker to the location in the map
    const marker = new mapboxgl.Marker({
      color: "#ff0000",
    }).setLngLat([viewPort.longitude, viewPort.latitude]).addTo(map.current);
  }, []);

  return (<div ref={mapContainer} className={styles.map} />);
};
