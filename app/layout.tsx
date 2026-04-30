import "./globals.css"
import Link from "next/link"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body className="bg-[#050914] text-white">
        <div className="flex min-h-screen">

          {/* SIDEBAR */}
          <aside className="w-64 border-r border-white/10 bg-black/30 p-5">
            <h2 className="mb-6 text-xl font-black tracking-tight">
              🧠 Cockpit IA
            </h2>

            <nav className="flex flex-col gap-3 text-sm">

              <Link href="/" className="opacity-80 hover:opacity-100">
                🏠 Synthèse
              </Link>

              <Link href="/anniversaires" className="opacity-80 hover:opacity-100">
                🎂 Anniversaires
              </Link>

              <Link href="/stages" className="opacity-80 hover:opacity-100">
                🏕️ Stages
              </Link>

              <Link href="/cours" className="opacity-80 hover:opacity-100">
                🎩 Cours de magie
              </Link>

              <div className="mt-4 border-t border-white/10 pt-4 text-xs text-gray-400">
                Analyse automatique
              </div>

              <Link href="#" className="opacity-80 hover:opacity-100">
                🚨 Alertes
              </Link>

              <Link href="#" className="opacity-80 hover:opacity-100">
                📊 Historique
              </Link>

            </nav>
          </aside>

          {/* CONTENU */}
          <main className="flex-1">
            {children}
          </main>

        </div>
      </body>
    </html>
  )
}