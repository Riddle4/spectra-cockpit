import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { Domain, OfferStatus } from "@prisma/client"
import { searchCompetitorUrls } from "@/lib/market/search.service"
import { scrapePageText } from "@/lib/market/scraper.service"
import { analyzeMarketPage } from "@/lib/market/market-analyzer.service"

export async function POST() {
  const domains = [Domain.ANNIVERSAIRE, Domain.STAGE, Domain.COURS]

  for (const domain of domains) {
    const scan = await prisma.marketScan.create({
      data: {
        domain,
        region: "Suisse romande",
        status: "RUNNING",
      },
    })

    try {
      const results = await searchCompetitorUrls(domain)

      for (const result of results) {
        try {
          const text = await scrapePageText(result.link)

          const analyzed = await analyzeMarketPage({
          domain,
          title: result.title,
          url: result.link,
          text,
        })

          console.log("🔍 ANALYSE IA :", analyzed)

          if (!analyzed.isRelevant) continue

          if (!analyzed.competitorName || !analyzed.website || !analyzed.offer) continue


          const existingCompetitor = await prisma.competitor.findFirst({
  where: {
    website: analyzed.website,
  },
})

const competitor =
  existingCompetitor ??
  (await prisma.competitor.create({
    data: {
      name: analyzed.competitorName,
      website: analyzed.website,
      region: "Suisse romande",
    },
  }))

const existingOffer = await prisma.offer.findFirst({
  where: {
    competitorId: competitor.id,
    domain: analyzed.domain,
    sourceUrl: analyzed.offer.sourceUrl,
  },
})

const newStatus = OfferStatus.UNKNOWN
const newPrice = analyzed.offer.price

if (existingOffer) {
  const priceChanged =
    existingOffer.price !== null &&
    newPrice !== null &&
    existingOffer.price !== newPrice

  const statusChanged = existingOffer.status !== newStatus

  if (priceChanged || statusChanged) {
    await prisma.offerHistory.create({
      data: {
        offerId: existingOffer.id,
        price: existingOffer.price,
        status: existingOffer.status,
      },
    })

    await prisma.offer.update({
      where: {
        id: existingOffer.id,
      },
      data: {
        title: analyzed.offer.title,
        description: analyzed.offer.description,
        price: newPrice,
        currency: analyzed.offer.currency,
        duration: analyzed.offer.duration,
        location: analyzed.offer.location,
        status: newStatus,
        confidence: analyzed.offer.confidence,
        detectedAt: new Date(),
      },
    })

    await prisma.alert.create({
      data: {
        type: priceChanged ? "PRICE_CHANGE" : "STATUS_CHANGE",
        message: priceChanged
          ? `${competitor.name} a changé son prix : CHF ${existingOffer.price} → CHF ${newPrice}`
          : `${competitor.name} a changé le statut de son offre.`,
        domain: analyzed.domain,
        competitor: competitor.name,
      },
    })
  }

  continue
}

await prisma.offer.create({
  data: {
    competitorId: competitor.id,
    domain: analyzed.domain,
    title: analyzed.offer.title,
    description: analyzed.offer.description,
    price: newPrice,
    currency: analyzed.offer.currency,
    duration: analyzed.offer.duration,
    location: analyzed.offer.location,
    status: newStatus,
    sourceUrl: analyzed.offer.sourceUrl,
    confidence: analyzed.offer.confidence,
  },
})

await prisma.alert.create({
  data: {
    type: "NEW_OFFER",
    message: `Nouvelle offre détectée chez ${competitor.name}`,
    domain: analyzed.domain,
    competitor: competitor.name,
  },
})

          await prisma.extractedData.create({
            data: {
              marketScanId: scan.id,
              competitor: competitor.name,
              domain,
              rawContent: text.slice(0, 4000),
              parsedData: analyzed,
              confidence: analyzed.offer.confidence,
              sourceUrl: result.link,
            },
          })
        } catch (error) {
          console.error("Erreur analyse URL:", result.link, error)
        }
      }

      await prisma.marketScan.update({
        where: { id: scan.id },
        data: {
          status: "DONE",
          finishedAt: new Date(),
        },
      })
    } catch (error) {
      console.error("Erreur scan domaine:", domain, error)

      await prisma.marketScan.update({
        where: { id: scan.id },
        data: {
          status: "ERROR",
          finishedAt: new Date(),
        },
      })
    }
  }

  redirect("/")
}