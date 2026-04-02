import { useState, useEffect, useRef } from "react";
import "./AnalysisDropdown.css";

const PERIODS = [
  { label: "Quarterly", desc: "Last 3 months" },
  { label: "Half-Yearly", desc: "Last 6 months" },
  { label: "Annual", desc: "Last 12 months" },
] as const;

type Period = (typeof PERIODS)[number]["label"];

interface Props {
  onSelect?: (period: Period) => void;
}

export default function AnalysisDropdown({ onSelect }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (period: Period) => {
    setOpen(false);
    onSelect ? onSelect(period) : alert("Under development");
  };

  return (
    <div className="analysis-wrapper" ref={ref}>
      <button className="btn-primary" onClick={() => setOpen((p) => !p)}>
        Run Analysis ▾
      </button>
      {open && (
        <div className="analysis-dropdown">
          <p className="analysis-dropdown-label">Select period</p>
          {PERIODS.map(({ label, desc }) => (
            <button
              key={label}
              className="analysis-dropdown-item"
              onClick={() => handleSelect(label)}
            >
              <span className="analysis-dropdown-period">{label}</span>
              <span className="analysis-dropdown-desc">{desc}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
