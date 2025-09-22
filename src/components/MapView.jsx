import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import Drawer from "@mui/material/Drawer";
import Box from "@mui/material/Box";
import { generateMockItems } from "../utils/mockData";
import ItemCard from "./ItemCard";

function ChangeView({ center }) {
  const map = useMap();
  useEffect(() => {
    if (center) map.setView(center, 13);
  }, [center, map]);
  return null;
}


export default function MapView({ position }) {
  const [items, setItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // هر بار position تغییر کرد، 20 آیتم mock در شعاع 5km تولید کن
  useEffect(() => {
    if (position) {
      const m = generateMockItems(position, 20, 5000);
      setItems(m);
    }
  }, [position]);

  const handleMarkerClick = (item) => {
    setSelectedItem(item);
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
    setSelectedItem(null);
  };

  return (
    <Box sx={{ height: "100vh", width: "100vw", mt: 2 , zIndex:1 }} >
      <MapContainer center={position} zoom={13} style={{ height: "100%", width: "100%" }}>
        <ChangeView center={position} />
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />
        <Marker position={position}>
          <Popup>موقعیت تقریبی شما</Popup>
        </Marker>

        {items.map((it) => (
          <Marker
            key={it.id}
            position={[it.lat, it.lng]}
            eventHandlers={{ click: () => handleMarkerClick(it) }}
          >
            <Popup>
              <strong >{it.name}</strong>
              <br />
              <p
                style={{ cursor: "pointer", textAlign: "right" }}
              >
                {it.category}
              </p>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      <Drawer anchor="right" open={drawerOpen} onClose={closeDrawer}>
        <Box sx={{ width: { xs: "100vw", sm: 360 }, p: 2 }}>
          <ItemCard item={selectedItem} onClose={closeDrawer} />
        </Box>
      </Drawer>
    </Box>
  );
}
