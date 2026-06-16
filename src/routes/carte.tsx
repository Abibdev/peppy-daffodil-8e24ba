import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'
import { MapPin, Filter } from 'lucide-react'

export const Route = createFileRoute('/carte')({ component: CartePage })

const SECTOR_LABELS: Record<string, string> = {
  energie: 'Énergie', agriculture: 'Agriculture', elevage: 'Élevage',
  sante: 'Santé', education: 'Éducation', emploi: 'Emploi',
  hydraulique: 'Hydraulique', environnement: 'Environnement', justice: 'Justice',
}
const SECTOR_COLORS: Record<string, string> = {
  energie: '#f59e0b', agriculture: '#10b981', elevage: '#84cc16',
  sante: '#ef4444', education: '#3b82f6', emploi: '#8b5cf6',
  hydraulique: '#06b6d4', environnement: '#14b8a6', justice: '#f97316',
}

function CartePage() {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<any>(null)
  const markersRef = useRef<any[]>([])
  const [projects, setProjects] = useState<any[]>([])
  const [sector, setSector] = useState('tous')
  const [status, setStatus] = useState('tous')

  useEffect(() => {
    fetch('/api/projects').then(r => r.json()).then(setProjects)
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined' || !mapRef.current) return
    if (mapInstanceRef.current) return

    import('leaflet').then(L => {
      const map = L.default.map(mapRef.current!, {
        center: [16.5, -7.2],
        zoom: 7,
      })
      L.default.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
      }).addTo(map)
      mapInstanceRef.current = map
    })
  }, [])

  useEffect(() => {
    if (!mapInstanceRef.current || !projects.length) return
    import('leaflet').then(L => {
      markersRef.current.forEach(m => m.remove())
      markersRef.current = []

      const filtered = projects.filter(p => {
        if (sector !== 'tous' && p.sector !== sector) return false
        if (status !== 'tous' && p.status !== status) return false
        return p.latitude && p.longitude
      })

      filtered.forEach(p => {
        const color = SECTOR_COLORS[p.sector] || '#6b7280'
        const icon = L.default.divIcon({
          className: '',
          html: `<div style="background:${color};width:20px;height:20px;border-radius:50%;border:3px solid white;box-shadow:0 2px 6px rgba(0,0,0,0.3)"></div>`,
          iconAnchor: [10, 10],
        })
        const marker = L.default.marker([p.latitude, p.longitude], { icon })
          .bindPopup(`
            <div style="min-width:200px">
              <div style="font-weight:bold;margin-bottom:4px">${p.name}</div>
              <div style="font-size:12px;color:#555;margin-bottom:6px">${p.department} · ${SECTOR_LABELS[p.sector] || p.sector}</div>
              <div style="font-size:12px;margin-bottom:3px"><b>Budget:</b> ${p.budget?.toLocaleString()} USD</div>
              <div style="font-size:12px;margin-bottom:3px"><b>Bénéficiaires:</b> ${p.beneficiaries?.toLocaleString()}</div>
              <div style="font-size:12px"><b>Statut:</b> <span style="color:${p.status === 'termine' ? '#10b981' : p.status === 'en_cours' ? '#3b82f6' : '#f59e0b'}">${p.status === 'termine' ? 'Terminé' : p.status === 'en_cours' ? 'En cours' : 'Planifié'}</span></div>
            </div>
          `)
          .addTo(mapInstanceRef.current)
        markersRef.current.push(marker)
      })
    })
  }, [projects, sector, status])

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <MapPin className="text-blue-600" size={24} />
          Carte interactive des projets
        </h1>
        <div className="flex items-center gap-3">
          <Filter size={16} className="text-gray-500" />
          <select
            value={sector}
            onChange={e => setSector(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm bg-white"
          >
            <option value="tous">Tous les secteurs</option>
            {Object.entries(SECTOR_LABELS).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </select>
          <select
            value={status}
            onChange={e => setStatus(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm bg-white"
          >
            <option value="tous">Tous les statuts</option>
            <option value="en_cours">En cours</option>
            <option value="termine">Terminé</option>
            <option value="planifie">Planifié</option>
          </select>
        </div>
      </div>

      {/* Legend */}
      <div className="bg-white rounded-xl shadow-sm p-4 mb-4 flex flex-wrap gap-3">
        {Object.entries(SECTOR_COLORS).map(([k, color]) => (
          <button
            key={k}
            onClick={() => setSector(sector === k ? 'tous' : k)}
            className={`flex items-center gap-1.5 text-xs px-2 py-1 rounded-full border transition-all ${sector === k ? 'border-gray-400 bg-gray-100 font-semibold' : 'border-gray-200'}`}
          >
            <span className="w-2.5 h-2.5 rounded-full" style={{ background: color }} />
            {SECTOR_LABELS[k]}
          </button>
        ))}
      </div>

      <div
        ref={mapRef}
        className="w-full h-[540px] rounded-xl shadow-sm border border-gray-200 z-0"
        style={{ position: 'relative' }}
      />

      <p className="text-xs text-gray-400 mt-2 text-center">
        Cliquez sur un marqueur pour afficher les détails du projet. La carte couvre la région du Hodh El Chargui, Mauritanie.
      </p>
    </div>
  )
}
