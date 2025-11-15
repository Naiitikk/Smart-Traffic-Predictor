import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Polyline } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import axios from "axios";

/*
Assumes backend at BACKEND_URL,
set via environment variable at build (or hardcode for local).
*/

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:8000";

export default function MapView(){
  const [routeCoords, setRouteCoords] = useState([]);
  const [wsMsg, setWsMsg] = useState(null);

  // fake coordinates map (in production use node coordinates from backend)
  const coords = { A:[12.97,77.59], B:[12.971,77.60], C:[12.975,77.605] };

  useEffect(() => {
    // Request initial route for demo
    axios.post(`${BACKEND_URL}/api/predict-route`, {
      source: "A",
      target: "C",
      time_hour: new Date().getHours()
    }).then(res => {
      if(res.data.route){
        setRouteCoords(res.data.route.map(n => coords[n] || [0,0]));
      }
    }).catch(e=>{
      console.error("route request failed", e);
    });

    // websocket
    const wsProto = window.location.protocol === "https:" ? "wss" : "ws";
    // default to backend host unless VITE_WS_URL set
    const rawWs = import.meta.env.VITE_WS_URL || `${wsProto}://localhost:8000/ws/traffic`;
    const ws = new WebSocket(rawWs);
    ws.onopen = () => console.log("ws open", rawWs);
    ws.onmessage = (ev) => {
      setWsMsg(ev.data);
      console.log("ws message", ev.data);
      // you can parse JSON and update overlays here
    };
    ws.onclose = ()=>console.log("ws closed");
    return ()=>ws.close();
  }, []);

  return (
    <div style={{height: "calc(100vh - 60px)"}}>
      <MapContainer center={[12.97,77.59]} zoom={13} style={{height: "100%"}}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {routeCoords.length>0 && <Polyline positions={routeCoords} />}
      </MapContainer>
      <div className="ws-panel">
        <strong>Live:</strong> {wsMsg || "No messages yet"}
      </div>
    </div>
  );
}
