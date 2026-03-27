import { useState } from "react";
import { useVehicleStore } from "@/data/VehicleStore";

const RegisterVehicle = () => {
  const { addStolenVehicle } = useVehicleStore();
  const [form, setForm] = useState({
    regNumber: "",
    chassisNumber: "",
    ownerName: "",
    ownerMobile: "",
    firNumber: "",
    ownerAddress: "",
    dateReported: new Date().toISOString().split("T")[0],
  });
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addStolenVehicle(form);
    setSuccess(true);
    setForm({
      regNumber: "",
      chassisNumber: "",
      ownerName: "",
      ownerMobile: "",
      firNumber: "",
      ownerAddress: "",
      dateReported: new Date().toISOString().split("T")[0],
    });
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div>
      <h2 className="gov-section-title">Register Stolen Vehicle</h2>
      {success && (
        <div className="alert-safe mb-4 text-sm font-semibold">
          ✅ Stolen vehicle record added successfully.
        </div>
      )}
      <div className="gov-card">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="gov-label">Vehicle Registration Number *</label>
            <input name="regNumber" value={form.regNumber} onChange={handleChange} required className="gov-input" placeholder="e.g. MH12AB1234" />
          </div>
          <div>
            <label className="gov-label">Chassis Number *</label>
            <input name="chassisNumber" value={form.chassisNumber} onChange={handleChange} required className="gov-input" placeholder="e.g. MA1AA2AAZHA123456" />
          </div>
          <div>
            <label className="gov-label">Owner Name *</label>
            <input name="ownerName" value={form.ownerName} onChange={handleChange} required className="gov-input" />
          </div>
          <div>
            <label className="gov-label">Owner Mobile *</label>
            <input name="ownerMobile" value={form.ownerMobile} onChange={handleChange} required className="gov-input" pattern="[0-9]{10}" placeholder="10-digit mobile" />
          </div>
          <div>
            <label className="gov-label">FIR Number *</label>
            <input name="firNumber" value={form.firNumber} onChange={handleChange} required className="gov-input" placeholder="e.g. FIR/2025/MH/00123" />
          </div>
          <div>
            <label className="gov-label">Date Reported</label>
            <input name="dateReported" type="date" value={form.dateReported} onChange={handleChange} className="gov-input" />
          </div>
          <div className="md:col-span-2">
            <label className="gov-label">Owner Address *</label>
            <textarea name="ownerAddress" value={form.ownerAddress} onChange={handleChange} required className="gov-input" rows={2} />
          </div>
          <div className="md:col-span-2">
            <label className="gov-label">Upload ID Proof (optional)</label>
            <input type="file" className="gov-input" accept="image/*,.pdf" />
          </div>
          <div className="md:col-span-2">
            <button type="submit" className="gov-btn-primary">
              Add Stolen Vehicle
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RegisterVehicle;
