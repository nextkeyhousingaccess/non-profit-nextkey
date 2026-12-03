export function shelterSurveyUrl(value = process.env.SHELTER_SURVEY_URL): string | null {
  const match = value?.trim().match(/^https:\/\/docs\.google\.com\/forms\/d\/e\/([A-Za-z0-9_-]+)\/viewform\/?(?:[?#].*)?$/)
  return match ? `https://docs.google.com/forms/d/e/${match[1]}/viewform` : null
}
