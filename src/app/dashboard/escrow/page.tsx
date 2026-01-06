"use client";

import { useSession } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import DashboardLayout from "@/components/DashboardLayout";
import Modal, { ModalActions } from "@/components/Modal";
import Toast, { useToast } from "@/components/Toast";

export default function EscrowPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const { toast, showToast, hideToast } = useToast();
  const [selectedEscrow, setSelectedEscrow] = useState<string | null>(null);

  const [escrowRecords, setEscrowRecords] = useState([
    { id: "ESC-001", booking: "BK-4521", amount: 2000, platformFee: 300, companionPayout: 1700, status: "HELD", companion: "Ayla Moreau" },
    { id: "ESC-002", booking: "BK-4520", amount: 1600, platformFee: 240, companionPayout: 1360, status: "HELD", companion: "Sora Tanaka" },
    { id: "ESC-003", booking: "BK-4519", amount: 4000, platformFee: 600, companionPayout: 3400, status: "RELEASED", companion: "Mateo Vance" },
    { id: "ESC-004", booking: "BK-4515", amount: 2200, platformFee: 330, companionPayout: 1870, status: "RELEASED", companion: "Ayla Moreau" },
  ]);

  if (!session) {
    return <div className="auth-page"><p>Loading...</p></div>;
  }

  if (session.user.role !== "SUPER_ADMIN") {
    router.push("/dashboard");
    return null;
  }

  const heldTotal = escrowRecords.filter(r => r.status === "HELD").reduce((sum, r) => sum + r.amount, 0);
  const pendingCount = escrowRecords.filter(r => r.status === "HELD").length;

  const handleRelease = (id: string) => {
    setEscrowRecords(prev => prev.map(r => r.id === id ? { ...r, status: "RELEASED" } : r));
    setSelectedEscrow(null);
    showToast("Escrow released! Payout initiated to companion.", "success");
  };

  return (
    <DashboardLayout user={session.user}>
      <div className="page-header">
        <h1>Escrow Management</h1>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="label">Total in Escrow</div>
          <div className="value">${heldTotal.toLocaleString()}</div>
        </div>
        <div className="stat-card">
          <div className="label">Pending Release</div>
          <div className="value">{pendingCount}</div>
        </div>
        <div className="stat-card">
          <div className="label">Released This Month</div>
          <div className="value">$42,500</div>
        </div>
        <div className="stat-card">
          <div className="label">Disputed</div>
          <div className="value">0</div>
        </div>
      </div>

      <div className="content-card">
        <h2>Escrow Records</h2>
        <table className="data-table">
          <thead>
            <tr>
              <th>Escrow ID</th>
              <th>Booking</th>
              <th>Companion</th>
              <th>Total Amount</th>
              <th>Platform Fee (15%)</th>
              <th>Companion Payout</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {escrowRecords.map((record) => (
              <tr key={record.id} style={{ cursor: "pointer" }} onClick={() => setSelectedEscrow(record.id)}>
                <td>{record.id}</td>
                <td>{record.booking}</td>
                <td>{record.companion}</td>
                <td>${record.amount.toLocaleString()}</td>
                <td>${record.platformFee.toLocaleString()}</td>
                <td style={{ color: "var(--gold)" }}>${record.companionPayout.toLocaleString()}</td>
                <td>
                  <span className={`status-badge ${record.status === "HELD" ? "pending" : "verified"}`}>
                    {record.status}
                  </span>
                </td>
                <td>
                  {record.status === "HELD" && (
                    <button 
                      className="btn-solid" 
                      style={{ padding: "0.5rem 1rem", background: "#2ecc71" }}
                      onClick={(e) => { e.stopPropagation(); handleRelease(record.id); }}
                    >
                      Release
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Escrow Detail Modal */}
      <Modal 
        isOpen={!!selectedEscrow} 
        onClose={() => setSelectedEscrow(null)} 
        title="Escrow Details"
      >
        {(() => {
          const record = escrowRecords.find(r => r.id === selectedEscrow);
          if (!record) return null;
          return (
            <>
              <div className="detail-grid">
                <div className="detail-row">
                  <span className="detail-label">Escrow ID</span>
                  <span className="detail-value">{record.id}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Booking</span>
                  <span className="detail-value">{record.booking}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Companion</span>
                  <span className="detail-value">{record.companion}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Status</span>
                  <span className={`status-badge ${record.status === "HELD" ? "pending" : "verified"}`}>
                    {record.status}
                  </span>
                </div>
              </div>

              <div style={{ 
                background: "rgba(255,255,255,0.02)", 
                padding: "1rem",
                borderRadius: "var(--radius)",
                marginBottom: "1.5rem"
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.5rem" }}>
                  <span>Total Amount</span>
                  <span>${record.amount.toLocaleString()}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.5rem", color: "var(--muted)" }}>
                  <span>Platform Fee (15%)</span>
                  <span>-${record.platformFee.toLocaleString()}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", paddingTop: "0.5rem", borderTop: "1px solid rgba(255,255,255,0.1)", fontWeight: "600" }}>
                  <span>Companion Payout</span>
                  <span style={{ color: "var(--gold)" }}>${record.companionPayout.toLocaleString()}</span>
                </div>
              </div>

              <ModalActions>
                {record.status === "HELD" && (
                  <button 
                    className="btn-solid" 
                    style={{ background: "#2ecc71" }}
                    onClick={() => handleRelease(record.id)}
                  >
                    Release Funds
                  </button>
                )}
                <button 
                  className="btn-ghost" 
                  onClick={() => router.push("/dashboard/bookings")}
                >
                  View Booking
                </button>
                <button className="btn-ghost" onClick={() => setSelectedEscrow(null)}>
                  Close
                </button>
              </ModalActions>
            </>
          );
        })()}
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
