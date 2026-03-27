import { useAuth } from "@/context/AuthContext";
import GovHeader from "@/components/GovHeader";
import LoginPage from "./LoginPage";
import AdminPanel from "./admin/AdminPanel";
import FieldPanel from "./field/FieldPanel";

const Index = () => {
  const { isLoggedIn, role } = useAuth();

  return (
    <div className="min-h-screen bg-background">
      <GovHeader />
      {!isLoggedIn && <LoginPage />}
      {isLoggedIn && role === "admin" && <AdminPanel />}
      {isLoggedIn && role === "field" && <FieldPanel />}
      <footer className="text-center text-xs py-3 border-t border-border text-muted-foreground bg-gov-khaki">
        © 2025 VARDAN — Vehicle-based Alerting and Registration Data Access Network | Government of India
      </footer>
    </div>
  );
};

export default Index;
