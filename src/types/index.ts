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