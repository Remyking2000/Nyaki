import React, { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const service = "https://server.arcgisonline.com/ArcGIS/rest/services";
const attribution =
  '<a href="https://www.arcgis.com/home/item.html?id=50c23e4987a44de4ab163e1baeab4a46">Imagery © Esri, Vantor, Earthstar Geographics and GIS User Community</a>';
const labelAttribution =
  'Labels © Esri, HERE, Garmin, <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>';

export default function StoreMap({ pin }) {
  const container = useRef(null);
  const { latitude, longitude } = pin;

  useEffect(() => {
    const centre = [latitude, longitude];
    const element = container.current;
    const map = L.map(element, {
      scrollWheelZoom: false,
      minZoom: 12,
      maxZoom: 19,
      maxBounds: [
        [-1.5, 36.55],
        [-1.04, 37.1],
      ],
    }).setView(centre, element.clientWidth < 600 ? 17 : 18);
    L.tileLayer(service + "/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
      attribution,
      maxNativeZoom: 18,
    }).addTo(map);
    L.tileLayer(
      service + "/Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}",
      {
        attribution: labelAttribution,
        maxNativeZoom: 19,
      },
    ).addTo(map);
    L.tileLayer(
      service +
        "/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}",
      {
        attribution: labelAttribution,
        maxNativeZoom: 19,
      },
    ).addTo(map);
    L.marker(centre, {
      title: "Laces N Heels",
      alt: "Laces N Heels store location",
      icon: L.divIcon({
        className: "store-map-pin",
        iconSize: [24, 24],
        iconAnchor: [12, 24],
      }),
    })
      .bindTooltip("Laces N Heels", {
        permanent: true,
        direction: "top",
        offset: [0, -29],
        className: "store-map-label",
      })
      .addTo(map);

    const resize = new ResizeObserver(() => map.invalidateSize({ pan: false }));
    resize.observe(element);
    return () => {
      resize.disconnect();
      map.remove();
    };
  }, [latitude, longitude]);

  return (
    <div
      className="store-map"
      ref={container}
      role="region"
      aria-label="Satellite map of Laces N Heels on Muindi Mbingu Street, Nairobi"
    />
  );
}
