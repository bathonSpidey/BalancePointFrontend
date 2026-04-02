import { createPortal } from "react-dom";
import type { Account } from "../../types";
import { CATEGORY_COLORS } from "./CATEGORY_COLORS";
import "./TransactionDrawer.css";

interface Props {
  account: Account | null;
  onClose: () => void;
}

function formatDate(d: string) {
  return new Date(d).toLocaleDateString("de-DE", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function TransactionDrawer({ account, onClose }: Props) {
  if (!account) return null;

  const sorted = [...account.transactions].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );

  const income = sorted
    .filter((t) => t.amount > 0)
    .reduce((s, t) => s + t.amount, 0);
  const expenses = sorted
    .filter((t) => t.amount < 0)
    .reduce((s, t) => s + t.amount, 0);
  const invested = sorted
    .filter((t) => t.category === "Investment" || t.category === "Savings")
    .reduce((s, t) => s + Math.abs(t.amount), 0);

  return createPortal(
    <div className="drawer-backdrop" onClick={onClose}>
      <div className="drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div>
            <h2>{account.name}</h2>
            <p className="drawer-meta">
              {account.month} {account.year} · {account.account_type}
            </p>
          </div>
          <button className="modal-close" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="drawer-summary">
          <div className="drawer-stat">
            <span className="drawer-stat-label">Balance</span>
            <span
              className={`drawer-stat-value ${account.balance >= 0 ? "pos" : "neg"}`}
            >
              €
              {account.balance.toLocaleString("de-DE", {
                minimumFractionDigits: 2,
              })}
            </span>
          </div>
          <div className="drawer-stat">
            <span className="drawer-stat-label">Income</span>
            <span className="drawer-stat-value pos">
              +€{income.toLocaleString("de-DE", { minimumFractionDigits: 2 })}
            </span>
          </div>
          <div className="drawer-stat">
            <span className="drawer-stat-label">Invested</span>
            <span className="drawer-stat-value pos">
              +€{invested.toLocaleString("de-DE", { minimumFractionDigits: 2 })}
            </span>
          </div>
          <div className="drawer-stat">
            <span className="drawer-stat-label">Expenses</span>
            <span className="drawer-stat-value neg">
              €{expenses.toLocaleString("de-DE", { minimumFractionDigits: 2 })}
            </span>
          </div>
        </div>

        <div className="drawer-list">
          {sorted.length === 0 ? (
            <p className="drawer-empty">No transactions found.</p>
          ) : (
            sorted.map((t, i) => (
              <div key={i} className="drawer-row">
                <div className="drawer-row-left">
                  <span
                    className="drawer-dot"
                    style={{
                      background:
                        CATEGORY_COLORS[t.category ?? ""] ?? "#6b7a99",
                    }}
                  />
                  <div>
                    <p className="drawer-row-desc">{t.description}</p>
                    <p className="drawer-row-meta">
                      {formatDate(t.date)}
                      {t.category && (
                        <span className="drawer-row-cat">{t.category}</span>
                      )}
                    </p>
                  </div>
                </div>
                <span
                  className={`drawer-row-amount ${t.amount >= 0 ? "pos" : "neg"}`}
                >
                  {t.amount >= 0 ? "+" : ""}€
                  {Math.abs(t.amount).toLocaleString("de-DE", {
                    minimumFractionDigits: 2,
                  })}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
