import type { Config } from "@netlify/functions";
import { db } from "../../db/index.js";
import { projects } from "../../db/schema.js";

export default async (req: Request) => {
  if (req.method !== "GET") return new Response("Method not allowed", { status: 405 });

  const all = await db.select().from(projects);

  const totalBudget = all.reduce((s, p) => s + (p.budget || 0), 0);
  const totalSpent = all.reduce((s, p) => s + (p.budgetSpent || 0), 0);
  const totalBeneficiaries = all.reduce((s, p) => s + (p.beneficiaries || 0), 0);
  const totalProjects = all.length;

  const bySector: Record<string, { count: number; budget: number; beneficiaries: number }> = {};
  const byStatus: Record<string, number> = {};
  const byDepartment: Record<string, number> = {};

  for (const p of all) {
    if (!bySector[p.sector]) bySector[p.sector] = { count: 0, budget: 0, beneficiaries: 0 };
    bySector[p.sector].count++;
    bySector[p.sector].budget += p.budget || 0;
    bySector[p.sector].beneficiaries += p.beneficiaries || 0;

    byStatus[p.status] = (byStatus[p.status] || 0) + 1;
    byDepartment[p.department] = (byDepartment[p.department] || 0) + 1;
  }

  return Response.json({
    totalProjects,
    totalBudget,
    totalSpent,
    totalBeneficiaries,
    bySector,
    byStatus,
    byDepartment,
  });
};

export const config: Config = {
  path: "/api/stats",
};
