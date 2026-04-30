import Link from "next/link"
import Image from "next/image"
import { prisma } from "@/lib/prisma"

export default async function DashboardPage() {
  const alerts = await prisma.alert.findMany({
    orderBy: {
      createdAt: "desc",
    },
    take: 5,
  })

  const unreadAlertsCount = await prisma.alert.count({
    where: {
      isRead: false,
    },
  })

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(0,153,255,0.22),transparent_32%),radial-gradient(circle_at_top_right,rgba(90,80,255,0.18),transparent_34%),linear-gradient(180deg,#050914_0%,#070b16_55%,#04070d_100%)] text-[#f8fbff]">
      <div className="mx-auto w-[min(1380px,calc(100%-68px))] py-9">
        <div className="mb-7 flex items-start justify-between gap-5">
          <div>
            <h1 className="m-0 text-4xl font-black tracking-[-0.06em]">
              Radar Marché
            </h1>
            <div className="mt-2 text-sm text-[#91a2bd]">
              Cockpit de veille concurrentielle pour animateur magicien
            </div>
          </div>

          <div className="whitespace-nowrap rounded-full border border-emerald-300/25 bg-emerald-300/10 px-4 py-2.5 text-sm font-extrabold text-emerald-200 shadow-[0_0_28px_rgba(40,255,170,0.08)]">
            ● Veille active
          </div>
        </div>

        <section className="relative mb-7 grid grid-cols-1 items-center gap-8 overflow-hidden rounded-[30px] border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.095),rgba(255,255,255,0.035)),radial-gradient(circle_at_left,rgba(0,153,255,0.16),transparent_38%)] p-8 shadow-[0_28px_90px_rgba(0,0,0,0.38)] lg:grid-cols-[210px_1fr_330px]">
          
          {/* IMAGE SPECTRA */}
          <div className="flex h-[190px] w-[190px] items-center justify-center rounded-full border border-sky-300/50 bg-[#081120] shadow-[0_0_60px_rgba(0,153,255,0.55),inset_0_0_30px_rgba(255,255,255,0.05)] overflow-hidden">
            <Image
              src="/Spectra.png"
              alt="SPECTRA"
              width={160}
              height={160}
              className="object-contain"
              priority
            />
          </div>

          <div>
            <h2 className="m-0 text-5xl font-black tracking-[-0.07em]">
              SPECTRA
            </h2>
            <div className="mt-1 text-xs font-black uppercase tracking-[0.18em] text-[#70caff]">
              Agent de veille concurrentielle
            </div>
            <div className="mt-5 text-2xl font-bold text-[#e1ecff]">
              Il observe. Il analyse. Il anticipe.
            </div>
            <p className="mt-3 max-w-2xl leading-7 text-[#99a9c0]">
              SPECTRA surveille les offres concurrentes en Suisse romande,
              extrait les informations clés et transforme les données publiques
              en décisions stratégiques.
            </p>

            <form action="/api/analyze" method="POST" className="mt-6">
              <button
                type="submit"
                className="rounded-full border border-sky-300/40 bg-sky-400/15 px-6 py-3 text-sm font-black text-sky-100 shadow-[0_0_35px_rgba(56,189,248,0.18)] transition hover:bg-sky-400/25"
              >
                Lancer une analyse automatique
              </button>
            </form>
          </div>

          <div className="grid gap-3">
            <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
              <strong className="block text-3xl tracking-[-0.04em]">3</strong>
              <span className="text-sm text-[#91a2bd]">Domaines suivis</span>
            </div>

            <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
              <strong className="block text-3xl tracking-[-0.04em]">
                {unreadAlertsCount}
              </strong>
              <span className="text-sm text-[#91a2bd]">
                Alertes non lues
              </span>
            </div>

            <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
              <strong className="block text-3xl tracking-[-0.04em]">24/7</strong>
              <span className="text-sm text-[#91a2bd]">
                Surveillance marché
              </span>
            </div>
          </div>
        </section>

        <section className="mb-7 grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            ["Anniversaires", "/anniversaires"],
            ["Stages", "/stages"],
            ["Cours de magie", "/cours"],
          ].map(([title, href]) => (
            <Link
              key={title}
              href={href}
              className="rounded-[22px] border border-white/10 bg-white/[0.055] p-5 shadow-[0_18px_50px_rgba(0,0,0,0.22)] transition hover:bg-white/[0.08]"
            >
              <div className="text-sm font-bold text-[#91a2bd]">
                {title}
              </div>
              <div className="mt-2 text-3xl font-black tracking-[-0.05em]">
                --
              </div>
              <div className="mt-1 text-sm text-[#91a2bd]">
                Score compétitivité
              </div>
            </Link>
          ))}
        </section>

        <div className="mb-4 flex items-center justify-between">
          <h2 className="m-0 text-xl font-black tracking-[-0.04em]">
            Alertes marché
          </h2>

          <Link
            href="/alertes"
            className="text-sm font-bold text-sky-300 underline hover:text-sky-200"
          >
            Voir toutes les alertes
          </Link>
        </div>

        <div className="rounded-[22px] border border-white/10 bg-white/[0.055] p-7">
          {alerts.length === 0 ? (
            <div className="text-[#b7c4d8]">
              Aucune alerte pour le moment. SPECTRA est prêt à scanner le marché.
            </div>
          ) : (
            <div className="space-y-3">
              {alerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`rounded-2xl border p-4 ${
                    alert.isRead
                      ? "border-white/10 bg-black/20"
                      : "border-amber-300/25 bg-amber-300/10"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-sm font-black text-sky-200">
                        {alert.type}
                      </div>

                      <div className="mt-1 text-[#d8e6ff]">
                        {alert.message}
                      </div>

                      <div className="mt-2 text-xs text-[#91a2bd]">
                        {alert.domain}
                        {alert.competitor
                          ? ` · ${alert.competitor}`
                          : ""}
                        {alert.isRead ? " · Lu" : " · Non lu"}
                      </div>
                    </div>

                    <div className="whitespace-nowrap text-xs text-[#91a2bd]">
                      {alert.createdAt.toLocaleDateString("fr-CH")}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  )
}