export default function MapComponent() {
  return new Promise((resolve) => {
    if (!navigator.geolocation) {
      console.warn("Geolocation not supported by your browser.");
      resolve(null);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const coords = [position.coords.latitude, position.coords.longitude];
        resolve(coords);
      },
      (error) => {
        console.error("Error getting GPS location:", error);
        resolve(null);
      },
      { enableHighAccuracy: true }
    );
  });
}
