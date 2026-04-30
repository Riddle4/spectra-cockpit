import OpenAI from "openai"
import { Domain } from "@prisma/client"

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function analyzeMarketPage(input: {
  domain: Domain
  title: string
  url: string
  text: string
}) {
  const prompt = `
Tu es un expert en analyse de marché.

Analyse la page suivante et détermine si elle contient une offre commerciale réelle.

DOMAINE CIBLE : ${input.domain}

RÈGLES :
- Ignore les blogs, articles, pages sans offre
- Ne retourne QUE du JSON valide
- Si aucune offre pertinente → isRelevant = false

EXTRAIS :
- isRelevant (boolean)
- domain (ANNIVERSAIRE | STAGE | COURS)
- title
- price (number ou null)
- currency (CHF si détecté)
- duration
- location
- ageMin
- ageMax
- description
- confidence (0 → 1)

PAGE :
${input.text.slice(0, 8000)}
`

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    temperature: 0.2,
    messages: [
      {
        role: "system",
        content: "Tu réponds uniquement en JSON.",
      },
      {
        role: "user",
        content: prompt,
      },
    ],
  })

  const content = response.choices[0].message.content || "{}"

  try {
    const parsed = JSON.parse(content)

    return {
      competitorName: input.title,
      website: input.url,
      domain: parsed.domain || input.domain,
      offer: {
        title: parsed.title,
        description: parsed.description,
        price: parsed.price,
        currency: parsed.currency,
        duration: parsed.duration,
        location: parsed.location,
        confidence: parsed.confidence ?? 0.5,
        ageMin: parsed.ageMin,
        ageMax: parsed.ageMax,
        sourceUrl: input.url,
      },
      isRelevant: parsed.isRelevant,
    }
  } catch (e) {
    console.error("Erreur parsing IA:", content)
    return {
      isRelevant: false,
    }
  }
}