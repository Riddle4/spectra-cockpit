import "dotenv/config"
import { PrismaClient } from "@prisma/client"
import { Pool } from "pg"
import { PrismaPg } from "@prisma/adapter-pg"

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
})

const adapter = new PrismaPg(pool)

const prisma = new PrismaClient({
  adapter,
})

async function main() {
  await prisma.offerHistory.deleteMany()
  await prisma.offer.deleteMany()
  await prisma.competitor.deleteMany()

  await prisma.competitor.create({
    data: {
      name: "Magicien Lausanne",
      website: "https://magicien-lausanne.ch",
      region: "Lausanne",
      offers: {
        create: [
          {
            domain: "ANNIVERSAIRE",
            title: "Anniversaire magique à domicile",
            price: 390,
            currency: "CHF",
            duration: "1h",
            location: "Domicile",
            confidence: 0.9,
            status: "ACTIVE",
          },
        ],
      },
    },
  })

  await prisma.competitor.create({
    data: {
      name: "Ateliers Créatifs Vaud",
      website: "https://exemple-stage.ch",
      region: "Canton de Vaud",
      offers: {
        create: [
          {
            domain: "STAGE",
            title: "Stage vacances enfants",
            price: 320,
            currency: "CHF",
            duration: "5 jours",
            location: "Lausanne",
            confidence: 0.82,
            status: "ACTIVE",
          },
        ],
      },
    },
  })

  await prisma.competitor.create({
    data: {
      name: "École Artistique Romande",
      website: "https://exemple-cours.ch",
      region: "Suisse romande",
      offers: {
        create: [
          {
            domain: "COURS",
            title: "Cours hebdomadaire enfants",
            price: 600,
            currency: "CHF",
            duration: "Année scolaire",
            schedule: "Mercredi",
            location: "Morges",
            confidence: 0.78,
            status: "ACTIVE",
          },
        ],
      },
    },
  })

  console.log("Données de test créées.")
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect()
    await pool.end()
  })