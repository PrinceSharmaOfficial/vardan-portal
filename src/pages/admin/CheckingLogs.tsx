import { useVehicleStore } from "@/data/VehicleStore";

const CheckingLogs = () => {
  const { checkingLogs } = useVehicleStore();

  return (
    <div>
      <h2 className="gov-section-title">Checking Logs</h2>
      <div className="gov-card overflow-x-auto">
        <table className="gov-table">
          <thead>
            <tr>
              <th>S.No</th>
              <th>Vehicle Number</th>
              <th>Checked By</th>
              <th>Location</th>
              <th>Time</th>
              <th>Result</th>
            </tr>
          </thead>
          <tbody>
            {checkingLogs.map((log, i) => (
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
            {checkingLogs.length === 0 && (
              <tr>
                <td colSpan={6} className="text-center py-4 text-muted-foreground">
                  No checking logs found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CheckingLogs;
