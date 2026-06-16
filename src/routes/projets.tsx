import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { Layers, Search, Download, Filter } from 'lucide-react'

export const Route = createFileRoute('/projets')({ component: ProjetsPage })

const SECTOR_LABELS: Record<string, string> = {
  energie: 'Énergie', agriculture: 'Agriculture', elevage: 'Élevage',
  sante: 'Santé', education: 'Éducation', emploi: 'Emploi',
  hydraulique: 'Hydraulique', environnement: 'Environnement', justice: 'Justice',
}
const SECTOR_COLORS: Record<string, string> = {
  energie: 'bg-amber-100 text-amber-700', agriculture: 'bg-emerald-100 text-emerald-700',
  elevage: 'bg-lime-100 text-lime-700', sante: 'bg-red-100 text-red-700',
  education: 'bg-blue-100 text-blue-700', emploi: 'bg-violet-100 text-violet-700',
  hydraulique: 'bg-cyan-100 text-cyan-700', environnement: 'bg-teal-100 text-teal-700',
  justice: 'bg-orange-100 text-orange-700',
}

function exportCSV(projects: any[]) {
  const headers = ['Nom', 'Secteur', 'Département', 'Statut', 'Budget (USD)', 'Dépensé (USD)', 'Bénéficiaires', 'Partenaire', 'Début', 'Fin']
  const rows = projects.map(p => [
    p.name, SECTOR_LABELS[p.sector] || p.sector, p.department,
    p.status === 'termine' ? 'Terminé' : p.status === 'en_cours' ? 'En cours' : 'Planifié',
    p.budget, p.budgetSpent, p.beneficiaries, p.partner, p.startDate || '', p.endDate || ''
  ])
  const csv = [headers, ...rows].map(r => r.map(String).map(v => `"${v.replace(/"/g, '""')}"`).join(',')).join('\n')
  const blob = new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a'); a.href = url; a.download = 'projets-hc.csv'; a.click()
  URL.revokeObjectURL(url)
}

