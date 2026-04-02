import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import UploadModal from "../UploadModal/UploadModal";
import "./Navbar.css";

export default function Navbar() {
  const { pathname } = useLocation();
  const [uploadOpen, setUploadOpen] = useState(false);

  return (
    <>
      <nav className="navbar">
        <span className="navbar-brand">⬡ BalancePoint</span>
        <div className="navbar-links">
          <Link to="/" className={pathname === "/" ? "active" : ""}>
            Overview
          </Link>
          <Link
            to="/savings"
            className={pathname === "/savings" ? "active" : ""}
          >
            Savings Plans
          </Link>
          <Link
            to="/accounts"
            className={pathname === "/accounts" ? "active" : ""}
          >
            Accounts
          </Link>
        </div>
        <button className="btn-upload" onClick={() => setUploadOpen(true)}>
          + Upload Statement
        </button>
      </nav>
      <UploadModal open={uploadOpen} onClose={() => setUploadOpen(false)} />
    </>
  );
}
