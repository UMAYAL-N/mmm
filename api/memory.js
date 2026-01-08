import { createClient } from "@supabase/supabase-js";
import fetch from "node-fetch";

const supabase = createClient(
  process.env.VITE_SUPABASE_URL,
  process.env.VITE_SUPABASE_ANON_KEY
);

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const {
      userId,
      title,
      memoryStory,
      geoTag,
      maploc,
      cultureTag,
      coreMemory,
      foodTag,
      storyPlace,
      emotion,
      placeType,
      isPublic,
      images
    } = req.body;

    let lat = null, lng = null;

    if (maploc) {
      const geoRes = await fetch(
        `${req.headers.origin}/api/geoResolve?url=${encodeURIComponent(maploc)}`
      );
      const geoData = await geoRes.json();
      lat = geoData.lat;
      lng = geoData.lng;
    }

    const { data, error } = await supabase
      .from("memories")
      .insert([{
        user_id: userId,
        title,
        memory_story: memoryStory,
        geo_tag: geoTag,
        maploc,
        culture_tag: cultureTag,
        core_memory: coreMemory,
        food_tag: foodTag,
        story_place: storyPlace,
        emotion,
        place_type: placeType,
        is_public: !!isPublic,
        images: images || [],
        lat,
        lng
      }])
      .select()
      .single();

    if (error) throw error;

    res.status(200).json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
}
import { createClient } from "@supabase/supabase-js";
import fetch from "node-fetch";

const supabase = createClient(
  process.env.VITE_SUPABASE_URL,
  process.env.VITE_SUPABASE_ANON_KEY
);

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const {
      userId,
      title,
      memoryStory,
      geoTag,
      maploc,
      cultureTag,
      coreMemory,
      foodTag,
      storyPlace,
      emotion,
      placeType,
      isPublic,
      images
    } = req.body;

    let lat = null, lng = null;

    if (maploc) {
      const geoRes = await fetch(
        `${req.headers.origin}/api/geoResolve?url=${encodeURIComponent(maploc)}`
      );
      const geoData = await geoRes.json();
      lat = geoData.lat;
      lng = geoData.lng;
    }

    const { data, error } = await supabase
      .from("memories")
      .insert([{
        user_id: userId,
        title,
        memory_story: memoryStory,
        geo_tag: geoTag,
        maploc,
        culture_tag: cultureTag,
        core_memory: coreMemory,
        food_tag: foodTag,
        story_place: storyPlace,
        emotion,
        place_type: placeType,
        is_public: !!isPublic,
        images: images || [],
        lat,
        lng
      }])
      .select()
      .single();

    if (error) throw error;

    res.status(200).json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
}
