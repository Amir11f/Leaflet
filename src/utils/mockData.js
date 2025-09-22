export function randomPointWithinRadius([lat, lng], radiusMeters) {
  const r = radiusMeters / 1000; // km
  const distance = Math.sqrt(Math.random()) * r; //  توزیع یکنواخت
  const bearing = Math.random() * 2 * Math.PI;

  const deltaLat = (distance * Math.cos(bearing)) / 110.574;
  const deltaLng =
    (distance * Math.sin(bearing)) / (111.320 * Math.cos((lat * Math.PI) / 180));

  return [lat + deltaLat, lng + deltaLng];
}

export function generateMockItems(center, count = 20, radiusMeters = 5000) {
  const categories = ["کافی‌شاپ", "رستوران", "فروشگاه", "آرت گالری", "مجتمع تجاری"];
  const items = [];
  for (let i = 0; i < count; i++) {
    const coords = randomPointWithinRadius(center, radiusMeters);
    items.push({
      id: `item-${i + 1}`,
      name: `مکان نمونه ${i + 1}`,
      category: categories[i % categories.length],
      short: `توضیحات کوتاه برای مکان ${i + 1}`,
      address: `آدرس فرضی ${i + 1}`,
      lat: coords[0],
      lng: coords[1],
    });
  }
  return items;
}
