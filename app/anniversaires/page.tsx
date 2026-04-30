import { prisma } from "@/lib/prisma"

export default async function AnniversairesPage() {

  const competitors = await prisma.competitor.findMany({
  where: {
    offers: {
      some: {
        domain: "ANNIVERSAIRE",
      },
    },
  },
  include: {
    offers: {
      where: {
        domain: "ANNIVERSAIRE",
      },
    },
  },
  orderBy: {
    createdAt: "desc",
  },
})

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(0,153,255,0.22),transparent_32%),radial-gradient(circle_at_top_right,rgba(90,80,255,0.18),transparent_34%),linear-gradient(180deg,#050914_0%,#070b16_55%,#04070d_100%)] text-[#f8fbff]">
      <div className="mx-auto w-[min(1380px,calc(100%-68px))] py-9">
        <div className="mb-7 flex items-start justify-between gap-5">
          <div>
            <h1 className="text-4xl font-black tracking-[-0.06em]">
              Anniversaires
            </h1>
            <div className="mt-2 text-sm text-[#91a2bd]">
              Analyse concurrentielle des anniversaires enfants
            </div>
          </div>

          <div className="rounded-full border border-sky-300/25 bg-sky-300/10 px-4 py-2.5 text-sm font-extrabold text-sky-200">
            🎂 Domaine actif
          </div>
        </div>

        <section className="mb-7 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-[22px] border border-white/10 bg-white/[0.055] p-5 shadow-[0_18px_50px_rgba(0,0,0,0.22)]">
            <div className="text-sm font-bold text-[#91a2bd]">Concurrents détectés</div>
            <div className="mt-2 text-3xl font-black">{competitors.length}</div>
          </div>

          <div className="rounded-[22px] border border-white/10 bg-white/[0.055] p-5">
            <div className="text-sm font-bold text-[#91a2bd]">Score marché</div>
            <div className="mt-2 text-3xl font-black">--</div>
          </div>

          <div className="rounded-[22px] border border-white/10 bg-white/[0.055] p-5">
            <div className="text-sm font-bold text-[#91a2bd]">Alertes</div>
            <div className="mt-2 text-3xl font-black">--</div>
          </div>
        </section>

        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-black tracking-[-0.04em]">
            Concurrents
          </h2>
          <span className="text-sm text-[#91a2bd]">
            Données issues de la base
          </span>
        </div>

        {competitors.length === 0 ? (
          <div className="rounded-[22px] border border-white/10 bg-white/[0.055] p-7 text-[#b7c4d8]">
            Aucun concurrent trouvé pour le moment.
          </div>
        ) : (
          <div className="space-y-4">
            {competitors.map((c) => (
  <div
    key={c.id}
    className="rounded-[24px] border border-white/10 bg-white/[0.06] p-6"
  >
    <div className="text-2xl font-black">
      {c.name}
    </div>

    <div className="text-sm text-[#91a2bd]">
      {c.website || "Site non détecté"}
    </div>

    <div className="text-sm text-[#91a2bd]">
      {c.region || "Région inconnue"}
    </div>

    {/* 👇 ICI : affichage des offres */}
    {c.offers.length > 0 && (
      <div className="mt-4 space-y-2">
        {c.offers.map((offer) => (
          <div
            key={offer.id}
            className="rounded-2xl border border-white/10 bg-black/20 p-4"
          >
            <div className="font-bold">
              {offer.title || "Offre sans titre"}
            </div>

            <div className="text-sm text-[#91a2bd]">
              {offer.price ? `CHF ${offer.price}` : "Prix non détecté"}
              {offer.duration ? ` · ${offer.duration}` : ""}
            </div>

            <div className="text-sm text-[#91a2bd]">
              {offer.location || "Lieu non détecté"}
            </div>

            {offer.sourceUrl && (
              <a
                href={offer.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 block text-sm text-sky-400 underline hover:text-sky-300 break-all"
              >
                Voir la source
              </a>
            )}

            {offer.confidence && (
              <div className="text-xs text-[#70caff]">
                Confiance : {Math.round(offer.confidence * 100)}%
              </div>
            )}
          </div>
        ))}
      </div>
    )}
  </div>
))}
          </div>
        )}
      </div>
    </main>
  )
}