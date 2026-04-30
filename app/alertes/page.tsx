import { prisma } from "@/lib/prisma"

export default async function AlertesPage() {
  const alerts = await prisma.alert.findMany({
    orderBy: {
      createdAt: "desc",
    },
  })

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(0,153,255,0.22),transparent_32%),linear-gradient(180deg,#050914_0%,#070b16_55%,#04070d_100%)] text-[#f8fbff]">
      <div className="mx-auto w-[min(1380px,calc(100%-68px))] py-9">
        <div className="mb-7 flex items-start justify-between gap-5">
          <div>
            <h1 className="text-4xl font-black tracking-[-0.06em]">
              Alertes marché
            </h1>
            <div className="mt-2 text-sm text-[#91a2bd]">
              Historique des signaux détectés par Market Scout
            </div>
          </div>

          <div className="rounded-full border border-amber-300/25 bg-amber-300/10 px-4 py-2.5 text-sm font-extrabold text-amber-200">
            ⚠️ {alerts.length} alertes
          </div>
        </div>

        {alerts.length === 0 ? (
          <div className="rounded-[22px] border border-white/10 bg-white/[0.055] p-7 text-[#b7c4d8]">
            Aucune alerte détectée pour le moment.
          </div>
        ) : (
          <div className="space-y-4">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className={`rounded-[24px] border p-6 ${
                  alert.isRead
                    ? "border-white/10 bg-white/[0.04]"
                    : "border-amber-300/25 bg-amber-300/10"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-sm font-black uppercase tracking-[0.14em] text-sky-200">
                      {alert.type}
                    </div>

                    <div className="mt-2 text-lg font-bold text-[#f8fbff]">
                      {alert.message}
                    </div>

                    <div className="mt-3 text-sm text-[#91a2bd]">
                      {alert.domain}
                      {alert.competitor ? ` · ${alert.competitor}` : ""}
                    </div>
                  </div>

                  <div className="text-right text-xs text-[#91a2bd]">
                    <div>{alert.createdAt.toLocaleDateString("fr-CH")}</div>
                    <div className="mt-1">
                      {alert.isRead ? "Lu" : "Non lu"}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}