const HIGH_TRUST = [
  "reuters.com",
  "apnews.com",
  "bbc.com",
  "nytimes.com",
  "washingtonpost.com",
  "wsj.com",
  "ft.com",
  "npr.org",
  "pbs.org",
  "theguardian.com",
  "aljazeera.com",
  "economist.com",
  "bloomberg.com",
  "cnbc.com",
  "abcnews.go.com",
  "cbsnews.com",
  "nbcnews.com",
  "cnn.com",
  "usatoday.com",
  "time.com",
];

const MEDIUM_TRUST = [
  "newsweek.com",
  "axios.com",
  "politico.com",
  "thehill.com",
  "independent.co.uk",
  "sky.com",
  "dw.com",
  "scmp.com",
  "stripes.com",
  "forbes.com",
  "businessinsider.com",
];

const LOW_TRUST = [
  "beforeitsnews.com",
  "naturalnews.com",
  "infowars.com",
  "theonion.com",
];

function normalizeDomain(domain) {
  return domain.replace(/^www\./, "").toLowerCase();
}

function matchesDomain(target, listItem) {
  return target === listItem || target.endsWith(`.${listItem}`);
}

export function getSourceCredibility(domain) {
  const clean = normalizeDomain(domain || "");

  if (!clean) {
    return { level: "UNKNOWN", score: 30 };
  }

  if (HIGH_TRUST.some((d) => matchesDomain(clean, d))) {
    return { level: "HIGH", score: 92 };
  }

  if (MEDIUM_TRUST.some((d) => matchesDomain(clean, d))) {
    return { level: "MEDIUM", score: 70 };
  }

  if (LOW_TRUST.some((d) => matchesDomain(clean, d))) {
    return { level: "LOW", score: 25 };
  }

  return { level: "UNKNOWN", score: 35 };
}

export function isReputableDomain(domain) {
  const clean = normalizeDomain(domain || "");
  return HIGH_TRUST.some((d) => matchesDomain(clean, d)) || MEDIUM_TRUST.some((d) => matchesDomain(clean, d));
}
