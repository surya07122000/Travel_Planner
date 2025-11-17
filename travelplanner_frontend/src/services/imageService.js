// src/services/imageService.js
import axios from "axios";

const API = process.env.REACT_APP_API_URL || "";

/**
 * Returns an image URL for the given destination based ONLY
 * on your own backend trips & uploaded trip images.
 *
 * 1. Search trips by destination
 * 2. Pick the first matching trip
 * 3. Build encoded image URL: /trip-images/<destination>/<tripId>.jpg
 * 4. Return fallback if not found
 *
 * No HEAD requests. No CORS issues. Minimal & safe.
 */
export async function getDestinationImage(destination) {
  try {
    // Search backend for trips with matching destination
    const res = await axios.get(`${API}/api/trips/search`, {
      params: { q: destination },
      withCredentials: true // keep as true so it works with your auth setup
    });

    const list = res.data;

    if (!list || list.length === 0) {
      return "https://picsum.photos/800/600"; // fallback
    }

    // Use the first matching trip
    const trip = list[0];
    const tripId = trip.tripId || trip.id;

    // Encode folder name (handles spaces, commas, special chars)
    const folder = encodeURIComponent(
      String(trip.destination || destination).toLowerCase().trim()
    );

    // Construct the final image URL served by your backend
    const imageUrl = `${API}/trip-images/${folder}/${tripId}.jpg`;

    // return without HEAD check (avoids 401)
    return imageUrl;

  } catch (err) {
    return "https://picsum.photos/800/600"; // final fallback
  }
}
