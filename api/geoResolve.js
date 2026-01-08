import fetch from "node-fetch";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { url } = req.query;
  if (!url) return res.status(400).json({ error: "No URL provided" });

  try {
    const response = await fetch(url, { redirect: "follow" });
    const finalURL = response.url;

    let lat, lng;

    // Try @lat,lng
    let match = finalURL.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
    if (match) {
      lat = parseFloat(match[1]);
      lng = parseFloat(match[2]);
    }

    // Try !3dLAT!4dLNG
    if (!lat || !lng) {
      match = finalURL.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/);
      if (match) {
        lat = parseFloat(match[1]);
        lng = parseFloat(match[2]);
      }
    }

    if (!lat || !lng) {
      return res.status(400).json({ error: "Could not extract coordinates" });
    }

    res.json({ lat, lng, resolvedUrl: finalURL });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
