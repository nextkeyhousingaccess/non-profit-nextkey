export function shelterSurveyUrl(value = process.env.SHELTER_SURVEY_URL): URL | null {
  if (!value) return null
  try {
    const url = new URL(value)
    if (
      url.origin !== "https://docs.google.com" ||
      url.username ||
      url.password ||
      !/^\/forms\/d\/e\/[A-Za-z0-9_-]+\/viewform\/?$/.test(url.pathname)
    ) return null
    return new URL(url.pathname, url.origin)
  } catch {
    return null
  }
}
