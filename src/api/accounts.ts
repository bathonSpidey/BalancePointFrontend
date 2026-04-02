import type { Account } from "../types";

const BASE_URL = "/accounts";

export async function getAccounts(): Promise<Account[]> {
  const res = await fetch(`${BASE_URL}/`);
  if (!res.ok) throw new Error("Failed to fetch accounts");
  return res.json();
}

export async function getAccount(id: number): Promise<Account> {
  const res = await fetch(`${BASE_URL}/${id}`);
  if (!res.ok) throw new Error("Failed to fetch account");
  return res.json();
}

export async function deleteAccount(id: number): Promise<void> {
  const res = await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete account");
}