import { useEffect, useState } from "react";
import MapView from "./components/MapView";
import LocationButton from "./components/LocationButton";
import { fetchLocationByIP } from "./utils/ipLocation";
import "./config/leafLetIcons"; // fix leaflet icons globally
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import "./App.css";

export default function App() {
  const [position, setPosition] = useState([31.902782, 52.496366]);

  useEffect(() => {
    (async () => {
      const ipPos = await fetchLocationByIP();
      if (ipPos) setPosition(ipPos);
    })
  }, []);

  return (
    <div>
      <Container maxWidth="3xl" style={{ padding: 0 , margin:0 ,height:'100vh'}}>
        <Box sx={{ display: "flex", justifyContent: "flex-end", position: "absolute", top: 20, right: 20, zIndex: 10000 }}>
          <LocationButton setPosition={setPosition} fetchIPFallback={fetchLocationByIP} />
        </Box>

        <MapView position={position} style={{ height: '100vh' }} />
      </Container>
    </div>
  );
}
