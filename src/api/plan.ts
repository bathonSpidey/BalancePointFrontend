import type { CurrentPlan, CurrentPlanCreate, CurrentPlanUpdate } from "../types";

const BASE_URL = "/plans";

export async function getPlans(): Promise<CurrentPlan[]> {
  const res = await fetch(`${BASE_URL}/`);
  if (!res.ok) throw new Error("Failed to fetch plans");
  return res.json();
}

export async function createPlan(plan: CurrentPlanCreate): Promise<CurrentPlan> {
  const res = await fetch(`${BASE_URL}/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(plan),
  });
  if (!res.ok) throw new Error("Failed to create plan");
  return res.json();
}

export async function updatePlan(id: number, updates: CurrentPlanUpdate): Promise<CurrentPlan> {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updates),
  });
  if (!res.ok) throw new Error("Failed to update plan");
  return res.json();
}

export async function deletePlan(id: number): Promise<void> {
  const res = await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete plan");
}