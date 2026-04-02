import type { Account } from "../../types";
import "./MonthlyAnalysisCard.css";

interface Props {
  month: string;
  year: string;
  accounts: Account[];
  expanded: boolean;
  onToggle: () => void;
  onInsight: () => void;
  children: React.ReactNode;
}

export default function MonthlyAnalysisCard({
  month,
  year,
  accounts,
  expanded,
  onToggle,
  onInsight,
  children,
}: Props) {
  const totalBalance = accounts.reduce((s, a) => s + a.balance, 0);

  return (
    <div className="mac-block">
      <div className="mac-header-row">
        <button className="mac-header" onClick={onToggle}>
          <span className="mac-chevron">{expanded ? "▾" : "▸"}</span>
          <span className="mac-month-name">
            {month} {year}
          </span>
          <span className="mac-meta">
            {accounts.length} {accounts.length === 1 ? "account" : "accounts"}
          </span>
          <span className={`mac-balance ${totalBalance >= 0 ? "pos" : "neg"}`}>
            €
            {totalBalance.toLocaleString("de-DE", { minimumFractionDigits: 2 })}
          </span>
        </button>
        <button
          className="mac-insight-btn"
          onClick={(e) => {
            e.stopPropagation();
            onInsight();
          }}
        >
          Gather Insights
        </button>
      </div>
      {expanded && <div className="mac-content">{children}</div>}
    </div>
  );
}
