import { HeadContent, Scripts, createRootRoute, Link, Outlet } from '@tanstack/react-router'
import { useState } from 'react'
import { Menu, X, MapPin, BarChart2, Layers, Users, Settings, Home } from 'lucide-react'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'SIGHC – Hodh El Chargui' },
      { name: 'description', content: 'Système d\'Information Géographique du Hodh El Chargui' },
    ],
    links: [
      { rel: 'stylesheet', href: 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css' },
    ],
  }),
  component: RootDocument,
})

const navLinks = [
  { to: '/', label: 'Tableau de bord', icon: Home },
  { to: '/carte', label: 'Carte interactive', icon: MapPin },
  { to: '/projets', label: 'Projets', icon: Layers },
  { to: '/secteurs', label: 'Secteurs', icon: BarChart2 },
  { to: '/partenaires', label: 'Partenaires', icon: Users },
  { to: '/admin', label: 'Administration', icon: Settings },
]

function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <nav className="bg-[#1a3c5e] text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#c9a227] flex items-center justify-center font-bold text-[#1a3c5e] text-sm">
              HC
            </div>
            <div>
              <div className="font-bold text-sm leading-tight">SIGHC</div>
              <div className="text-xs text-blue-200 leading-tight">Hodh El Chargui</div>
            </div>
          </div>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                className="flex items-center gap-1.5 px-3 py-2 rounded-md text-sm hover:bg-white/10 transition-colors"
                activeProps={{ className: 'bg-white/20 font-semibold' }}
              >
                <Icon size={15} />
                {label}
              </Link>
            ))}
          </div>

          {/* Mobile toggle */}
          <button className="md:hidden p-2 rounded" onClick={() => setOpen(!open)}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-white/10 px-4 pb-4">
          {navLinks.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 px-3 py-2.5 rounded-md text-sm hover:bg-white/10 transition-colors mt-1"
              activeProps={{ className: 'bg-white/20 font-semibold' }}
            >
              <Icon size={16} />
              {label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  )
}

function RootDocument({ children }: { children?: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <HeadContent />
      </head>
      <body className="bg-gray-50 min-h-screen">
        <Navbar />
        <main>
          <Outlet />
        </main>
        <footer className="bg-[#1a3c5e] text-white text-center py-4 mt-10 text-xs text-blue-200">
          © 2025 Cellule de Coordination et Suivi des Projets de Développement — Hodh El Chargui, Mauritanie
        </footer>
        <Scripts />
      </body>
    </html>
  )
}
