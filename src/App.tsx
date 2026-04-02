import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Overview from "./pages/Overview";
import SavingsPlans from "./pages/SavingPlan/SavingsPlans";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Overview />} />
          <Route path="/savings" element={<SavingsPlans />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
