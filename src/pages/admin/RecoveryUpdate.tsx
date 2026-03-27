import { useState } from "react";
import { useVehicleStore } from "@/data/VehicleStore";

const RecoveryUpdate = () => {
  const { stolenVehicles, updateRecovery } = useVehicleStore();
  const [selectedId, setSelectedId] = useState("");
  const [method, setMethod] = useState("");
  const [reportNumber, setReportNumber] = useState("");
  const [success, setSuccess] = useState(false);

  const stolenOnly = stolenVehicles.filter((v) => v.status === "STOLEN");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedId) return;
    updateRecovery(selectedId, method, reportNumber);
    setSuccess(true);
    setSelectedId("");
    setMethod("");
    setReportNumber("");
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div>
      <h2 className="gov-section-title">Recovery Update</h2>
      {success && (
        <div className="alert-safe mb-4 text-sm font-semibold">
          ✅ Vehicle status updated to RECOVERED.
        </div>
      )}
      <div className="gov-card">
        <form onSubmit={handleSubmit} className="space-y-4 max-w-lg">
          <div>
            <label className="gov-label">Select Stolen Vehicle *</label>
            <select value={selectedId} onChange={(e) => setSelectedId(e.target.value)} required className="gov-input">
              <option value="">-- Select Vehicle --</option>
              {stolenOnly.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.regNumber} — {v.ownerName}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="gov-label">Status Change</label>
            <input value="STOLEN → RECOVERED" readOnly className="gov-input bg-gov-khaki" />
          </div>
          <div>
            <label className="gov-label">Recovery Method *</label>
            <input value={method} onChange={(e) => setMethod(e.target.value)} required className="gov-input" placeholder="e.g. Traffic checkpoint, Tip-off" />
          </div>
          <div>
            <label className="gov-label">Recovery Report Number *</label>
            <input value={reportNumber} onChange={(e) => setReportNumber(e.target.value)} required className="gov-input" placeholder="e.g. REC/2025/MH/00123" />
          </div>
          <button type="submit" className="gov-btn-primary">Update Status</button>
        </form>
      </div>
    </div>
  );
};

export default RecoveryUpdate;
