export interface StolenVehicle {
  id: string;
  regNumber: string;
  chassisNumber: string;
  ownerName: string;
  ownerMobile: string;
  firNumber: string;
  ownerAddress: string;
  status: "STOLEN" | "RECOVERED";
  dateReported: string;
  recoveryMethod?: string;
  recoveryReportNumber?: string;
}

export interface CheckingLog {
  id: string;
  vehicleNumber: string;
  checkedBy: string;
  location: string;
  time: string;
  result: "SAFE" | "STOLEN";
}

export const initialStolenVehicles: StolenVehicle[] = [
  {
    id: "1",
    regNumber: "MH12AB1234",
    chassisNumber: "MA1AA2AAZHA123456",
    ownerName: "Rajesh Kumar Sharma",
    ownerMobile: "9876543210",
    firNumber: "FIR/2024/MH/00451",
    ownerAddress: "45, MG Road, Pune, Maharashtra",
    status: "STOLEN",
    dateReported: "2024-12-15",
  },
  {
    id: "2",
    regNumber: "DL4CAF5678",
    chassisNumber: "MB1BB3BBZHB654321",
    ownerName: "Amit Singh Verma",
    ownerMobile: "9123456780",
    firNumber: "FIR/2024/DL/00892",
    ownerAddress: "12, Connaught Place, New Delhi",
    status: "STOLEN",
    dateReported: "2025-01-03",
  },
  {
    id: "3",
    regNumber: "KA05MN9012",
    chassisNumber: "MC1CC4CCZHC789012",
    ownerName: "Suresh Babu K",
    ownerMobile: "9988776655",
    firNumber: "FIR/2024/KA/00223",
    ownerAddress: "78, Jayanagar, Bangalore, Karnataka",
    status: "RECOVERED",
    dateReported: "2024-11-20",
    recoveryMethod: "Traffic checkpoint",
    recoveryReportNumber: "REC/2025/KA/00045",
  },
  {
    id: "4",
    regNumber: "TN07GH3456",
    chassisNumber: "MD1DD5DDZHD345678",
    ownerName: "Murugan P",
    ownerMobile: "9445566778",
    firNumber: "FIR/2025/TN/00112",
    ownerAddress: "34, Anna Salai, Chennai, Tamil Nadu",
    status: "STOLEN",
    dateReported: "2025-02-10",
  },
];

export const initialCheckingLogs: CheckingLog[] = [
  { id: "1", vehicleNumber: "MH14CD5678", checkedBy: "SI Patil", location: "Pune Highway Checkpoint", time: "2025-03-25 10:30", result: "SAFE" },
  { id: "2", vehicleNumber: "MH12AB1234", checkedBy: "ASI Deshmukh", location: "Hinjewadi Toll Plaza", time: "2025-03-25 11:45", result: "STOLEN" },
  { id: "3", vehicleNumber: "DL4CAF5678", checkedBy: "Const. Yadav", location: "IGI Airport Checkpoint", time: "2025-03-24 14:20", result: "STOLEN" },
  { id: "4", vehicleNumber: "GJ01AB9999", checkedBy: "SI Mehta", location: "Ahmedabad Ring Road", time: "2025-03-24 09:15", result: "SAFE" },
  { id: "5", vehicleNumber: "KA05MN9012", checkedBy: "ASI Gowda", location: "Electronic City Checkpoint", time: "2025-03-23 16:00", result: "SAFE" },
];

export const monthlyData = [
  { month: "Oct", stolen: 12, recovered: 3 },
  { month: "Nov", stolen: 18, recovered: 5 },
  { month: "Dec", stolen: 15, recovered: 7 },
  { month: "Jan", stolen: 22, recovered: 8 },
  { month: "Feb", stolen: 14, recovered: 6 },
  { month: "Mar", stolen: 9, recovered: 4 },
];
