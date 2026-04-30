import { Domain } from "@prisma/client"

type SearchResult = {
  title: string
  link: string
  snippet?: string
}

const queriesByDomain: Record<Domain, string[]> = {
  ANNIVERSAIRE: [
    "magicien anniversaire enfant Suisse romande",
    "animation magie anniversaire enfant Vaud Genève",
  ],
  STAGE: [
    "stage magie enfants vacances Vaud Genève",
    "atelier magie enfants vacances Suisse romande",
  ],
  COURS: [
    "cours magie enfants Lausanne Genève Vaud",
    "école de magie enfants Suisse romande",
  ],
}

export async function searchCompetitorUrls(domain: Domain) {
  const apiKey = process.env.SERPER_API_KEY

  if (!apiKey) {
    throw new Error("SERPER_API_KEY manquant dans .env")
  }

  const queries = queriesByDomain[domain]
  const results: SearchResult[] = []

  for (const q of queries) {
    const response = await fetch("https://google.serper.dev/search", {
      method: "POST",
      headers: {
        "X-API-KEY": apiKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        q,
        gl: "ch",
        hl: "fr",
        num: 5,
      }),
    })

    if (!response.ok) {
      throw new Error(`Erreur Serper: ${response.status}`)
    }

    const data = await response.json()
    results.push(...(data.organic ?? []))
  }

  const unique = new Map<string, SearchResult>()

  for (const result of results) {
    if (result.link && !unique.has(result.link)) {
      unique.set(result.link, result)
    }
  }

  return Array.from(unique.values())
}