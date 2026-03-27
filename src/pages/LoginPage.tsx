import { useState } from "react";
import { useAuth, UserRole } from "@/context/AuthContext";

const LoginPage = () => {
  const { login } = useAuth();
  const [selectedRole, setSelectedRole] = useState<UserRole>("admin");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!username.trim() || !password.trim()) {
      setError("Please fill all fields.");
      return;
    }
    const success = login(username, password, selectedRole);
    if (!success) {
      setError("Invalid credentials. Please try again.");
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="gov-card">
          <h2 className="gov-section-title text-center">User Authentication</h2>

          {/* Role tabs */}
          <div className="flex border border-border mb-6">
            <button
              onClick={() => { setSelectedRole("admin"); setError(""); }}
              className={`flex-1 py-2 text-sm font-semibold ${
                selectedRole === "admin"
                  ? "bg-gov-blue text-primary-foreground"
                  : "bg-gov-khaki text-foreground"
              }`}
            >
              Admin Login
            </button>
            <button
              onClick={() => { setSelectedRole("field"); setError(""); }}
              className={`flex-1 py-2 text-sm font-semibold ${
                selectedRole === "field"
                  ? "bg-gov-blue text-primary-foreground"
                  : "bg-gov-khaki text-foreground"
              }`}
            >
              Field Officer Login
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="gov-label">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="gov-input"
                placeholder={selectedRole === "admin" ? "admin" : "field01"}
              />
            </div>
            <div>
              <label className="gov-label">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="gov-input"
                placeholder="Enter password"
              />
            </div>

            {error && (
              <p className="text-sm text-gov-red font-medium">{error}</p>
            )}

            <button type="submit" className="gov-btn-primary w-full">
              Login
            </button>
          </form>

          <div className="mt-4 text-xs text-muted-foreground border-t border-border pt-3">
            <p className="font-semibold mb-1">Demo Credentials:</p>
            <p>Admin: admin / admin123</p>
            <p>Field Officer: field01 / field123</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
