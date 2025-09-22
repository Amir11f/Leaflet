import React from "react";
import Button from "@mui/material/Button";
import MyLocationIcon from "@mui/icons-material/MyLocation";
import Tooltip from "@mui/material/Tooltip";
import  MapComponent  from "../utils/gpsLocation";


export default function LocationButton({ setPosition, fetchIPFallback }) {
 const handleGetLocation = async () => {
  // Try GPS first
  const gpsPos = await MapComponent();
  console.log(gpsPos)

  if (gpsPos) {
    setPosition(gpsPos);
  } else {
    // fallback to IP
    try {
      const ipPos = await fetchIPFallback();
      if (ipPos) setPosition(ipPos);
      else alert("Location not found via GPS or IP.");
    } catch (err) {
      console.error("IP fallback error:", err);
      alert("Location not found via GPS or IP.");
    }
  }
};

  return (
    // <Tooltip title="یافتن موقعیت شما با GPS → درصورت‌خطا IP">
      <Button
        variant="contained"
        startIcon={<MyLocationIcon />}
        onClick={handleGetLocation}
        sx={{ bgcolor: "primary.main", width: "200px", height: "40px" , zIndex:10, margin:0 , padding:0}}
      >
        موقعیت من
      </Button>
    // </Tooltip>
  );
}
