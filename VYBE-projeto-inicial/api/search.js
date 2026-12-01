export default async function handler(req, res) {
  // Vercel serverless endpoint: keeps the external catalog request server-side.
  res.setHeader("Cache-Control", "s-maxage=300, stale-while-revalidate=600");
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Método não permitido." });
  }
  const q = typeof req.query.q === "string" ? req.query.q.trim() : "";
  if (!q) return res.status(400).json({ error: "Informe um termo de busca." });
  if (q.length > 120) return res.status(400).json({ error: "Busca muito longa." });
  try {
    const url = new URL("https://itunes.apple.com/search");
    url.searchParams.set("term", q);
    url.searchParams.set("media", "music");
    url.searchParams.set("entity", "song");
    url.searchParams.set("limit", "30");
    url.searchParams.set("country", "BR");
    const response = await fetch(url, { headers: { "Accept": "application/json" } });
    if (!response.ok) throw new Error(`Catálogo respondeu HTTP ${response.status}`);
    const payload = await response.json();
    const results = (payload.results || []).map(item => ({
      trackId: item.trackId,
      trackName: item.trackName,
      artistName: item.artistName,
      collectionName: item.collectionName,
      artworkUrl100: item.artworkUrl100,
      previewUrl: item.previewUrl || null,
      trackViewUrl: item.trackViewUrl || null
    }));
    return res.status(200).json({ resultCount: results.length, results });
  } catch (error) {
    console.error("VYBE catalog error:", error);
    return res.status(502).json({ error: "Não foi possível consultar o catálogo externo agora." });
  }
}