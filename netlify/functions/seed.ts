import type { Config } from "@netlify/functions";
import { db } from "../../db/index.js";
import { projects, partners } from "../../db/schema.js";

export default async (req: Request) => {
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });

  // Check if already seeded
  const existing = await db.select().from(projects).limit(1);
  if (existing.length > 0) return Response.json({ message: "Already seeded" });

  // Seed projects
  await db.insert(projects).values([
    { name: "Électrification rurale de Néma", sector: "energie", status: "en_cours", department: "Nema", description: "Extension du réseau électrique vers les zones rurales de Néma", budget: 450000, budgetSpent: 280000, beneficiaries: 12000, latitude: 16.6196, longitude: -7.2675, startDate: "2023-01-15", endDate: "2025-06-30", partner: "ADER" },
    { name: "Construction de forages à Amourj", sector: "hydraulique", status: "termine", department: "Amourj", description: "Forage de puits et installation de pompes solaires", budget: 180000, budgetSpent: 180000, beneficiaries: 3500, latitude: 16.3333, longitude: -7.2167, startDate: "2022-06-01", endDate: "2023-12-31", partner: "UNICEF" },
    { name: "Centre de santé de Bassikounou", sector: "sante", status: "en_cours", department: "Bassikounou", description: "Construction et équipement d'un centre de santé de référence", budget: 620000, budgetSpent: 410000, beneficiaries: 25000, latitude: 15.8522, longitude: -5.9919, startDate: "2023-03-01", endDate: "2025-12-31", partner: "OMS" },
    { name: "École primaire de Timbedra", sector: "education", status: "termine", department: "Timbedra", description: "Construction de 6 salles de classe et bloc sanitaire", budget: 95000, budgetSpent: 95000, beneficiaries: 480, latitude: 16.2458, longitude: -8.1650, startDate: "2022-09-01", endDate: "2023-08-31", partner: "UNICEF" },
    { name: "Programme pastoral Hodh Chargui", sector: "elevage", status: "en_cours", department: "Nema", description: "Amélioration des parcours pastoraux et vaccination du cheptel", budget: 320000, budgetSpent: 190000, beneficiaries: 8500, latitude: 16.5, longitude: -7.5, startDate: "2023-05-01", endDate: "2025-04-30", partner: "FAO" },
    { name: "Périmètre irrigué de Kobeni", sector: "agriculture", status: "en_cours", department: "Kobeni", description: "Aménagement de 200 hectares de périmètres irrigués", budget: 750000, budgetSpent: 320000, beneficiaries: 2200, latitude: 15.8958, longitude: -7.3642, startDate: "2022-11-01", endDate: "2025-10-31", partner: "BAD" },
    { name: "Formation professionnelle Néma", sector: "emploi", status: "en_cours", department: "Nema", description: "Centre de formation aux métiers techniques et artisanaux", budget: 210000, budgetSpent: 145000, beneficiaries: 650, latitude: 16.6156, longitude: -7.2680, startDate: "2023-02-01", endDate: "2024-12-31", partner: "OIT" },
    { name: "Reboisement Oualata", sector: "environnement", status: "en_cours", department: "Oualata", description: "Plantation d'arbres et lutte contre la désertification", budget: 140000, budgetSpent: 85000, beneficiaries: 5000, latitude: 17.2958, longitude: -7.0303, startDate: "2023-04-01", endDate: "2025-03-31", partner: "PNUD" },
    { name: "Accès à la justice Timbedra", sector: "justice", status: "planifie", department: "Timbedra", description: "Appui aux maisons de justice et sensibilisation juridique", budget: 85000, budgetSpent: 0, beneficiaries: 15000, latitude: 16.2458, longitude: -8.1650, startDate: "2024-01-01", endDate: "2025-12-31", partner: "PNUD" },
    { name: "Réseau solaire Bassikounou", sector: "energie", status: "planifie", department: "Bassikounou", description: "Installation de mini-centrales solaires pour 5 villages", budget: 380000, budgetSpent: 0, beneficiaries: 9000, latitude: 15.8522, longitude: -5.9919, startDate: "2024-06-01", endDate: "2026-05-31", partner: "ADER" },
    { name: "Vaccination enfants Amourj", sector: "sante", status: "termine", department: "Amourj", description: "Campagne de vaccination et nutrition infantile", budget: 75000, budgetSpent: 75000, beneficiaries: 4200, latitude: 16.3333, longitude: -7.2167, startDate: "2022-04-01", endDate: "2022-12-31", partner: "OMS" },
    { name: "Alphabétisation adultes Kobeni", sector: "education", status: "en_cours", department: "Kobeni", description: "Programme d'alphabétisation des femmes adultes", budget: 55000, budgetSpent: 32000, beneficiaries: 800, latitude: 15.8958, longitude: -7.3642, startDate: "2023-09-01", endDate: "2025-08-31", partner: "UNESCO" },
  ]);

  // Seed partners
  await db.insert(partners).values([
    { name: "UNICEF", type: "agence_onu", logo: "", website: "https://unicef.org", description: "Fonds des Nations Unies pour l'enfance", active: true },
    { name: "FAO", type: "agence_onu", logo: "", website: "https://fao.org", description: "Organisation pour l'alimentation et l'agriculture", active: true },
    { name: "PNUD", type: "agence_onu", logo: "", website: "https://undp.org", description: "Programme des Nations Unies pour le développement", active: true },
    { name: "OMS", type: "agence_onu", logo: "", website: "https://who.int", description: "Organisation Mondiale de la Santé", active: true },
    { name: "BAD", type: "banque", logo: "", website: "https://afdb.org", description: "Banque Africaine de Développement", active: true },
    { name: "OIT", type: "agence_onu", logo: "", website: "https://ilo.org", description: "Organisation Internationale du Travail", active: true },
    { name: "ADER", type: "gouvernement", logo: "", website: "", description: "Agence pour le Développement des Energies Renouvelables", active: true },
    { name: "UNESCO", type: "agence_onu", logo: "", website: "https://unesco.org", description: "Organisation des Nations Unies pour l'éducation, la science et la culture", active: true },
  ]);

  return Response.json({ message: "Seeded successfully" });
};

export const config: Config = {
  path: "/api/seed",
};
