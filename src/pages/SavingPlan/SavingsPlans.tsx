import { useEffect, useState } from "react";
import { getPlans, createPlan, updatePlan, deletePlan } from "../../api/plan";
import type { CurrentPlan, CurrentPlanCreate, Frequency } from "../../types";
import "./SavingPlans.css";

const FREQUENCIES: Frequency[] = [
  "Daily",
  "Weekly",
  "Bi-Weekly",
  "Monthly",
  "Yearly",
];

const emptyForm = (): CurrentPlanCreate => ({
  name: "",
  amount: 0,
  frequency: "Monthly",
});

export default function SavingsPlans() {
  const [plans, setPlans] = useState<CurrentPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<CurrentPlan | null>(null);
  const [form, setForm] = useState<CurrentPlanCreate>(emptyForm());

  const load = async () => {
    try {
      setPlans(await getPlans());
    } catch {
      setError("Failed to load plans.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleSubmit = async () => {
    try {
      if (editing) {
        await updatePlan(editing.id, form);
      } else {
        await createPlan(form);
      }
      setShowForm(false);
      setEditing(null);
      setForm(emptyForm());
      load();
    } catch {
      setError("Failed to save plan.");
    }
  };

  const handleEdit = (plan: CurrentPlan) => {
    setEditing(plan);
    setForm({
      name: plan.name,
      amount: plan.amount,
      frequency: plan.frequency,
    });
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this plan?")) return;
    await deletePlan(id);
    load();
  };

  return (
    <div className="sp-page">
      <div className="sp-header">
        <div>
          <h1>Savings Plans</h1>
          <p className="sp-subtitle">
            Track and manage your active investment plans
          </p>
        </div>
        <button
          className="btn-primary"
          onClick={() => {
            setEditing(null);
            setForm(emptyForm());
            setShowForm(true);
          }}
        >
          + New Plan
        </button>
      </div>

      {error && <div className="sp-error">{error}</div>}

      {showForm && (
        <div className="sp-form-card">
          <h3>{editing ? "Edit Plan" : "New Plan"}</h3>
          <div className="sp-form">
            <div className="form-field">
              <label>Name</label>
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Retirement Fund"
              />
            </div>
            <div className="form-field">
              <label>Amount (€)</label>
              <input
                type="number"
                value={form.amount}
                onChange={(e) => setForm({ ...form, amount: +e.target.value })}
              />
            </div>
            <div className="form-field">
              <label>Frequency</label>
              <select
                value={form.frequency}
                onChange={(e) =>
                  setForm({ ...form, frequency: e.target.value as Frequency })
                }
              >
                {FREQUENCIES.map((f) => (
                  <option key={f}>{f}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="sp-form-actions">
            <button className="btn-ghost" onClick={() => setShowForm(false)}>
              Cancel
            </button>
            <button className="btn-primary" onClick={handleSubmit}>
              {editing ? "Save Changes" : "Create Plan"}
            </button>
          </div>
        </div>
      )}

      {loading ? (
        <p className="sp-muted">Loading...</p>
      ) : plans.length === 0 ? (
        <p className="sp-muted">No plans yet. Create your first one.</p>
      ) : (
        <div className="sp-grid">
          {plans.map((plan) => (
            <div key={plan.id} className="sp-card">
              <div className="sp-card-top">
                <span className="sp-card-name">{plan.name}</span>
                <span className="sp-badge">{plan.frequency}</span>
              </div>
              <div className="sp-card-amount">
                €{plan.amount.toLocaleString()}
              </div>
              <div className="sp-card-date">
                Since{" "}
                {new Date(plan.started_at).toLocaleDateString("en-GB", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </div>
              <div className="sp-card-actions">
                <button
                  className="btn-ghost-sm"
                  onClick={() => handleEdit(plan)}
                >
                  Edit
                </button>
                <button
                  className="btn-danger-sm"
                  onClick={() => handleDelete(plan.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
