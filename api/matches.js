
export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  try {
    const response = await fetch(
      "https://sportscore.com/api/widget/matches/?sport=cricket&limit=50",
      {
        headers: {
          Accept: "application/json"
        },
        cache: "no-store"
      }
    );

    if (!response.ok) {
      return res.status(response.status).json({
        error: "SportScore API request failed"
      });
    }

    const data = await response.json();

    const matches = (data.matches || []).map(m => ({
      ...m,
      name: m.competition || "Cricket Match",
      teams: [m.home, m.away].filter(Boolean).join(" vs "),
      team1: m.home || "",
      team2: m.away || "",
      score: [
        m.home_score_text || m.home_score,
        m.away_score_text || m.away_score
      ].filter(v => v !== null && v !== undefined && v !== "").join(" / "),
      status: m.status_text || m.status || "",
      result: m.result_text || "",
      date: m.time || "",
      venue: m.country || ""
    }));

    return res.status(200).json({
      count: matches.length,
      matches
    });

  } catch (error) {
    return res.status(500).json({
      error: "Cricket API request failed",
      details: error.message
    });
  }
}
