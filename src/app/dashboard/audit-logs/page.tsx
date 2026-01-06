"use client";

import { useSession } from "next-auth/react";
import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import Modal, { ModalActions } from "@/components/Modal";
import Toast, { useToast } from "@/components/Toast";

export default function AuditLogsPage() {
  const { data: session } = useSession();
  const { toast, showToast, hideToast } = useToast();
  const [showExportModal, setShowExportModal] = useState(false);
  const [exportFormat, setExportFormat] = useState("csv");

  const handleExportLogs = () => {
    const csvContent = `Audit Log Export - Shark Tank Platform
Generated: ${new Date().toLocaleString()}

AUDIT LOG ENTRIES
Timestamp,Action,Actor,Target,IP Address
"Jan 5, 2026 14:32:15",USER_LOGIN,imperial@sharktank.io,-,192.168.1.1
"Jan 5, 2026 12:15:00",BOOKING_CREATED,guest@sharktank.io,BK-4521,10.0.0.45
"Jan 5, 2026 11:45:30",USER_VERIFIED,admin@sharktank.io,elena@email.com,192.168.1.2
"Jan 5, 2026 09:00:00",ESCROW_RELEASED,SYSTEM,ESC-003,-
"Jan 4, 2026 22:15:45",PANIC_ALERT,ayla@sharktank.io,BK-4518,Mobile
"Jan 4, 2026 16:30:00",SETTINGS_UPDATED,imperial@sharktank.io,commission_rate,192.168.1.1
"Jan 4, 2026 14:20:00",USER_SUSPENDED,admin@sharktank.io,suspicious@email.com,192.168.1.2
"Jan 3, 2026 10:00:00",VENUE_APPROVED,admin@sharktank.io,Azure Terrace,192.168.1.2
"Jan 2, 2026 00:00:00",PAYOUT_PROCESSED,SYSTEM,mateo@sharktank.io,-
"Dec 28, 2025 15:45:00",DISPUTE_RESOLVED,admin@sharktank.io,DSP-003,192.168.1.2

Total Entries: 10
`;
    
    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `audit-logs-${new Date().toISOString().split("T")[0]}.${exportFormat}`;
    a.click();
    URL.revokeObjectURL(url);
    setShowExportModal(false);
    showToast("Audit logs exported successfully!", "success");
  };

  const [logs] = useState([
    { id: "1", action: "USER_LOGIN", actor: "imperial@sharktank.io", target: "-", ip: "192.168.1.1", timestamp: "Jan 5, 2026 14:32:15" },
    { id: "2", action: "BOOKING_CREATED", actor: "guest@sharktank.io", target: "BK-4521", ip: "10.0.0.45", timestamp: "Jan 5, 2026 12:15:00" },
    { id: "3", action: "USER_VERIFIED", actor: "admin@sharktank.io", target: "elena@email.com", ip: "192.168.1.2", timestamp: "Jan 5, 2026 11:45:30" },
    { id: "4", action: "ESCROW_RELEASED", actor: "SYSTEM", target: "ESC-003", ip: "-", timestamp: "Jan 5, 2026 09:00:00" },
    { id: "5", action: "PANIC_ALERT", actor: "ayla@sharktank.io", target: "BK-4518", ip: "Mobile", timestamp: "Jan 4, 2026 22:15:45" },
    { id: "6", action: "SETTINGS_UPDATED", actor: "imperial@sharktank.io", target: "commission_rate", ip: "192.168.1.1", timestamp: "Jan 4, 2026 16:30:00" },
    { id: "7", action: "USER_SUSPENDED", actor: "admin@sharktank.io", target: "suspicious@email.com", ip: "192.168.1.2", timestamp: "Jan 4, 2026 14:20:00" },
    { id: "8", action: "VENUE_APPROVED", actor: "admin@sharktank.io", target: "Azure Terrace", ip: "192.168.1.2", timestamp: "Jan 3, 2026 10:00:00" },
    { id: "9", action: "PAYOUT_PROCESSED", actor: "SYSTEM", target: "mateo@sharktank.io", ip: "-", timestamp: "Jan 2, 2026 00:00:00" },
    { id: "10", action: "DISPUTE_RESOLVED", actor: "admin@sharktank.io", target: "DSP-003", ip: "192.168.1.2", timestamp: "Dec 28, 2025 15:45:00" }
  ]);

  const [filter, setFilter] = useState("ALL");

  if (!session) {
    return <div className="auth-page"><p>Loading...</p></div>;
  }

  if (session.user.role !== "SUPER_ADMIN") {
    return (
      <DashboardLayout user={session.user}>
        <div className="content-card" style={{ textAlign: "center", padding: "4rem" }}>
          <h2 style={{ border: "none", marginBottom: "1rem" }}>Access Denied</h2>
          <p style={{ color: "var(--muted)" }}>Only Super Admins can access audit logs.</p>
        </div>
      </DashboardLayout>
    );
  }

  const actionTypes = ["ALL", "USER_LOGIN", "BOOKING_CREATED", "USER_VERIFIED", "ESCROW_RELEASED", "PANIC_ALERT", "SETTINGS_UPDATED"];

  const getActionColor = (action: string) => {
    if (action.includes("PANIC") || action.includes("SUSPENDED")) return "#e74c3c";
    if (action.includes("VERIFIED") || action.includes("APPROVED") || action.includes("RELEASED")) return "#2ecc71";
    if (action.includes("SETTINGS") || action.includes("UPDATED")) return "var(--gold)";
    return "var(--smoke)";
  };

  const filteredLogs = filter === "ALL" ? logs : logs.filter((l) => l.action === filter);

  return (
    <DashboardLayout user={session.user}>
      <div className="page-header">
        <h1>Audit Logs</h1>
        <button className="btn-ghost" onClick={() => setShowExportModal(true)}>Export Logs</button>
      </div>

      <div className="content-card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
          <h2 style={{ border: "none", padding: 0, margin: 0 }}>Activity Log</h2>
          <div style={{ display: "flex", gap: "0.5rem" }}>
            {actionTypes.map((type) => (
              <button
                key={type}
                onClick={() => setFilter(type)}
                style={{
                  padding: "0.5rem 1rem",
                  background: filter === type ? "var(--gold)" : "rgba(255,255,255,0.05)",
                  border: "none",
                  borderRadius: "var(--radius)",
                  color: filter === type ? "var(--noir)" : "var(--smoke)",
                  cursor: "pointer",
                  fontSize: "0.8rem"
                }}
              >
                {type.replace("_", " ")}
              </button>
            ))}
          </div>
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th>Timestamp</th>
              <th>Action</th>
              <th>Actor</th>
              <th>Target</th>
              <th>IP Address</th>
            </tr>
          </thead>
          <tbody>
            {filteredLogs.map((log) => (
              <tr key={log.id}>
                <td style={{ fontFamily: "monospace", fontSize: "0.85rem" }}>{log.timestamp}</td>
                <td>
                  <span style={{ color: getActionColor(log.action), fontWeight: 500 }}>
                    {log.action}
                  </span>
                </td>
                <td>{log.actor}</td>
                <td>{log.target}</td>
                <td style={{ fontFamily: "monospace", color: "var(--muted)" }}>{log.ip}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div style={{ display: "flex", justifyContent: "center", gap: "0.5rem", marginTop: "1.5rem" }}>
          <button className="btn-ghost" style={{ padding: "0.5rem 1rem" }}>← Previous</button>
          <span style={{ padding: "0.5rem 1rem", color: "var(--muted)" }}>Page 1 of 24</span>
          <button className="btn-ghost" style={{ padding: "0.5rem 1rem" }}>Next →</button>
        </div>
      </div>

      {/* Export Modal */}
      <Modal isOpen={showExportModal} onClose={() => setShowExportModal(false)} title="Export Audit Logs">
        <p style={{ color: "var(--muted)", marginBottom: "1.5rem" }}>
          Export audit logs for compliance and record-keeping.
        </p>
        <div className="form-group">
          <label>Export Format</label>
          <select 
            value={exportFormat} 
            onChange={(e) => setExportFormat(e.target.value)}
            style={{
              width: "100%",
              padding: "0.875rem 1rem",
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "8px",
              color: "white"
            }}
          >
            <option value="csv">CSV (Spreadsheet)</option>
            <option value="txt">TXT (Plain Text)</option>
            <option value="json">JSON (Structured Data)</option>
          </select>
        </div>
        <div style={{ 
          background: "rgba(255,255,255,0.02)", 
          padding: "1rem", 
          borderRadius: "var(--radius)",
          marginBottom: "1rem"
        }}>
          <p style={{ fontSize: "0.85rem", color: "var(--muted)", marginBottom: "0.5rem" }}>Export includes:</p>
          <ul style={{ fontSize: "0.85rem", color: "var(--muted)", paddingLeft: "1.5rem" }}>
            <li>All log entries with timestamps</li>
            <li>Actor and target information</li>
            <li>IP addresses for security audit</li>
          </ul>
        </div>
        <ModalActions>
          <button className="btn-solid" onClick={handleExportLogs}>📥 Export Logs</button>
          <button className="btn-ghost" onClick={() => setShowExportModal(false)}>Cancel</button>
        </ModalActions>
      </Modal>

      <Toast 
        message={toast.message} 
        type={toast.type} 
        isVisible={toast.visible} 
        onClose={hideToast} 
      />
    </DashboardLayout>
  );
}
