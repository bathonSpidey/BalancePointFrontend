export type Frequency = "Daily" | "Weekly" | "Bi-Weekly" | "Monthly" | "Yearly";

export interface CurrentPlan {
  id: number;
  name: string;
  amount: number;
  frequency: Frequency;
  started_at: string;
}

export interface CurrentPlanCreate {
  name: string;
  amount: number;
  frequency: Frequency;
  started_at?: string;
}

export interface CurrentPlanUpdate {
  name?: string;
  amount?: number;
  frequency?: Frequency;
  started_at?: string;
}

export interface Transaction {
  id?: number;
  account_id?: number;
  date: string;
  description: string;
  amount: number;
  category?: string;
  raw_text?: string;
}

export interface Account {
  id: number;
  name: string;
  account_type: string;
  month: string;
  year: number;
  balance: number;
  transactions: Transaction[];
}