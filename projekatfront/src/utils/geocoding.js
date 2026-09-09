export async function getCoordinates(lokacija) {
  try {
    const base = process.env.REACT_APP_API_URL || "http://localhost:8000/api";
    const response = await fetch(base + "/geocode?q=" + encodeURIComponent(lokacija));
    const data = await response.json();
    if (data === null || data === undefined || data.length === 0) return null;
    return { lat: parseFloat(data[0].lat), lon: parseFloat(data[0].lon) };
  } catch (error) {
    return null;
  }
}