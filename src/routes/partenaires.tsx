import { createFileRoute } from '@tanstack/react-router'
import { Users } from 'lucide-react'

export const Route = createFileRoute('/partenaires')({ component: PartenairesPage })

const PARTNERS = [
  { name: 'UNICEF', type: 'Agence ONU', domain: 'Enfance, éducation, nutrition', website: 'https://unicef.org', color: '#009EDB' },
  { name: 'FAO', type: 'Agence ONU', domain: 'Agriculture, alimentation, élevage', website: 'https://fao.org', color: '#4CAF50' },
  { name: 'PNUD', type: 'Agence ONU', domain: 'Développement, gouvernance, environnement', website: 'https://undp.org', color: '#006BB6' },
  { name: 'OMS', type: 'Agence ONU', domain: 'Santé, épidémiologie, nutrition', website: 'https://who.int', color: '#0093D5' },
  { name: 'BAD', type: 'Institution financière', domain: 'Infrastructure, agriculture, financement', website: 'https://afdb.org', color: '#0066B3' },
  { name: 'OIT', type: 'Agence ONU', domain: 'Emploi, formation, protection sociale', website: 'https://ilo.org', color: '#003087' },
  { name: 'ADER', type: 'Institution nationale', domain: 'Énergie renouvelable, électrification', website: '#', color: '#F5A623' },
  { name: 'UNESCO', type: 'Agence ONU', domain: 'Éducation, culture, alphabétisation', website: 'https://unesco.org', color: '#4A90D9' },
]

const ROUNDTABLE = [
  { title: 'Table ronde sur l\'agriculture durable', date: 'Mars 2024', participants: 45, topics: ['Périmètres irrigués', 'Semences améliorées', 'Marchés agricoles'] },
  { title: 'Forum sur l\'éducation et l\'alphabétisation', date: 'Janvier 2024', participants: 62, topics: ['Qualité scolaire', 'Alphabétisation adultes', 'Formation enseignants'] },
  { title: 'Réunion de coordination santé', date: 'Novembre 2023', participants: 38, topics: ['Santé maternelle', 'Nutrition infantile', 'Chaîne du froid'] },
]

function PartenairesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2 mb-2">
        <Users className="text-blue-600" size={24} />
        Partenaires de développement
      </h1>
      <p className="text-gray-500 text-sm mb-8">Organisations et institutions partenaires de la cellule de coordination — Hodh El Chargui</p>

      {/* Partner cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
        {PARTNERS.map(p => (
          <a
            key={p.name}
            href={p.website}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white rounded-xl shadow-sm p-5 hover:shadow-md transition-all group border border-gray-100 block"
          >
            <div
              className="w-14 h-14 rounded-xl flex items-center justify-center text-white font-bold text-lg mb-3 group-hover:scale-105 transition-transform"
              style={{ background: p.color }}
            >
              {p.name.slice(0, 2)}
            </div>
            <h3 className="font-bold text-gray-800 mb-1">{p.name}</h3>
            <p className="text-xs text-gray-500 font-medium mb-2">{p.type}</p>
            <p className="text-xs text-gray-400">{p.domain}</p>
          </a>
        ))}
      </div>

      {/* Roundtables */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-5">Tables rondes & réunions de coordination</h2>
        <div className="space-y-4">
          {ROUNDTABLE.map((rt, i) => (
            <div key={i} className="flex gap-4 p-4 bg-gray-50 rounded-xl">
              <div className="bg-blue-600 text-white rounded-lg p-3 text-center min-w-16">
                <div className="text-xs font-medium leading-tight">{rt.date.split(' ')[0]}</div>
                <div className="text-sm font-bold">{rt.date.split(' ')[1]}</div>
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-800 mb-1">{rt.title}</h3>
                <p className="text-xs text-gray-500 mb-2">{rt.participants} participants</p>
                <div className="flex flex-wrap gap-1.5">
                  {rt.topics.map(t => (
                    <span key={t} className="bg-blue-50 text-blue-700 text-xs px-2 py-0.5 rounded-full">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Contact */}
      <div className="mt-6 bg-[#1a3c5e] text-white rounded-xl p-6">
        <h2 className="font-semibold mb-2">Devenir partenaire</h2>
        <p className="text-sm text-blue-200 mb-3">Vous souhaitez soutenir des projets de développement dans la région du Hodh El Chargui ? Contactez la cellule de coordination.</p>
        <a href="mailto:coordination-hc@gov.mr" className="inline-block bg-white text-[#1a3c5e] font-semibold text-sm px-4 py-2 rounded-lg hover:bg-blue-50 transition-colors">
          Nous contacter
        </a>
      </div>
    </div>
  )
}
