import type { Config } from "@netlify/functions";
import { db } from "../../db/index.js";
import { projects } from "../../db/schema.js";
import { eq } from "drizzle-orm";

export default async (req: Request) => {
  const url = new URL(req.url);
  const idParam = url.searchParams.get("id");

  if (req.method === "GET") {
    const sector = url.searchParams.get("sector");
    const status = url.searchParams.get("status");
    const department = url.searchParams.get("department");

    let query = db.select().from(projects);
    const all = await query;

    let filtered = all;
    if (sector && sector !== "tous") filtered = filtered.filter(p => p.sector === sector);
    if (status && status !== "tous") filtered = filtered.filter(p => p.status === status);
    if (department && department !== "tous") filtered = filtered.filter(p => p.department === department);

    return Response.json(filtered);
  }

  if (req.method === "POST") {
    const body = await req.json();
    const [project] = await db.insert(projects).values({
      name: body.name,
      sector: body.sector,
      status: body.status || "en_cours",
      department: body.department,
      description: body.description || "",
      budget: body.budget || 0,
      budgetSpent: body.budgetSpent || 0,
      beneficiaries: body.beneficiaries || 0,
      latitude: body.latitude || null,
      longitude: body.longitude || null,
      startDate: body.startDate || null,
      endDate: body.endDate || null,
      partner: body.partner || "",
    }).returning();
    return Response.json(project, { status: 201 });
  }

  if (req.method === "PUT" && idParam) {
    const body = await req.json();
    const [updated] = await db.update(projects)
      .set({
        name: body.name,
        sector: body.sector,
        status: body.status,
        department: body.department,
        description: body.description,
        budget: body.budget,
        budgetSpent: body.budgetSpent,
        beneficiaries: body.beneficiaries,
        latitude: body.latitude,
        longitude: body.longitude,
        startDate: body.startDate,
        endDate: body.endDate,
        partner: body.partner,
        updatedAt: new Date(),
      })
      .where(eq(projects.id, parseInt(idParam)))
      .returning();
    return Response.json(updated);
  }

  if (req.method === "DELETE" && idParam) {
    await db.delete(projects).where(eq(projects.id, parseInt(idParam)));
    return Response.json({ success: true });
  }

  return new Response("Method not allowed", { status: 405 });
};

export const config: Config = {
  path: "/api/projects",
};
