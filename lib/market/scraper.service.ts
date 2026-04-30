export async function scrapePageText(url: string) {
  const response = await fetch(url, {
    headers: {
      "User-Agent": "Mozilla/5.0 MagicMarketCockpit/1.0",
    },
  })

  if (!response.ok) {
    throw new Error(`Impossible de lire ${url}: ${response.status}`)
  }

  const html = await response.text()

  const text = html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim()

  return text.slice(0, 12000)
}