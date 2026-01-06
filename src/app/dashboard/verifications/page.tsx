"use client";

import { useSession } from "next-auth/react";
import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import Modal, { ModalActions } from "@/components/Modal";
import Toast, { useToast } from "@/components/Toast";

export default function VerificationsPage() {
  const { data: session } = useSession();
  const { toast, showToast, hideToast } = useToast();

  const [selectedVerification, setSelectedVerification] = useState<string | null>(null);
  const [pendingVerifications, setPendingVerifications] = useState([
    { id: "1", name: "Elena Vasquez", email: "elena@email.com", type: "COMPANION", submitted: "Jan 5, 2026", documents: ["ID", "Photo", "Background Check"] },
    { id: "2", name: "Marcus Webb", email: "marcus@email.com", type: "MEMBER", submitted: "Jan 4, 2026", documents: ["ID", "Photo"] },
    { id: "3", name: "Priya Sharma", email: "priya@email.com", type: "COMPANION", submitted: "Jan 3, 2026", documents: ["ID", "Photo", "Background Check", "References"] },
    { id: "4", name: "Thomas Keller", email: "thomas@email.com", type: "MEMBER", submitted: "Jan 2, 2026", documents: ["ID", "Photo"] }
  ]);

  const [recentlyProcessed] = useState([
    { id: "5", name: "Ayla Moreau", type: "COMPANION", status: "APPROVED", processedBy: "Admin", date: "Jan 1, 2026" },
    { id: "6", name: "James Hartwell", type: "MEMBER", status: "APPROVED", processedBy: "Admin", date: "Dec 30, 2025" },
    { id: "7", name: "Suspicious User", type: "MEMBER", status: "REJECTED", processedBy: "Admin", date: "Dec 28, 2025" }
  ]);

  if (!session) {
    return <div className="auth-page"><p>Loading...</p></div>;
  }

  if (!["SUPER_ADMIN", "ADMIN"].includes(session.user.role)) {
    return (
      <DashboardLayout user={session.user}>
        <div className="content-card" style={{ textAlign: "center", padding: "4rem" }}>
          <h2 style={{ border: "none", marginBottom: "1rem" }}>Access Denied</h2>
          <p style={{ color: "var(--muted)" }}>Only Admins can access verifications.</p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout user={session.user}>
      <div className="page-header">
        <h1>Verifications</h1>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="label">Pending Review</div>
          <div className="value">{pendingVerifications.length}</div>
        </div>
        <div className="stat-card">
          <div className="label">Approved This Week</div>
          <div className="value">12</div>
        </div>
        <div className="stat-card">
          <div className="label">Rejected This Week</div>
          <div className="value">2</div>
        </div>
        <div className="stat-card">
          <div className="label">Avg. Processing Time</div>
          <div className="value">18h</div>
        </div>
      </div>

      <div className="content-card">
        <h2>Pending Verifications</h2>
        <table className="data-table">
          <thead>
            <tr>
              <th>Applicant</th>
              <th>Type</th>
              <th>Submitted</th>
              <th>Documents</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {pendingVerifications.map((v) => (
              <tr key={v.id}>
                <td>
                  <div>
                    <strong>{v.name}</strong>
                    <div style={{ color: "var(--muted)", fontSize: "0.85rem" }}>{v.email}</div>
                  </div>
                </td>
                <td>
                  <span className={`status-badge ${v.type === "COMPANION" ? "pending" : "approved"}`}>
                    {v.type}
                  </span>
                </td>
                <td>{v.submitted}</td>
                <td>
                  <div style={{ display: "flex", gap: "0.25rem", flexWrap: "wrap" }}>
                    {v.documents.map((doc) => (
                      <span
                        key={doc}
                        style={{
                          padding: "0.25rem 0.5rem",
                          background: "rgba(255,255,255,0.05)",
                          borderRadius: "4px",
                          fontSize: "0.75rem"
                        }}
                      >
                        {doc}
                      </span>
                    ))}
                  </div>
                </td>
                <td>
                  <div style={{ display: "flex", gap: "0.5rem" }}>
                    <button 
                      className="btn-ghost" 
                      style={{ padding: "0.5rem 1rem" }}
                      onClick={() => setSelectedVerification(v.id)}
                    >
                      Review
                    </button>
                    <button 
                      className="btn-solid" 
                      style={{ padding: "0.5rem 1rem", background: "#2ecc71" }}
                      onClick={() => {
                        const name = v.name;
                        setPendingVerifications(prev => prev.filter(p => p.id !== v.id));
                        showToast(`${name} has been approved!`, "success");
                      }}
                    >
                      Approve
                    </button>
                    <button 
                      className="btn-ghost" 
                      style={{ padding: "0.5rem 1rem", borderColor: "#e74c3c", color: "#e74c3c" }}
                      onClick={() => {
                        const name = v.name;
                        setPendingVerifications(prev => prev.filter(p => p.id !== v.id));
                        showToast(`${name} has been rejected.`, "error");
                      }}
                    >
                      Reject
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Verification Review Modal */}
      <Modal 
        isOpen={!!selectedVerification} 
        onClose={() => setSelectedVerification(null)} 
        title="Review Application"
      >
        {(() => {
          const v = pendingVerifications.find(p => p.id === selectedVerification);
          if (!v) return null;
          return (
            <>
              <div className="detail-grid">
                <div className="detail-row">
                  <span className="detail-label">Name</span>
                  <span className="detail-value">{v.name}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Email</span>
                  <span className="detail-value">{v.email}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Type</span>
                  <span className={`status-badge ${v.type === "COMPANION" ? "pending" : "approved"}`}>{v.type}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Submitted</span>
                  <span className="detail-value">{v.submitted}</span>
                </div>
              </div>
              
              <div style={{ marginBottom: "1.5rem" }}>
                <div style={{ color: "var(--muted)", fontSize: "0.8rem", marginBottom: "0.5rem" }}>DOCUMENTS</div>
                <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                  {v.documents.map((doc) => (
                    <button
                      key={doc}
                      className="btn-ghost"
                      style={{ padding: "0.5rem 1rem" }}
                      onClick={() => showToast(`Viewing ${doc} document...`, "info")}
                    >
                      📄 {doc}
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label>Admin Notes</label>
                <textarea
                  placeholder="Add notes about this verification..."
                  rows={3}
                  style={{
                    width: "100%",
                    padding: "0.875rem 1rem",
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "var(--radius)",
                    color: "white",
                    font: "inherit",
                    resize: "vertical"
                  }}
                />
              </div>

              <ModalActions>
                <button 
                  className="btn-solid" 
                  style={{ background: "#2ecc71" }}
                  onClick={() => {
                    const name = v.name;
                    setPendingVerifications(prev => prev.filter(p => p.id !== v.id));
                    setSelectedVerification(null);
                    showToast(`${name} has been approved!`, "success");
                  }}
                >
                  Approve
                </button>
                <button 
                  className="btn-danger"
                  onClick={() => {
                    const name = v.name;
                    setPendingVerifications(prev => prev.filter(p => p.id !== v.id));
                    setSelectedVerification(null);
                    showToast(`${name} has been rejected.`, "error");
                  }}
                >
                  Reject
                </button>
                <button className="btn-ghost" onClick={() => setSelectedVerification(null)}>
                  Cancel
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

      <div className="content-card">
        <h2>Recently Processed</h2>
        <table className="data-table">
          <thead>
            <tr>
              <th>Applicant</th>
              <th>Type</th>
              <th>Decision</th>
              <th>Processed By</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {recentlyProcessed.map((v) => (
              <tr key={v.id}>
                <td><strong>{v.name}</strong></td>
                <td>{v.type}</td>
                <td>
                  <span className={`status-badge ${v.status === "APPROVED" ? "verified" : "rejected"}`}>
                    {v.status}
                  </span>
                </td>
                <td>{v.processedBy}</td>
                <td>{v.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}
