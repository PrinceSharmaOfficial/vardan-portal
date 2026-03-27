interface AdminSidebarProps {
  active: string;
  onNavigate: (page: string) => void;
}

const menuItems = [
  { id: "dashboard", label: "📊 Dashboard" },
  { id: "register", label: "📝 Register Stolen Vehicle" },
  { id: "recovery", label: "🔄 Recovery Update" },
  { id: "logs", label: "📋 Checking Logs" },
];

const AdminSidebar = ({ active, onNavigate }: AdminSidebarProps) => {
  return (
    <aside className="gov-sidebar w-56 min-h-[calc(100vh-110px)] shrink-0 hidden md:block">
      <div className="py-2">
        <div className="px-4 py-2 text-xs uppercase tracking-widest opacity-60 font-semibold">
          Admin Menu
        </div>
        {menuItems.map((item) => (
          <div
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`gov-sidebar-item ${active === item.id ? "active" : ""}`}
          >
            {item.label}
          </div>
        ))}
      </div>
    </aside>
  );
};

export default AdminSidebar;
