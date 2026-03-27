import { useState } from "react";
import { useVehicleStore } from "@/data/VehicleStore";
import { useAuth } from "@/context/AuthContext";
import type { StolenVehicle } from "@/data/mockData";

const FieldPanel = () => {
  const { searchVehicle, addCheckingLog } = useVehicleStore();
  const { username } = useAuth();
  const [query, setQuery] = useState("");
  const [searched, setSearched] = useState(false);
  const [result, setResult] = useState<StolenVehicle | null>(null);
  const [saved, setSaved] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    const found = searchVehicle(query);
    setResult(found);
    setSearched(true);
    setSaved(false);
  };

  const handleSaveLog = () => {
    addCheckingLog({
      vehicleNumber: query.toUpperCase().trim(),
      checkedBy: username || "Field Officer",
      location: "Field Check",
      time: new Date().toLocaleString("en-IN"),
      result: result && result.status === "STOLEN" ? "STOLEN" : "SAFE",
    });
    setSaved(true);
  };

  return (
    <div className="max-w-2xl mx-auto p-4 sm:p-6">
      <h2 className="gov-section-title">Field Officer – Vehicle Check</h2>

      <div className="gov-card mb-6">
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="gov-input flex-1"
            placeholder="Enter Vehicle No / Chassis No / Mobile No"
          />
          <button type="submit" className="gov-btn-primary shrink-0">
            🔍 Search
          </button>
        </form>
      </div>

      {searched && !result && (
        <div className="alert-safe">
          <div className="text-center">
            <div className="text-2xl font-bold text-gov-green mb-2">✅ VEHICLE SAFE</div>
            <table className="gov-table max-w-sm mx-auto mt-4">
              <tbody>
                <tr>
                  <td className="font-semibold">Vehicle Number</td>
                  <td className="font-mono">{query.toUpperCase()}</td>
                </tr>
                <tr>
                  <td className="font-semibold">Status</td>
                  <td><span className="bg-gov-green text-destructive-foreground px-2 py-1 text-xs font-bold">SAFE</span></td>
                </tr>
              </tbody>
            </table>
            {!saved ? (
              <button onClick={handleSaveLog} className="gov-btn-primary mt-4">
                Save This Entry
              </button>
            ) : (
              <p className="mt-4 text-sm text-gov-green font-semibold">✅ Entry saved to checking logs.</p>
            )}
          </div>
        </div>
      )}

      {searched && result && result.status === "STOLEN" && (
        <div className="alert-stolen">
          <div className="text-center mb-4">
            <div className="text-2xl font-bold text-gov-red">🚨 ALERT! STOLEN VEHICLE</div>
            <p className="text-sm text-gov-red mt-1">This vehicle is registered as STOLEN. Take immediate action.</p>
          </div>
          <table className="gov-table">
            <tbody>
              <tr><td className="font-semibold w-1/3">Vehicle Number</td><td className="font-mono font-bold">{result.regNumber}</td></tr>
              <tr><td className="font-semibold">Chassis Number</td><td className="font-mono">{result.chassisNumber}</td></tr>
              <tr><td className="font-semibold">FIR Number</td><td>{result.firNumber}</td></tr>
              <tr><td className="font-semibold">Owner Name</td><td>{result.ownerName}</td></tr>
              <tr><td className="font-semibold">Owner Mobile</td><td>{result.ownerMobile}</td></tr>
              <tr><td className="font-semibold">Owner Address</td><td>{result.ownerAddress}</td></tr>
              <tr><td className="font-semibold">Date Reported</td><td>{result.dateReported}</td></tr>
            </tbody>
          </table>
          {!saved ? (
            <button onClick={handleSaveLog} className="gov-btn-danger mt-4 w-full">
              Save This Entry
            </button>
          ) : (
            <p className="mt-4 text-sm text-gov-red font-semibold text-center">✅ Entry saved to checking logs.</p>
          )}
        </div>
      )}

      {searched && result && result.status === "RECOVERED" && (
        <div className="alert-safe">
          <div className="text-center">
            <div className="text-2xl font-bold text-gov-green mb-2">✅ VEHICLE RECOVERED</div>
            <p className="text-sm mb-4">This vehicle was previously stolen but has been recovered.</p>
            <table className="gov-table max-w-md mx-auto">
              <tbody>
                <tr><td className="font-semibold">Vehicle Number</td><td className="font-mono">{result.regNumber}</td></tr>
                <tr><td className="font-semibold">Status</td><td><span className="bg-gov-green text-destructive-foreground px-2 py-1 text-xs font-bold">RECOVERED</span></td></tr>
                <tr><td className="font-semibold">Recovery Method</td><td>{result.recoveryMethod}</td></tr>
              </tbody>
            </table>
            {!saved ? (
              <button onClick={handleSaveLog} className="gov-btn-primary mt-4">Save This Entry</button>
            ) : (
              <p className="mt-4 text-sm text-gov-green font-semibold">✅ Entry saved to checking logs.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default FieldPanel;
