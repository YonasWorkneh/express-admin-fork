/** Resolve coordinates to a place name using OpenStreetMap Nominatim. */
export const reverseGeocode = async (lat: string, lng: string): Promise<string> => {
  try {
    const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&addressdetails=1`;
    const response = await fetch(url, { headers: { Accept: "application/json" } });
    if (!response.ok) return "Unknown";
    const data = await response.json();
    if (data?.display_name) return data.display_name;
    if (data?.address) {
      return Object.values(data.address).filter(Boolean).join(", ");
    }
    return `(${lat}, ${lng})`;
  } catch {
    return "Unknown";
  }
};
