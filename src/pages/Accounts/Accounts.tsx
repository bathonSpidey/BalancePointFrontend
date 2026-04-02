import { useEffect, useState } from "react";
import { getAccounts, deleteAccount } from "../../api/accounts";
import type { Account } from "../../types";
import TransactionDrawer from "../../components/TransactionDrawer/TransactionDrawer";
import "./Accounts.css";
import { CATEGORY_COLORS } from "../../components/TransactionDrawer/CATEGORY_COLORS";
import AnalysisDropdown from "../../components/AnalysisDropdown/AnalysisDropdown";
import MonthlyAnalysisCard from "../../components/MonthlyAnalysisCard/MonthlyAnalysisCard";

// Group accounts by year → month → bank
function groupAccounts(accounts: Account[]) {
  return accounts.reduce(
    (acc, account) => {
      const yearKey = String(account.year);
      const monthKey = account.month;
      if (!acc[yearKey]) acc[yearKey] = {};
      if (!acc[yearKey][monthKey]) acc[yearKey][monthKey] = [];
      acc[yearKey][monthKey].push(account);
      return acc;
    },
    {} as Record<string, Record<string, Account[]>>,
  );
}

export function categoryColor(cat?: string) {
  if (!cat) return "#6b7a99";
  return CATEGORY_COLORS[cat] ?? "#6b7a99";
}

export default function Accounts() {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<Account | null>(null);
  const [expandedYears, setExpandedYears] = useState<Set<string>>(new Set());
  const [expandedMonths, setExpandedMonths] = useState<Set<string>>(new Set());

  const load = async () => {
    try {
      const data = await getAccounts();
      setAccounts(data);
      // Auto-expand the most recent year and month
      if (data.length > 0) {
        const latestYear = String(Math.max(...data.map((a) => a.year)));
        const monthsInYear = [
          ...new Set(
            data
              .filter((a) => String(a.year) === latestYear)
              .map((a) => a.month),
          ),
        ];
        setExpandedYears(new Set([latestYear]));
        setExpandedMonths(new Set([`${latestYear}-${monthsInYear[0]}`]));
      }
    } catch {
      setError("Failed to load accounts.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!confirm("Delete this account and all its transactions?")) return;
    await deleteAccount(id);
    load();
  };

  const toggleYear = (year: string) => {
    setExpandedYears((prev) => {
      const next = new Set(prev);
      next.has(year) ? next.delete(year) : next.add(year);
      return next;
    });
  };

  const toggleMonth = (key: string) => {
    setExpandedMonths((prev) => {
      const next = new Set(prev);
      next.has(key) ? next.delete(key) : next.add(key);
      return next;
    });
  };

  const grouped = groupAccounts(accounts);
  const sortedYears = Object.keys(grouped).sort((a, b) => +b - +a);

  return (
    <div className="ac-page">
      <div className="ac-header">
        <div>
          <div className="ac-topline">
            <h1>Accounts</h1>
            <AnalysisDropdown />
          </div>
          <p className="ac-subtitle">
            All uploaded statements grouped by period and bank
          </p>
        </div>
      </div>

      {error && <div className="ac-error">{error}</div>}

      {loading ? (
        <p className="ac-muted">Loading...</p>
      ) : accounts.length === 0 ? (
        <p className="ac-muted">
          No accounts yet. Upload a statement to get started.
        </p>
      ) : (
        <div className="ac-tree">
          {sortedYears.map((year) => (
            <div key={year} className="ac-year-block">
              <button
                className="ac-year-header"
                onClick={() => toggleYear(year)}
              >
                <span className="ac-chevron">
                  {expandedYears.has(year) ? "▾" : "▸"}
                </span>
                <span>{year}</span>
                <span className="ac-year-count">
                  {Object.values(grouped[year]).flat().length} accounts
                </span>
              </button>

              {expandedYears.has(year) && (
                <div className="ac-months">
                  {Object.keys(grouped[year])
                    .sort()
                    .map((month) => {
                      const monthKey = `${year}-${month}`;
                      const monthAccounts = grouped[year][month];

                      return (
                        <MonthlyAnalysisCard
                          key={monthKey}
                          month={month}
                          year={year}
                          accounts={monthAccounts}
                          expanded={expandedMonths.has(monthKey)}
                          onToggle={() => toggleMonth(monthKey)}
                          onInsight={() => alert("Under development")}
                        >
                          <div className="ac-cards">
                            {monthAccounts.map((account) => (
                              <div
                                key={account.id}
                                className="ac-card"
                                onClick={() => setSelected(account)}
                              >
                                <div className="ac-card-top">
                                  <div>
                                    <p className="ac-card-name">
                                      {account.name}
                                    </p>
                                    <p className="ac-card-type">
                                      {account.account_type}
                                    </p>
                                  </div>
                                  <button
                                    className="btn-danger-sm"
                                    onClick={(e) => handleDelete(account.id, e)}
                                  >
                                    Delete
                                  </button>
                                </div>
                                <div
                                  className={`ac-card-balance ${account.balance >= 0 ? "pos" : "neg"}`}
                                >
                                  €
                                  {account.balance.toLocaleString("de-DE", {
                                    minimumFractionDigits: 2,
                                  })}
                                </div>
                                <div className="ac-card-footer">
                                  <span>
                                    {account.transactions.length} transactions
                                  </span>
                                  <span className="ac-view-link">
                                    View transactions →
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </MonthlyAnalysisCard>
                      );
                    })}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <TransactionDrawer account={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
