import { useAuth } from "@/context/AuthContext";

const GovHeader = () => {
  const { isLoggedIn, role, username, logout } = useAuth();

  return (
    <header className="gov-header">
      <div className="max-w-screen-xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Emblem placeholder */}
          <div className="w-12 h-12 rounded-full border-2 border-primary-foreground flex items-center justify-center text-xs font-bold shrink-0">
            <svg viewBox="0 0 48 48" width="40" height="40" fill="none">
              <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="2" />
              <text x="24" y="20" textAnchor="middle" fill="currentColor" fontSize="8" fontWeight="bold">⚙</text>
              <text x="24" y="32" textAnchor="middle" fill="currentColor" fontSize="6" fontWeight="bold">POLICE</text>
            </svg>
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-wide leading-tight">VARDAN</h1>
            <p className="text-xs opacity-80 leading-tight">
              Vehicle-based Alerting and Registration Data Access Network
            </p>
          </div>
        </div>
        {isLoggedIn && (
          <div className="flex items-center gap-4 text-sm">
            <span className="hidden sm:inline opacity-80">
              {role === "admin" ? "Admin" : "Field Officer"}: <strong>{username}</strong>
            </span>
            <button onClick={logout} className="gov-btn-danger text-xs px-3 py-1">
              Logout
            </button>
          </div>
        )}
      </div>
      <div className="bg-gov-khaki text-foreground text-xs py-1 px-4 text-center font-medium">
        Government of India — Ministry of Home Affairs — Police Department Portal
      </div>
    </header>
  );
};

export default GovHeader;
