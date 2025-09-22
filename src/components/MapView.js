import React, { useEffect, useRef, useState } from "react";
import { MapContainer, TileLayer, GeoJSON, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { loadGeoJSON } from "../services/dataService";

// fix default icon issues in some setups
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

export default function MapView({ onClose, claims }) {
  const [districts, setDistricts] = useState(null);
  const [forest, setForest] = useState(null);
  const [water, setWater] = useState(null);
  const [claimsGeo, setClaimsGeo] = useState(null);

  useEffect(() => {
    loadGeoJSON("/mp_districts.geojson").then(setDistricts).catch(()=>setDistricts(null));
    loadGeoJSON("/mp_forest.geojson").then(setForest).catch(()=>setForest(null));
    loadGeoJSON("/mp_water.geojson").then(setWater).catch(()=>setWater(null));
    loadGeoJSON("/mock_claims.geojson").then(setClaimsGeo).catch(()=>setClaimsGeo(null));
  }, []);

  const onEachFeatureDistrict = (feature, layer) => {
    if (feature.properties && feature.properties.district) {
      layer.bindPopup(`<b>District:</b> ${feature.properties.district}`);
    }
  };
  const onEachForest = (feature, layer) => {
    if (feature.properties && feature.properties.forest_area) {
      layer.bindPopup(`<b>Forest:</b> ${feature.properties.forest_area}`);
    }
  };
  const onEachWater = (feature, layer) => {
    if (feature.properties && feature.properties.water_body) {
      layer.bindPopup(`<b>Water Body:</b> ${feature.properties.water_body}`);
    }
  };

  // initial center roughly central India
  return (
    <div className="map-fullscreen">
      <div style={{position:"absolute", top:10, right:10, zIndex:1000}}>
        <button className="btn btn-danger" onClick={onClose}>Close Map</button>
      </div>
      <MapContainer center={[22.7, 78.0]} zoom={6} style={{height:"100%", width:"100%"}}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {districts && <GeoJSON data={districts} style={{color:"#000", weight:2, fillOpacity:0}} onEachFeature={onEachFeatureDistrict}/>}
        {forest && <GeoJSON data={forest} style={{color:"darkgreen", weight:1, fillOpacity:0.4}} onEachFeature={onEachForest}/>}
        {water && <GeoJSON data={water} style={{color:"aqua", weight:1, fillOpacity:0.3}} onEachFeature={onEachWater}/>}
        {/* claim points if present */}
        {claimsGeo && <GeoJSON data={claimsGeo} pointToLayer={(f, latlng) => L.marker(latlng)} onEachFeature={(f, layer) => {
          const p = f.properties;
          layer.bindPopup(`<b>${p.Claim_ID}</b><br/>${p.Claimant_Name}<br/>Status: ${p.Status}<br/>Area: ${p.Area_hectares} ha`);
        }} />}
      </MapContainer>
    </div>
  );
}
