import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { Settings, Plus, Pencil, Trash2, X, Save } from 'lucide-react'

export const Route = createFileRoute('/admin')({ component: AdminPage })

const SECTORS = [
  { key: 'energie', label: 'Énergie' }, { key: 'agriculture', label: 'Agriculture' },
  { key: 'elevage', label: 'Élevage' }, { key: 'sante', label: 'Santé' },
  { key: 'education', label: 'Éducation' }, { key: 'emploi', label: 'Emploi' },
  { key: 'hydraulique', label: 'Hydraulique' }, { key: 'environnement', label: 'Environnement' },
  { key: 'justice', label: 'Justice' },
]
const DEPARTMENTS = ['Nema', 'Amourj', 'Bassikounou', 'Timbedra', 'Kobeni', 'Oualata', 'Djiguenni']

const EMPTY = {
  name: '', sector: 'energie', status: 'en_cours', department: 'Nema',
  description: '', budget: '', budgetSpent: '', beneficiaries: '',
  latitude: '', longitude: '', startDate: '', endDate: '', partner: '',
}

function ProjectForm({ initial, onSave, onClose }: { initial: any, onSave: (data: any) => void, onClose: () => void }) {
  const [form, setForm] = useState({ ...EMPTY, ...initial })
  const set = (k: string, v: string) => setForm((f: any) => ({ ...f, [k]: v }))

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <h2 className="font-semibold text-gray-800">{initial.id ? 'Modifier le projet' : 'Nouveau projet'}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
        </div>
        <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-gray-600 mb-1">Nom du projet *</label>
            <input value={form.name} onChange={e => set('name', e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm" placeholder="Nom du projet" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Secteur *</label>
            <select value={form.sector} onChange={e => set('sector', e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm">
              {SECTORS.map(s => <option key={s.key} value={s.key}>{s.label}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Département *</label>
            <select value={form.department} onChange={e => set('department', e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm">
              {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Statut</label>
            <select value={form.status} onChange={e => set('status', e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm">
              <option value="en_cours">En cours</option>
              <option value="planifie">Planifié</option>
              <option value="termine">Terminé</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Partenaire</label>
            <input value={form.partner} onChange={e => set('partner', e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm" placeholder="Nom du partenaire" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Budget total (USD)</label>
            <input type="number" value={form.budget} onChange={e => set('budget', e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm" placeholder="0" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Budget dépensé (USD)</label>
            <input type="number" value={form.budgetSpent} onChange={e => set('budgetSpent', e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm" placeholder="0" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Bénéficiaires</label>
            <input type="number" value={form.beneficiaries} onChange={e => set('beneficiaries', e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm" placeholder="0" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Date de début</label>
            <input type="date" value={form.startDate} onChange={e => set('startDate', e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Date de fin</label>
            <input type="date" value={form.endDate} onChange={e => set('endDate', e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Latitude</label>
            <input type="number" step="any" value={form.latitude} onChange={e => set('latitude', e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm" placeholder="16.62" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Longitude</label>
            <input type="number" step="any" value={form.longitude} onChange={e => set('longitude', e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm" placeholder="-7.27" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-gray-600 mb-1">Description</label>
            <textarea value={form.description} onChange={e => set('description', e.target.value)}
              rows={3} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm resize-none"
              placeholder="Description du projet..." />
          </div>
        </div>
        <div className="flex justify-end gap-3 p-5 border-t border-gray-100">
          <button onClick={onClose} className="px-4 py-2 rounded-lg border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">Annuler</button>
          <button
            onClick={() => onSave({
              ...form,
              budget: parseFloat(form.budget) || 0,
              budgetSpent: parseFloat(form.budgetSpent) || 0,
              beneficiaries: parseInt(form.beneficiaries) || 0,
              latitude: form.latitude ? parseFloat(form.latitude) : null,
              longitude: form.longitude ? parseFloat(form.longitude) : null,
            })}
            className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 flex items-center gap-2"
          >
            <Save size={15} />
            {initial.id ? 'Enregistrer' : 'Créer'}
          </button>
        </div>
      </div>
    </div>
  )
}

function AdminPage() {
  const [projects, setProjects] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<any>(null)
  const [msg, setMsg] = useState('')

  const load = () => {
    fetch('/api/projects').then(r => r.json()).then(d => { setProjects(d); setLoading(false) })
  }

  useEffect(() => { load() }, [])

  const flash = (m: string) => { setMsg(m); setTimeout(() => setMsg(''), 3000) }

  const handleSave = async (data: any) => {
    if (editing?.id) {
      await fetch(`/api/projects?id=${editing.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      flash('Projet mis à jour avec succès')
    } else {
      await fetch('/api/projects', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      flash('Projet créé avec succès')
    }
    setShowForm(false); setEditing(null); load()
  }

  const handleDelete = async (id: number) => {
    if (!confirm('Supprimer ce projet ?')) return
    await fetch(`/api/projects?id=${id}`, { method: 'DELETE' })
    flash('Projet supprimé'); load()
  }

  const SECTOR_LABELS: Record<string, string> = {
    energie: 'Énergie', agriculture: 'Agriculture', elevage: 'Élevage',
    sante: 'Santé', education: 'Éducation', emploi: 'Emploi',
    hydraulique: 'Hydraulique', environnement: 'Environnement', justice: 'Justice',
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <Settings className="text-blue-600" size={24} />
          Administration
        </h1>
        <button
          onClick={() => { setEditing({}); setShowForm(true) }}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
        >
          <Plus size={16} />
          Nouveau projet
        </button>
      </div>

      {msg && (
        <div className="mb-4 bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm px-4 py-3 rounded-lg">{msg}</div>
      )}

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="font-medium text-gray-700">Projets ({projects.length})</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-3 px-4 font-medium text-gray-600">Nom</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600">Secteur</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600">Département</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600">Statut</th>
                <th className="text-right py-3 px-4 font-medium text-gray-600">Budget</th>
                <th className="py-3 px-4 font-medium text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading && (
                <tr><td colSpan={6} className="py-12 text-center text-gray-400">Chargement...</td></tr>
              )}
              {projects.map(p => (
                <tr key={p.id} className="hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium text-gray-800">{p.name}</td>
                  <td className="py-3 px-4 text-gray-600">{SECTOR_LABELS[p.sector] || p.sector}</td>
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
                  <td className="py-3 px-4 text-right">{(p.budget || 0).toLocaleString()} $</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => { setEditing(p); setShowForm(true) }}
                        className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        onClick={() => handleDelete(p.id)}
                        className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showForm && (
        <ProjectForm
          initial={editing || {}}
          onSave={handleSave}
          onClose={() => { setShowForm(false); setEditing(null) }}
        />
      )}
    </div>
  )
}
