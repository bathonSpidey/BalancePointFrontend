import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Overview from "./pages/Overview";
import SavingsPlans from "./pages/SavingPlan/SavingsPlans";
import Accounts from "./pages/Accounts/Accounts";
import { NotificationProvider } from "./context/NotificationContext";

export default function App() {
  return (
    <NotificationProvider>
      <BrowserRouter>
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Overview />} />
            <Route path="/savings" element={<SavingsPlans />} />
            <Route path="/accounts" element={<Accounts />} />
          </Routes>
        </main>
      </BrowserRouter>
    </NotificationProvider>
  );
}
