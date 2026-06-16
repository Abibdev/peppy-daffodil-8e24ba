# SIGHC — Système d'Information Géographique du Hodh El Chargui

Plateforme de suivi et de coordination des projets de développement dans la région du **Hodh El Chargui**, Mauritanie. Inspirée du site [sighodhchargui.com](https://sighodhchargui.com/), cette version enrichie offre une interface moderne, une base de données persistante, et des fonctionnalités avancées de visualisation et de gestion.

## Fonctionnalités

- **Tableau de bord** — Statistiques globales, graphiques par secteur et par statut, liste des projets récents
- **Carte interactive** — Visualisation géographique des projets sur Leaflet.js avec filtres secteur/statut
- **Gestion des projets** — Tableau filtrable avec recherche, export CSV, et fiche détail par projet
- **Analyse par secteur** — 9 secteurs (énergie, agriculture, élevage, santé, éducation, emploi, hydraulique, environnement, justice) avec graphiques comparatifs
- **Partenaires** — Portail des organisations partenaires et historique des tables rondes
- **Administration** — Interface CRUD complète pour créer, modifier et supprimer des projets

## Technologies

- **Framework** : [TanStack Start](https://tanstack.com/start) (React + Vite)
- **Styling** : Tailwind CSS v4
- **Graphiques** : Chart.js + react-chartjs-2
- **Carte** : Leaflet.js + react-leaflet
- **Base de données** : Netlify Database (PostgreSQL) via Drizzle ORM
- **Déploiement** : Netlify (fonctions serverless + CDN)

## Démarrage local

```bash
npm install
netlify dev --port 8889
```

Ouvrir [http://localhost:8889](http://localhost:8889).

La base de données est provisionnée automatiquement par Netlify. Les données de démonstration sont chargées au premier accès via `/api/seed`.
