"use client";

import { useSession } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import DashboardLayout from "@/components/DashboardLayout";
import Toast, { useToast } from "@/components/Toast";

export default function DisputesPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const { toast, showToast, hideToast } = useToast();
  const [selectedDispute, setSelectedDispute] = useState<string | null>(null);
  const [showResolveModal, setShowResolveModal] = useState(false);
  const [resolutionType, setResolutionType] = useState("partial");
  const [resolutionNotes, setResolutionNotes] = useState("");

  const [disputes, setDisputes] = useState([
    { 
      id: "DSP-001", 
      booking: "BK-4498", 
      member: "J. Hartwell", 
      companion: "Ayla Moreau", 
      reason: "Service quality concern", 
      amount: 2200, 
      status: "OPEN", 
      filed: "Jan 4, 2026" 
    },
    { 
      id: "DSP-002", 
      booking: "BK-4485", 
      member: "R. Sterling", 
      companion: "Mateo Vance", 
      reason: "Late arrival (45 min)", 
      amount: 600, 
      status: "UNDER_REVIEW", 
      filed: "Jan 2, 2026" 
    },
    { 
      id: "DSP-003", 
      booking: "BK-4472", 
      member: "L. Chen", 
      companion: "Sora Tanaka", 
      reason: "Billing discrepancy", 
      amount: 450, 
      status: "RESOLVED", 
      filed: "Dec 28, 2025" 
    }
  ]);

  if (status === "loading") {
    return (
      <div className="auth-page">
        <div style={{ textAlign: "center" }}>
          <div className="loading-spinner" style={{ margin: "0 auto 1rem" }} />
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  if (!session) {
    router.push("/login");
    return null;
  }

  const handleResolve = (id: string) => {
    setDisputes(prev => prev.map(d => d.id === id ? { ...d, status: "RESOLVED" } : d));
    setShowResolveModal(false);
    setSelectedDispute(null);
    setResolutionNotes("");
    showToast("Dispute resolved successfully!", "success");
  };

  if (!["SUPER_ADMIN", "ADMIN"].includes(session.user.role)) {
    return (
      <DashboardLayout user={session.user}>
        <div className="content-card" style={{ textAlign: "center", padding: "4rem" }}>
          <h2 style={{ border: "none", marginBottom: "1rem" }}>Access Denied</h2>
          <p style={{ color: "var(--muted)" }}>Only Admins can access disputes.</p>
        </div>
      </DashboardLayout>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "OPEN": return "pending";
      case "UNDER_REVIEW": return "pending";
      case "RESOLVED": return "verified";
      default: return "";
    }
  };

  return (
    <DashboardLayout user={session.user}>
      <div className="page-header">
        <h1>Disputes</h1>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="label">Open Disputes</div>
          <div className="value">2</div>
        </div>
        <div className="stat-card">
          <div className="label">Under Review</div>
          <div className="value">1</div>
        </div>
        <div className="stat-card">
          <div className="label">Resolved This Month</div>
          <div className="value">5</div>
        </div>
        <div className="stat-card">
          <div className="label">Total Disputed Amount</div>
          <div className="value">$3,250</div>
        </div>
      </div>

      <div className="content-card">
        <h2>All Disputes</h2>
        <table className="data-table">
          <thead>
            <tr>
              <th>Dispute ID</th>
              <th>Booking</th>
              <th>Member</th>
              <th>Companion</th>
              <th>Reason</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Filed</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {disputes.map((d) => (
              <tr key={d.id}>
                <td><strong>{d.id}</strong></td>
                <td>{d.booking}</td>
                <td>{d.member}</td>
                <td>{d.companion}</td>
                <td style={{ maxWidth: "200px" }}>{d.reason}</td>
                <td>${d.amount.toLocaleString()}</td>
                <td>
                  <span className={`status-badge ${getStatusColor(d.status)}`}>
                    {d.status.replace("_", " ")}
                  </span>
                </td>
                <td>{d.filed}</td>
                <td>
                  <div style={{ display: "flex", gap: "0.5rem" }}>
                    <button 
                      className="btn-ghost" 
                      style={{ padding: "0.5rem 1rem" }}
                      onClick={() => setSelectedDispute(d.id)}
                    >
                      View
                    </button>
                    {d.status !== "RESOLVED" && (
                      <button 
                        className="btn-solid" 
                        style={{ padding: "0.5rem 1rem" }}
                        onClick={() => {
                          setSelectedDispute(d.id);
                          setShowResolveModal(true);
                        }}
                      >
                        Resolve
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="content-card">
        <h2>Resolution Guidelines</h2>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1.5rem" }}>
          <div style={{ padding: "1rem", background: "rgba(255,255,255,0.02)", borderRadius: "var(--radius)" }}>
            <h3 style={{ color: "var(--gold)", marginBottom: "0.5rem" }}>Full Refund</h3>
            <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
              Companion no-show, serious misconduct, or verified safety concern.
            </p>
          </div>
          <div style={{ padding: "1rem", background: "rgba(255,255,255,0.02)", borderRadius: "var(--radius)" }}>
            <h3 style={{ color: "var(--gold)", marginBottom: "0.5rem" }}>Partial Refund</h3>
            <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
              Significant lateness, service below expectations, or minor issues.
            </p>
          </div>
          <div style={{ padding: "1rem", background: "rgba(255,255,255,0.02)", borderRadius: "var(--radius)" }}>
            <h3 style={{ color: "var(--gold)", marginBottom: "0.5rem" }}>No Refund</h3>
            <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
              Member cancellation, false claims, or service delivered as agreed.
            </p>
          </div>
        </div>
      </div>

      {/* Dispute Detail Modal */}
      {selectedDispute && !showResolveModal && (
        <div className="modal-overlay" onClick={() => setSelectedDispute(null)}>
          <div className="modal-content" style={{ width: "600px" }} onClick={(e) => e.stopPropagation()}>
            {(() => {
              const d = disputes.find(disp => disp.id === selectedDispute);
              if (!d) return null;
              return (
                <>
                  <h2>Dispute Details</h2>
                  <div className="detail-grid">
                    <div className="detail-row">
                      <div className="label">Dispute ID</div>
                      <div>{d.id}</div>
                    </div>
                    <div className="detail-row">
                      <div className="label">Booking</div>
                      <div>{d.booking}</div>
                    </div>
                    <div className="detail-row">
                      <div className="label">Member</div>
                      <div>{d.member}</div>
                    </div>
                    <div className="detail-row">
                      <div className="label">Companion</div>
                      <div>{d.companion}</div>
                    </div>
                    <div className="detail-row">
                      <div className="label">Amount</div>
                      <div style={{ color: "var(--gold)" }}>${d.amount.toLocaleString()}</div>
                    </div>
                    <div className="detail-row">
                      <div className="label">Filed</div>
                      <div>{d.filed}</div>
                    </div>
                  </div>
                  <div className="detail-row">
                    <div className="label">Reason</div>
                    <div>{d.reason}</div>
                  </div>
                  <div className="detail-row">
                    <div className="label">Status</div>
                    <span className={`status-badge ${getStatusColor(d.status)}`}>{d.status.replace("_", " ")}</span>
                  </div>
                  <div className="modal-actions">
                    {d.status !== "RESOLVED" && (
                      <button className="btn-solid" onClick={() => setShowResolveModal(true)}>
                        Resolve Dispute
                      </button>
                    )}
                    <button className="btn-ghost" onClick={() => router.push("/dashboard/messages")}>
                      Message Member
                    </button>
                    <button className="btn-ghost" onClick={() => setSelectedDispute(null)}>
                      Close
                    </button>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}

      {/* Resolve Dispute Modal */}
      {showResolveModal && selectedDispute && (
        <div className="modal-overlay" onClick={() => { setShowResolveModal(false); setSelectedDispute(null); }}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Resolve Dispute</h2>
            {(() => {
              const d = disputes.find(disp => disp.id === selectedDispute);
              if (!d) return null;
              return (
                <>
                  <p style={{ color: "var(--muted)", marginBottom: "1.5rem" }}>
                    Dispute {d.id} - ${d.amount.toLocaleString()} - {d.reason}
                  </p>
                  <div className="form-group">
                    <label>Resolution Type</label>
                    <select 
                      value={resolutionType}
                      onChange={(e) => setResolutionType(e.target.value)}
                      style={{
                        width: "100%",
                        padding: "0.875rem 1rem",
                        background: "rgba(255,255,255,0.03)",
                        border: "1px solid rgba(255,255,255,0.1)",
                        borderRadius: "8px",
                        color: "white"
                      }}
                    >
                      <option value="full">Full Refund (${d.amount})</option>
                      <option value="partial">Partial Refund (${Math.round(d.amount * 0.5)})</option>
                      <option value="none">No Refund</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Resolution Notes</label>
                    <textarea
                      value={resolutionNotes}
                      onChange={(e) => setResolutionNotes(e.target.value)}
                      placeholder="Explain the resolution decision..."
                      rows={4}
                      style={{
                        width: "100%",
                        padding: "0.875rem 1rem",
                        background: "rgba(255,255,255,0.03)",
                        border: "1px solid rgba(255,255,255,0.1)",
                        borderRadius: "8px",
                        color: "white",
                        font: "inherit",
                        resize: "vertical"
                      }}
                    />
                  </div>
                  <div className="modal-actions">
                    <button className="btn-solid" onClick={() => handleResolve(d.id)}>
                      Confirm Resolution
                    </button>
                    <button className="btn-ghost" onClick={() => { setShowResolveModal(false); setSelectedDispute(null); }}>
                      Cancel
                    </button>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}

      <Toast 
        message={toast.message} 
        type={toast.type} 
        isVisible={toast.visible} 
        onClose={hideToast} 
      />
    </DashboardLayout>
  );
}
