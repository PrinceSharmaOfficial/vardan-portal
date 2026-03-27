import { useState } from "react";
import AdminSidebar from "@/components/AdminSidebar";
import AdminDashboard from "./AdminDashboard";
import RegisterVehicle from "./RegisterVehicle";
import RecoveryUpdate from "./RecoveryUpdate";
import CheckingLogs from "./CheckingLogs";

const AdminPanel = () => {
  const [page, setPage] = useState("dashboard");

  // Mobile menu
  const [mobileMenu, setMobileMenu] = useState(false);

  const renderPage = () => {
    switch (page) {
      case "register": return <RegisterVehicle />;
      case "recovery": return <RecoveryUpdate />;
      case "logs": return <CheckingLogs />;
      default: return <AdminDashboard />;
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-110px)]">
      <AdminSidebar active={page} onNavigate={(p) => { setPage(p); setMobileMenu(false); }} />

      {/* Mobile nav */}
      <div className="md:hidden w-full">
        <button
          onClick={() => setMobileMenu(!mobileMenu)}
          className="gov-btn-primary w-full text-left"
        >
          ☰ Menu
        </button>
        {mobileMenu && (
          <div className="gov-sidebar">
            {["dashboard", "register", "recovery", "logs"].map((id) => (
              <div
                key={id}
                onClick={() => { setPage(id); setMobileMenu(false); }}
                className={`gov-sidebar-item ${page === id ? "active" : ""}`}
              >
                {id === "dashboard" && "📊 Dashboard"}
                {id === "register" && "📝 Register Stolen Vehicle"}
                {id === "recovery" && "🔄 Recovery Update"}
                {id === "logs" && "📋 Checking Logs"}
              </div>
            ))}
          </div>
        )}
        <div className="p-4">{renderPage()}</div>
      </div>

      {/* Desktop content */}
      <main className="flex-1 p-6 hidden md:block">{renderPage()}</main>
    </div>
  );
};

export default AdminPanel;