function ProjetsPage() {
  const [projects, setProjects] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [sector, setSector] = useState('tous')
  const [status, setStatus] = useState('tous')
  const [department, setDepartment] = useState('tous')
  const [selected, setSelected] = useState<any>(null)

  useEffect(() => {
    fetch('/api/projects').then(r => r.json()).then(data => { setProjects(data); setLoading(false) })
  }, [])

  const departments = [...new Set(projects.map(p => p.department))].sort()

  const filtered = projects.filter(p => {
    if (sector !== 'tous' && p.sector !== sector) return false
    if (status !== 'tous' && p.status !== status) return false
    if (department !== 'tous' && p.department !== department) return false
    if (search && !p.name.toLowerCase().includes(search.toLowerCase()) && !p.description.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  const totalBudget = filtered.reduce((s, p) => s + (p.budget || 0), 0)
  const totalBenef = filtered.reduce((s, p) => s + (p.beneficiaries || 0), 0)

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <Layers className="text-blue-600" size={24} />
          Projets de développement
        </h1>
        <button
          onClick={() => exportCSV(filtered)}
          className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
        >
          <Download size={16} />
          Exporter CSV ({filtered.length})
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
        <div className="flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-48">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Rechercher un projet..."
              className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-lg text-sm"
            />
          </div>
          <select value={sector} onChange={e => setSector(e.target.value)} className="border border-gray-200 rounded-lg px-3 py-2 text-sm">
            <option value="tous">Tous secteurs</option>
            {Object.entries(SECTOR_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
          <select value={status} onChange={e => setStatus(e.target.value)} className="border border-gray-200 rounded-lg px-3 py-2 text-sm">
            <option value="tous">Tous statuts</option>
            <option value="en_cours">En cours</option>
            <option value="termine">Terminé</option>
            <option value="planifie">Planifié</option>
          </select>
          <select value={department} onChange={e => setDepartment(e.target.value)} className="border border-gray-200 rounded-lg px-3 py-2 text-sm">
            <option value="tous">Tous départements</option>
            {departments.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>

        {/* Summary row */}
        <div className="flex gap-4 mt-3 pt-3 border-t border-gray-100 text-xs text-gray-500">
          <span><b className="text-gray-700">{filtered.length}</b> projets</span>
          <span><b className="text-gray-700">{(totalBudget / 1000).toFixed(0)}K</b> USD budget</span>
          <span><b className="text-gray-700">{totalBenef.toLocaleString()}</b> bénéficiaires</span>
        </div>
      </div>

      {loading && <div className="text-center py-12 text-gray-400">Chargement...</div>}

      {/* Table */}
      {!loading && (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Projet</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Secteur</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Département</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Statut</th>
                  <th className="text-right py-3 px-4 font-medium text-gray-600">Budget</th>
                  <th className="text-right py-3 px-4 font-medium text-gray-600">Bénéf.</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Partenaire</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.map(p => (
                  <tr
                    key={p.id}
                    className="hover:bg-blue-50 cursor-pointer transition-colors"
                    onClick={() => setSelected(p)}
                  >
                    <td className="py-3 px-4">
                      <div className="font-medium text-gray-800">{p.name}</div>
                      {p.description && <div className="text-xs text-gray-400 truncate max-w-xs">{p.description}</div>}
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${SECTOR_COLORS[p.sector] || 'bg-gray-100 text-gray-600'}`}>
                        {SECTOR_LABELS[p.sector] || p.sector}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-600">{p.department}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        p.status === 'termine' ? 'bg-emerald-100 text-emerald-700' :
                        p.status === 'en_cours' ? 'bg-blue-100 text-blue-700' :
                        'bg-amber-100 text-amber-700'
                      }`}>
                        {p.status === 'termine' ? 'Terminé' : p.status === 'en_cours' ? 'En cours' : 'Planifié'}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right font-medium">{(p.budget || 0).toLocaleString()} $</td>
                    <td className="py-3 px-4 text-right">{(p.beneficiaries || 0).toLocaleString()}</td>
                    <td className="py-3 px-4 text-gray-500 text-xs">{p.partner}</td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr><td colSpan={7} className="py-12 text-center text-gray-400">Aucun projet trouvé</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Detail modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4" onClick={() => setSelected(null)}>
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6" onClick={e => e.stopPropagation()}>
            <div className="flex items-start justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-800 pr-4">{selected.name}</h2>
              <button onClick={() => setSelected(null)} className="text-gray-400 hover:text-gray-600 text-xl leading-none">×</button>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div><span className="text-gray-500">Secteur</span><p className="font-medium">{SECTOR_LABELS[selected.sector] || selected.sector}</p></div>
              <div><span className="text-gray-500">Département</span><p className="font-medium">{selected.department}</p></div>
              <div><span className="text-gray-500">Statut</span><p className="font-medium">{selected.status === 'termine' ? 'Terminé' : selected.status === 'en_cours' ? 'En cours' : 'Planifié'}</p></div>
              <div><span className="text-gray-500">Partenaire</span><p className="font-medium">{selected.partner || '—'}</p></div>
              <div><span className="text-gray-500">Budget total</span><p className="font-medium">{(selected.budget || 0).toLocaleString()} USD</p></div>
              <div><span className="text-gray-500">Budget dépensé</span><p className="font-medium">{(selected.budgetSpent || 0).toLocaleString()} USD</p></div>
              <div><span className="text-gray-500">Bénéficiaires</span><p className="font-medium">{(selected.beneficiaries || 0).toLocaleString()}</p></div>
              <div><span className="text-gray-500">Période</span><p className="font-medium">{selected.startDate || '?'} → {selected.endDate || '?'}</p></div>
            </div>
            {selected.budget > 0 && (
              <div className="mt-4">
                <div className="flex justify-between text-xs text-gray-500 mb-1">
                  <span>Exécution budgétaire</span>
                  <span>{Math.round((selected.budgetSpent / selected.budget) * 100)}%</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-500 rounded-full"
                    style={{ width: `${Math.min(100, Math.round((selected.budgetSpent / selected.budget) * 100))}%` }}
                  />
                </div>
              </div>
            )}
            {selected.description && (
              <p className="mt-4 text-sm text-gray-600 bg-gray-50 rounded-lg p-3">{selected.description}</p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
