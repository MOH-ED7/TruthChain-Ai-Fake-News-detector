import { env } from "../config/env.js";

function parseJsonFromText(text) {
  const fenced = text.match(/```json\s*([\s\S]*?)\s*```/i);
  const raw = fenced ? fenced[1] : text;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function fallbackClaimAnalysis(articleText) {
  const snippet = articleText.replace(/\s+/g, " ").trim().slice(0, 120);
  const lower = articleText.toLowerCase();

  const redFlags = [
    "leaked memo",
    "not officially confirmed",
    "anonymous",
    "rumor",
    "unverified",
    "social media",
    "shocking",
    "miracle",
    "secret",
    "urgent",
    "exposed",
  ].filter((p) => lower.includes(p));

  const credibilitySignals = [
    "official statement",
    "court filing",
    "reuters",
    "associated press",
    "ap news",
    "bbc",
    "peer-reviewed",
  ].filter((p) => lower.includes(p));

  let plausibility = 55;
  plausibility -= redFlags.length * 8;
  plausibility += credibilitySignals.length * 7;
  plausibility = Math.max(10, Math.min(90, plausibility));

  return {
    headline: snippet || "Untitled Claim",
    mainClaim: snippet || "No clear claim extracted",
    claimConsistency: plausibility,
    reasoning: [
      "Fallback claim extraction used because live Gemini response was unavailable.",
      `Red flags detected: ${redFlags.length ? redFlags.join(", ") : "none"}.`,
      `Credibility signals detected: ${credibilitySignals.length ? credibilitySignals.join(", ") : "none"}.`,
    ],
    analysisMode: "fallback",
  };
}

export async function extractClaimWithGemini(articleText) {
  const prompt = `Analyze the following news article and return ONLY valid JSON:
{
  "headline": string,
  "mainClaim": string,
  "claimConsistency": number,
  "reasoning": string[]
}
Rules:
- claimConsistency is 0-100 and measures internal plausibility/consistency only.
- Do NOT award points for sophisticated tone or jargon unless specific sources/journals are verified in the text.
- Do NOT provide fake/real final verdict.
- reasoning should have 3-6 concise points.
Context:
- Use the current system date at analysis time. Some chaotic real-world events may be ongoing; do not mark them as disjointed solely due to complexity.

Article:\n${articleText}`;

  const models = ["gemini-2.5-flash", "gemini-flash-latest", "gemini-2.0-flash"];

  try {
    let lastStatus = "no-response";

    for (const model of models) {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${env.geminiApiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: 0.1,
            },
          }),
        }
      );

      if (!response.ok) {
        if (response.status === 429) {
          return {
            ...fallbackClaimAnalysis(articleText),
            reasoning: [
              "Gemini API rate limit reached (429).",
              "Switched to local heuristic claim extraction.",
              "Retry later for full model-based reasoning.",
            ],
          };
        }

        lastStatus = `HTTP ${response.status} (${model})`;
        continue;
      }

      const data = await response.json();
      const text =
        data?.candidates?.[0]?.content?.parts
          ?.map((part) => part.text)
          .join("\n") || "";

      const parsed = parseJsonFromText(text);
      if (!parsed) {
        lastStatus = `Parse failure (${model})`;
        continue;
      }

      return {
        headline: parsed.headline || articleText.replace(/\s+/g, " ").trim().slice(0, 120),
        mainClaim: parsed.mainClaim || articleText.replace(/\s+/g, " ").trim().slice(0, 220),
        claimConsistency: Math.max(0, Math.min(100, Number(parsed.claimConsistency) || 50)),
        reasoning: Array.isArray(parsed.reasoning) ? parsed.reasoning.slice(0, 6) : [],
        analysisMode: "gemini",
      };
    }

    return {
      ...fallbackClaimAnalysis(articleText),
      reasoning: [
        `Gemini unavailable: ${lastStatus}`,
        "Switched to local heuristic claim extraction.",
        "Verification score may be less precise than live Gemini mode.",
      ],
    };
  } catch {
    return {
      ...fallbackClaimAnalysis(articleText),
      reasoning: [
        "Gemini network failure detected.",
        "Switched to local heuristic claim extraction.",
        "Verification score may be less precise than live Gemini mode.",
      ],
    };
  }
}
