import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import CustomerDashboard from "./pages/CustomerDashboard";
import AskQuery from "./pages/AskQuery";
import ResponseView from "./pages/ResponseView";
import Comparison from "./pages/Comparison";
import AdminDashboard from "./pages/AdminDashboard";
import ComplianceView from "./pages/ComplianceView";
import AuditLogs from "./pages/AuditLogs";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/customer" element={<CustomerDashboard />} />
        <Route path="/ask" element={<AskQuery />} />
        <Route path="/response" element={<ResponseView />} />
        <Route path="/compare" element={<Comparison />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/compliance" element={<ComplianceView />} />
        <Route path="/audit" element={<AuditLogs />} />
      </Routes>
    </BrowserRouter>
  );
}
