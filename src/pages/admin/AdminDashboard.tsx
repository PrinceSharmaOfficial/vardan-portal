import { useVehicleStore } from "@/data/VehicleStore";
import { monthlyData } from "@/data/mockData";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const AdminDashboard = () => {
  const { stolenVehicles, checkingLogs } = useVehicleStore();
  const totalStolen = stolenVehicles.filter((v) => v.status === "STOLEN").length;
  const totalRecovered = stolenVehicles.filter((v) => v.status === "RECOVERED").length;

  return (
    <div>
      <h2 className="gov-section-title">Dashboard Overview</h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="gov-stat-card">
          <div className="text-3xl font-bold text-foreground">{stolenVehicles.length}</div>
          <div className="text-sm text-muted-foreground mt-1">Total Records</div>
        </div>
        <div className="gov-stat-card" style={{ borderTopColor: "hsl(0, 72%, 51%)" }}>
          <div className="text-3xl font-bold text-gov-red">{totalStolen}</div>
          <div className="text-sm text-muted-foreground mt-1">Stolen Vehicles</div>
        </div>
        <div className="gov-stat-card" style={{ borderTopColor: "hsl(142, 50%, 38%)" }}>
          <div className="text-3xl font-bold text-gov-green">{totalRecovered}</div>
          <div className="text-sm text-muted-foreground mt-1">Recovered Vehicles</div>
        </div>
      </div>

      {/* Chart */}
      <div className="gov-card mb-6">
        <h3 className="text-sm font-semibold mb-3">Monthly Activity (Stolen vs Recovered)</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" fontSize={12} />
              <YAxis fontSize={12} />
              <Tooltip />
              <Legend />
              <Bar dataKey="stolen" fill="#dc2626" name="Stolen" />
              <Bar dataKey="recovered" fill="#16a34a" name="Recovered" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent logs */}
      <div className="gov-card">
        <h3 className="text-sm font-semibold mb-3">Recent Checking Logs</h3>
        <div className="overflow-x-auto">
          <table className="gov-table">
            <thead>
              <tr>
                <th>S.No</th>
                <th>Vehicle No.</th>
                <th>Checked By</th>
                <th>Location</th>
                <th>Time</th>
                <th>Result</th>
              </tr>
            </thead>
            <tbody>
              {checkingLogs.slice(0, 5).map((log, i) => (
                <tr key={log.id}>
                  <td>{i + 1}</td>
                  <td className="font-mono font-medium">{log.vehicleNumber}</td>
                  <td>{log.checkedBy}</td>
                  <td>{log.location}</td>
                  <td>{log.time}</td>
                  <td>
                    <span
                      className={`text-xs font-bold px-2 py-1 ${
                        log.result === "STOLEN"
                          ? "bg-gov-red text-destructive-foreground"
                          : "bg-gov-green text-destructive-foreground"
                      }`}
                    >
                      {log.result}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
