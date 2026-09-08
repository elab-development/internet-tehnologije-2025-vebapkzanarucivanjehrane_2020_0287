export async function getCoordinates(lokacija) {
  try {
    const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(lokacija)}&format=json`;
    const response = await fetch(url);
    const data = await response.json();
    if (data === null || data === undefined || data.length === 0) return null;
    return { lat: parseFloat(data[0].lat), lon: parseFloat(data[0].lon) };
  } catch (error) {
    console.error("Geocoding greska:", error);
    return null;
  }
}