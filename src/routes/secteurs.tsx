import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { BarChart2 } from 'lucide-react'
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js'
import { Bar } from 'react-chartjs-2'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

export const Route = createFileRoute('/secteurs')({ component: SecteursPage })

const SECTORS = [
  { key: 'energie', label: 'Énergie', icon: '⚡', color: '#f59e0b', desc: 'Électrification rurale, énergies renouvelables, mini-réseaux solaires' },
  { key: 'agriculture', label: 'Agriculture', icon: '🌾', color: '#10b981', desc: 'Périmètres irrigués, aménagements agricoles, appui aux producteurs' },
  { key: 'elevage', label: 'Élevage', icon: '🐄', color: '#84cc16', desc: 'Santé animale, amélioration des pâturages, sécurité alimentaire' },
  { key: 'sante', label: 'Santé', icon: '🏥', color: '#ef4444', desc: 'Infrastructures sanitaires, équipements médicaux, santé maternelle' },
  { key: 'education', label: 'Éducation', icon: '📚', color: '#3b82f6', desc: 'Construction d\'écoles, alphabétisation, formation des enseignants' },
  { key: 'emploi', label: 'Emploi', icon: '💼', color: '#8b5cf6', desc: 'Formation professionnelle, insertion, appui aux PME' },
  { key: 'hydraulique', label: 'Hydraulique', icon: '💧', color: '#06b6d4', desc: 'Forages, adduction d\'eau potable, assainissement' },
  { key: 'environnement', label: 'Environnement', icon: '🌿', color: '#14b8a6', desc: 'Reboisement, lutte contre la désertification, gestion des ressources naturelles' },
  { key: 'justice', label: 'Justice', icon: '⚖️', color: '#f97316', desc: 'Accès à la justice, maisons de droit, sensibilisation juridique' },
]

function SecteursPage() {
  const [stats, setStats] = useState<any>(null)
  const [projects, setProjects] = useState<any[]>([])
  const [activeSector, setActiveSector] = useState<string | null>(null)

  useEffect(() => {
    fetch('/api/stats').then(r => r.json()).then(setStats)
    fetch('/api/projects').then(r => r.json()).then(setProjects)
  }, [])

  const sectorProjects = activeSector ? projects.filter(p => p.sector === activeSector) : []

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2 mb-6">
        <BarChart2 className="text-blue-600" size={24} />
        Analyse par secteur
      </h1>

      {/* Sector grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
        {SECTORS.map(s => {
          const data = stats?.bySector?.[s.key]
          return (
            <button
              key={s.key}
              onClick={() => setActiveSector(activeSector === s.key ? null : s.key)}
              className={`bg-white rounded-xl shadow-sm p-5 text-left hover:shadow-md transition-all border-2 ${activeSector === s.key ? 'border-blue-500' : 'border-transparent'}`}
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">{s.icon}</span>
                <div>
                  <h3 className="font-semibold text-gray-800">{s.label}</h3>
                  {data && <p className="text-xs text-gray-500">{data.count} projet{data.count > 1 ? 's' : ''}</p>}
                </div>
                {data && (
                  <div
                    className="ml-auto w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-lg"
                    style={{ background: s.color }}
                  >
                    {data.count}
                  </div>
                )}
              </div>
              <p className="text-xs text-gray-500 mb-3">{s.desc}</p>
              {data && (
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-gray-50 rounded-lg p-2">
                    <div className="text-gray-400">Budget</div>
                    <div className="font-semibold text-gray-700">{(data.budget / 1000).toFixed(0)}K USD</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-2">
                    <div className="text-gray-400">Bénéficiaires</div>
                    <div className="font-semibold text-gray-700">{data.beneficiaries.toLocaleString()}</div>
                  </div>
                </div>
              )}
              {!data && <p className="text-xs text-gray-300 italic">Aucun projet</p>}
            </button>
          )
        })}
      </div>

      {/* Chart */}
      {stats && (
        <div className="bg-white rounded-xl shadow-sm p-5 mb-8">
          <h2 className="font-semibold text-gray-800 mb-4">Comparaison des budgets par secteur</h2>
          <Bar
            data={{
              labels: SECTORS.filter(s => stats.bySector?.[s.key]).map(s => s.label),
              datasets: [
                {
                  label: 'Budget total (USD)',
                  data: SECTORS.filter(s => stats.bySector?.[s.key]).map(s => stats.bySector[s.key].budget),
                  backgroundColor: SECTORS.filter(s => stats.bySector?.[s.key]).map(s => s.color + 'cc'),
                  borderRadius: 6,
                },
              ],
            }}
            options={{
              responsive: true,
              plugins: { legend: { display: false } },
              scales: { y: { beginAtZero: true } },
            }}
          />
        </div>
      )}

      {/* Sector project list */}
      {activeSector && sectorProjects.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm p-5">
          <h2 className="font-semibold text-gray-800 mb-4">
            Projets — {SECTORS.find(s => s.key === activeSector)?.label}
          </h2>
          <div className="space-y-3">
            {sectorProjects.map(p => (
              <div key={p.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-800 text-sm">{p.name}</p>
                  <p className="text-xs text-gray-500">{p.department} · {(p.budget || 0).toLocaleString()} USD · {(p.beneficiaries || 0).toLocaleString()} bénéf.</p>
                </div>
                <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                  p.status === 'termine' ? 'bg-emerald-100 text-emerald-700' :
                  p.status === 'en_cours' ? 'bg-blue-100 text-blue-700' :
                  'bg-amber-100 text-amber-700'
                }`}>
                  {p.status === 'termine' ? 'Terminé' : p.status === 'en_cours' ? 'En cours' : 'Planifié'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
