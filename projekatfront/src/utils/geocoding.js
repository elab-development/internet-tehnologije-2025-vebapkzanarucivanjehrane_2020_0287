
export async function getCoordinates(lokacija) {
  try {
    const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(lokacija)}&format=json`;

    const response = await fetch(url);
    const data = await response.json();

    if (!data || !Array.isArray(data) || data.length === 0)
      return null;

    return {
      lat: parseFloat(data[0].lat),
      lon: parseFloat(data[0].lon),
    };
  } catch (error) {
    console.error("Geocoding greška za:", lokacija, error);
    return null;
  }
}