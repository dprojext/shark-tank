"use client";

import { useSession } from "next-auth/react";
import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import Modal, { ModalActions } from "@/components/Modal";
import Toast, { useToast } from "@/components/Toast";

export default function CommissionsPage() {
  const { data: session } = useSession();
  const { toast, showToast, hideToast } = useToast();
  const [showExportModal, setShowExportModal] = useState(false);
  const [exportFormat, setExportFormat] = useState("csv");

  const handleExport = () => {
    // Generate clean export data
    const csvContent = `Commission Report - Shark Tank Platform
Generated: ${new Date().toLocaleDateString()}

MONTHLY BREAKDOWN
Month,Bookings,Gross Revenue,Commission (15%),Companion Payouts
January 2026,45,$89000,$13350,$75650
December 2025,52,$104000,$15600,$88400
November 2025,48,$96000,$14400,$81600
October 2025,41,$82000,$12300,$69700
September 2025,38,$76000,$11400,$64600

TOP EARNERS (This Month)
Name,Bookings,Revenue,Commission
Ayla Moreau,12,$24000,$3600
Mateo Vance,10,$28000,$4200
Sora Tanaka,8,$16000,$2400

SUMMARY
Total Commission YTD: $156,450
Commission Rate: 15%
`;
    
    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `commission-report-${new Date().toISOString().split("T")[0]}.${exportFormat}`;
    a.click();
    URL.revokeObjectURL(url);
    setShowExportModal(false);
    showToast("Report exported successfully!", "success");
  };

  if (!session) {
    return <div className="auth-page"><p>Loading...</p></div>;
  }

  if (session.user.role !== "SUPER_ADMIN") {
    return (
      <DashboardLayout user={session.user}>
        <div className="content-card" style={{ textAlign: "center", padding: "4rem" }}>
          <h2 style={{ border: "none", marginBottom: "1rem" }}>Access Denied</h2>
          <p style={{ color: "var(--muted)" }}>Only Super Admins can access commission data.</p>
        </div>
      </DashboardLayout>
    );
  }

  const monthlyData = [
    { month: "January 2026", bookings: 45, grossRevenue: 89000, commission: 13350, netPayout: 75650 },
    { month: "December 2025", bookings: 52, grossRevenue: 104000, commission: 15600, netPayout: 88400 },
    { month: "November 2025", bookings: 48, grossRevenue: 96000, commission: 14400, netPayout: 81600 },
    { month: "October 2025", bookings: 41, grossRevenue: 82000, commission: 12300, netPayout: 69700 },
    { month: "September 2025", bookings: 38, grossRevenue: 76000, commission: 11400, netPayout: 64600 }
  ];

  const topCompanions = [
    { name: "Ayla Moreau", bookings: 12, revenue: 24000, commission: 3600 },
    { name: "Mateo Vance", bookings: 10, revenue: 28000, commission: 4200 },
    { name: "Sora Tanaka", bookings: 8, revenue: 16000, commission: 2400 }
  ];

  return (
    <DashboardLayout user={session.user}>
      <div className="page-header">
        <h1>Commissions</h1>
        <button className="btn-ghost" onClick={() => setShowExportModal(true)}>Export Report</button>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="label">This Month</div>
          <div className="value" style={{ color: "var(--gold)" }}>$13,350</div>
        </div>
        <div className="stat-card">
          <div className="label">Last Month</div>
          <div className="value">$15,600</div>
        </div>
        <div className="stat-card">
          <div className="label">Year to Date</div>
          <div className="value">$156,450</div>
        </div>
        <div className="stat-card">
          <div className="label">Commission Rate</div>
          <div className="value">15%</div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "1.5rem" }}>
        <div className="content-card">
          <h2>Monthly Breakdown</h2>
          <table className="data-table">
            <thead>
              <tr>
                <th>Month</th>
                <th>Bookings</th>
                <th>Gross Revenue</th>
                <th>Commission (15%)</th>
                <th>Companion Payouts</th>
              </tr>
            </thead>
            <tbody>
              {monthlyData.map((row) => (
                <tr key={row.month}>
                  <td><strong>{row.month}</strong></td>
                  <td>{row.bookings}</td>
                  <td>${row.grossRevenue.toLocaleString()}</td>
                  <td style={{ color: "var(--gold)" }}>${row.commission.toLocaleString()}</td>
                  <td>${row.netPayout.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="content-card">
          <h2>Top Earners (This Month)</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {topCompanions.map((c, i) => (
              <div
                key={c.name}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "1rem",
                  padding: "1rem",
                  background: "rgba(255,255,255,0.02)",
                  borderRadius: "var(--radius)"
                }}
              >
                <div
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    background: i === 0 ? "var(--gold)" : i === 1 ? "#c0c0c0" : "#cd7f32",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: "600",
                    color: "var(--noir)"
                  }}
                >
                  {i + 1}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 500 }}>{c.name}</div>
                  <div style={{ color: "var(--muted)", fontSize: "0.85rem" }}>{c.bookings} bookings</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ color: "var(--gold)" }}>${c.commission.toLocaleString()}</div>
                  <div style={{ color: "var(--muted)", fontSize: "0.85rem" }}>commission</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="content-card">
        <h2>Revenue Distribution</h2>
        <div style={{ display: "flex", alignItems: "center", gap: "2rem", padding: "1rem 0" }}>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", height: "40px", borderRadius: "var(--radius)", overflow: "hidden" }}>
              <div style={{ width: "85%", background: "linear-gradient(90deg, #2ecc71, #27ae60)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 500 }}>
                Companion Payouts (85%)
              </div>
              <div style={{ width: "15%", background: "var(--gold)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 500, color: "var(--noir)" }}>
                15%
              </div>
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: "1.5rem", fontWeight: 600, color: "var(--gold)" }}>$156,450</div>
            <div style={{ color: "var(--muted)" }}>Total Commission YTD</div>
          </div>
        </div>
      </div>

      {/* Export Modal */}
      <Modal isOpen={showExportModal} onClose={() => setShowExportModal(false)} title="Export Commission Report">
        <p style={{ color: "var(--muted)", marginBottom: "1.5rem" }}>
          Generate a clean, formatted commission report for your records.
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
          </select>
        </div>
        <div style={{ 
          background: "rgba(255,255,255,0.02)", 
          padding: "1rem", 
          borderRadius: "var(--radius)",
          marginBottom: "1rem"
        }}>
          <p style={{ fontSize: "0.85rem", color: "var(--muted)", marginBottom: "0.5rem" }}>Report will include:</p>
          <ul style={{ fontSize: "0.85rem", color: "var(--muted)", paddingLeft: "1.5rem" }}>
            <li>Monthly breakdown (last 5 months)</li>
            <li>Top earners this month</li>
            <li>Commission summary</li>
          </ul>
        </div>
        <ModalActions>
          <button className="btn-solid" onClick={handleExport}>📥 Download Report</button>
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
