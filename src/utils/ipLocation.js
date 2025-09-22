// IP Locating (CORS-friendly)
export async function fetchLocationByIP() {
  try {
    const res = await fetch("https://ipwho.is/");
    const data = await res.json();
    if (data && data.latitude && data.longitude) {
      return [data.latitude, data.longitude];
    }
    return null;
  } catch (err) {
    console.error("IP location error:", err);
    return null;
  }
}
