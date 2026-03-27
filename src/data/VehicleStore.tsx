import React, { createContext, useContext, useState, ReactNode } from "react";
import {
  StolenVehicle,
  CheckingLog,
  initialStolenVehicles,
  initialCheckingLogs,
} from "./mockData";

interface VehicleStoreType {
  stolenVehicles: StolenVehicle[];
  checkingLogs: CheckingLog[];
  addStolenVehicle: (v: Omit<StolenVehicle, "id" | "status">) => void;
  updateRecovery: (id: string, method: string, reportNumber: string) => void;
  searchVehicle: (query: string) => StolenVehicle | null;
  addCheckingLog: (log: Omit<CheckingLog, "id">) => void;
}

const VehicleStoreContext = createContext<VehicleStoreType | undefined>(undefined);

export const VehicleStoreProvider = ({ children }: { children: ReactNode }) => {
  const [stolenVehicles, setStolenVehicles] = useState<StolenVehicle[]>(initialStolenVehicles);
  const [checkingLogs, setCheckingLogs] = useState<CheckingLog[]>(initialCheckingLogs);

  const addStolenVehicle = (v: Omit<StolenVehicle, "id" | "status">) => {
    setStolenVehicles((prev) => [
      ...prev,
      { ...v, id: String(Date.now()), status: "STOLEN" },
    ]);
  };

  const updateRecovery = (id: string, method: string, reportNumber: string) => {
    setStolenVehicles((prev) =>
      prev.map((v) =>
        v.id === id
          ? { ...v, status: "RECOVERED" as const, recoveryMethod: method, recoveryReportNumber: reportNumber }
          : v
      )
    );
  };

  const searchVehicle = (query: string): StolenVehicle | null => {
    const q = query.toUpperCase().trim();
    return (
      stolenVehicles.find(
        (v) =>
          v.regNumber.toUpperCase() === q ||
          v.chassisNumber.toUpperCase() === q ||
          v.ownerMobile === q
      ) || null
    );
  };

  const addCheckingLog = (log: Omit<CheckingLog, "id">) => {
    setCheckingLogs((prev) => [{ ...log, id: String(Date.now()) }, ...prev]);
  };

  return (
    <VehicleStoreContext.Provider
      value={{ stolenVehicles, checkingLogs, addStolenVehicle, updateRecovery, searchVehicle, addCheckingLog }}
    >
      {children}
    </VehicleStoreContext.Provider>
  );
};

export const useVehicleStore = () => {
  const ctx = useContext(VehicleStoreContext);
  if (!ctx) throw new Error("useVehicleStore must be within VehicleStoreProvider");
  return ctx;
};
