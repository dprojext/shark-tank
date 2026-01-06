"use client";

import { useSession } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import DashboardLayout from "@/components/DashboardLayout";
import Toast, { useToast } from "@/components/Toast";

export default function ReportsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const { toast, showToast, hideToast } = useToast();
  const [selectedReport, setSelectedReport] = useState<string | null>(null);
  const [showNewReportModal, setShowNewReportModal] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);

  const [reports, setReports] = useState([
    { 
      id: "RPT-001", 
      type: "SAFETY_CONCERN", 
      reporter: "Ayla Moreau", 
      subject: "Venue lighting inadequate",
      date: "Jan 4, 2026",
      status: "OPEN",
      priority: "LOW",
      description: "The venue had poor lighting in the parking area which could be a safety concern."
    },
    { 
      id: "RPT-002", 
      type: "MEMBER_BEHAVIOR", 
      reporter: "Sora Tanaka", 
      subject: "Member arrived intoxicated",
      date: "Dec 28, 2025",
      status: "RESOLVED",
      priority: "MEDIUM",
      description: "Member was visibly intoxicated upon arrival. Engagement was cancelled per safety protocol."
    },
    { 
      id: "RPT-003", 
      type: "PANIC_ALERT", 
      reporter: "Mateo Vance", 
      subject: "False alarm - phone malfunction",
      date: "Dec 22, 2025",
      status: "CLOSED",
      priority: "HIGH",
      description: "Panic button was triggered accidentally due to phone malfunction. No actual emergency."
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

  if (!["SUPER_ADMIN", "SAFETY_OFFICER"].includes(session.user.role)) {
    return (
      <DashboardLayout user={session.user}>
        <div className="content-card" style={{ textAlign: "center", padding: "4rem" }}>
          <h2 style={{ border: "none", marginBottom: "1rem" }}>Access Denied</h2>
          <p style={{ color: "var(--muted)" }}>Only Safety Officers can access reports.</p>
        </div>
      </DashboardLayout>
    );
  }

  const handleResolve = (id: string) => {
    setReports(prev => prev.map(r => r.id === id ? { ...r, status: "RESOLVED" } : r));
    setSelectedReport(null);
    showToast("Report marked as resolved!", "success");
  };

  const handleExport = (format: string) => {
    showToast(`Exporting report as ${format}...`, "info");
    setShowExportModal(false);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "HIGH": return "#e74c3c";
      case "MEDIUM": return "var(--gold)";
      case "LOW": return "#2ecc71";
      default: return "var(--muted)";
    }
  };

  return (
    <DashboardLayout user={session.user}>
      <div className="page-header">
        <h1>Safety Reports</h1>
        <button className="btn-solid" onClick={() => setShowNewReportModal(true)}>New Report</button>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="label">Open Reports</div>
          <div className="value">1</div>
        </div>
        <div className="stat-card">
          <div className="label">Resolved This Month</div>
          <div className="value">4</div>
        </div>
        <div className="stat-card">
          <div className="label">Avg Resolution Time</div>
          <div className="value">2.5h</div>
        </div>
        <div className="stat-card">
          <div className="label">High Priority</div>
          <div className="value" style={{ color: "#e74c3c" }}>0</div>
        </div>
      </div>

      <div className="content-card">
        <h2>Incident Reports</h2>
        <table className="data-table">
          <thead>
            <tr>
              <th>Report ID</th>
              <th>Type</th>
              <th>Reporter</th>
              <th>Subject</th>
              <th>Date</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((r) => (
              <tr key={r.id}>
                <td><strong>{r.id}</strong></td>
                <td>{r.type.replace("_", " ")}</td>
                <td>{r.reporter}</td>
                <td style={{ maxWidth: "200px" }}>{r.subject}</td>
                <td>{r.date}</td>
                <td>
                  <span style={{ color: getPriorityColor(r.priority), fontWeight: 500 }}>
                    {r.priority}
                  </span>
                </td>
                <td>
                  <span className={`status-badge ${r.status === "OPEN" ? "pending" : "verified"}`}>
                    {r.status}
                  </span>
                </td>
                <td>
                  <div style={{ display: "flex", gap: "0.5rem" }}>
                    <button 
                      className="btn-ghost" 
                      style={{ padding: "0.5rem 1rem" }}
                      onClick={() => setSelectedReport(r.id)}
                    >
                      View
                    </button>
                    {r.status === "OPEN" && (
                      <button 
                        className="btn-solid" 
                        style={{ padding: "0.5rem 1rem" }}
                        onClick={() => handleResolve(r.id)}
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

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
        <div className="content-card">
          <h2>Report Types</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "0.75rem", background: "rgba(255,255,255,0.02)", borderRadius: "var(--radius)" }}>
              <span>Safety Concerns</span>
              <span style={{ color: "var(--gold)" }}>12</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "0.75rem", background: "rgba(255,255,255,0.02)", borderRadius: "var(--radius)" }}>
              <span>Member Behavior</span>
              <span style={{ color: "var(--gold)" }}>8</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "0.75rem", background: "rgba(255,255,255,0.02)", borderRadius: "var(--radius)" }}>
              <span>Panic Alerts</span>
              <span style={{ color: "var(--gold)" }}>3</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "0.75rem", background: "rgba(255,255,255,0.02)", borderRadius: "var(--radius)" }}>
              <span>Venue Issues</span>
              <span style={{ color: "var(--gold)" }}>5</span>
            </div>
          </div>
        </div>

        <div className="content-card">
          <h2>Quick Actions</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            <button 
              className="btn-ghost" 
              style={{ justifyContent: "flex-start", padding: "1rem" }}
              onClick={() => setShowExportModal(true)}
            >
              📋 Generate Weekly Safety Report
            </button>
            <button 
              className="btn-ghost" 
              style={{ justifyContent: "flex-start", padding: "1rem" }}
              onClick={() => setShowExportModal(true)}
            >
              📊 Export Incident Statistics
            </button>
            <button 
              className="btn-ghost" 
              style={{ justifyContent: "flex-start", padding: "1rem" }}
              onClick={() => showToast("Configure alert thresholds in Settings", "info")}
            >
              🔔 Configure Alert Thresholds
            </button>
            <button 
              className="btn-ghost" 
              style={{ justifyContent: "flex-start", padding: "1rem" }}
              onClick={() => showToast("Emergency contacts: +1-800-SAFETY", "info")}
            >
              📞 Emergency Contact List
            </button>
          </div>
        </div>
      </div>

      {/* Report Detail Modal */}
      {selectedReport && (
        <div className="modal-overlay" onClick={() => setSelectedReport(null)}>
          <div className="modal-content" style={{ width: "600px" }} onClick={(e) => e.stopPropagation()}>
            {(() => {
              const r = reports.find(rep => rep.id === selectedReport);
              if (!r) return null;
              return (
                <>
                  <h2>Report Details</h2>
                  <div className="detail-grid">
                    <div className="detail-row">
                      <div className="label">Report ID</div>
                      <div>{r.id}</div>
                    </div>
                    <div className="detail-row">
                      <div className="label">Type</div>
                      <div>{r.type.replace("_", " ")}</div>
                    </div>
                    <div className="detail-row">
                      <div className="label">Reporter</div>
                      <div>{r.reporter}</div>
                    </div>
                    <div className="detail-row">
                      <div className="label">Date</div>
                      <div>{r.date}</div>
                    </div>
                    <div className="detail-row">
                      <div className="label">Priority</div>
                      <span style={{ color: getPriorityColor(r.priority), fontWeight: 500 }}>{r.priority}</span>
                    </div>
                    <div className="detail-row">
                      <div className="label">Status</div>
                      <span className={`status-badge ${r.status === "OPEN" ? "pending" : "verified"}`}>{r.status}</span>
                    </div>
                  </div>
                  <div className="detail-row">
                    <div className="label">Subject</div>
                    <div>{r.subject}</div>
                  </div>
                  <div className="detail-row">
                    <div className="label">Description</div>
                    <div style={{ color: "var(--smoke)" }}>{r.description}</div>
                  </div>
                  <div className="modal-actions">
                    {r.status === "OPEN" && (
                      <button className="btn-solid" onClick={() => handleResolve(r.id)}>
                        Resolve
                      </button>
                    )}
                    <button className="btn-ghost" onClick={() => setShowExportModal(true)}>
                      Export Report
                    </button>
                    <button className="btn-ghost" onClick={() => setSelectedReport(null)}>
                      Close
                    </button>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}

      {/* Export Modal */}
      {showExportModal && (
        <div className="modal-overlay" onClick={() => setShowExportModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Export Report</h2>
            <p style={{ color: "var(--muted)", marginBottom: "1.5rem" }}>Choose export format:</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <button className="btn-ghost" style={{ padding: "1rem" }} onClick={() => handleExport("PDF")}>
                📄 Export as PDF
              </button>
              <button className="btn-ghost" style={{ padding: "1rem" }} onClick={() => handleExport("CSV")}>
                📊 Export as CSV
              </button>
              <button className="btn-ghost" style={{ padding: "1rem" }} onClick={() => handleExport("Excel")}>
                📈 Export as Excel
              </button>
            </div>
            <div className="modal-actions">
              <button className="btn-ghost" onClick={() => setShowExportModal(false)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New Report Modal */}
      {showNewReportModal && (
        <div className="modal-overlay" onClick={() => setShowNewReportModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>New Report</h2>
            <div className="form-group">
              <label>Report Type</label>
              <select style={{
                width: "100%",
                padding: "0.875rem 1rem",
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "8px",
                color: "white"
              }}>
                <option value="SAFETY_CONCERN">Safety Concern</option>
                <option value="MEMBER_BEHAVIOR">Member Behavior</option>
                <option value="VENUE_ISSUE">Venue Issue</option>
                <option value="OTHER">Other</option>
              </select>
            </div>
            <div className="form-group">
              <label>Priority</label>
              <select style={{
                width: "100%",
                padding: "0.875rem 1rem",
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "8px",
                color: "white"
              }}>
                <option value="LOW">Low</option>
                <option value="MEDIUM">Medium</option>
                <option value="HIGH">High</option>
              </select>
            </div>
            <div className="form-group">
              <label>Subject</label>
              <input type="text" placeholder="Brief subject line" style={{
                width: "100%",
                padding: "0.875rem 1rem",
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "8px",
                color: "white"
              }} />
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea rows={4} placeholder="Detailed description..." style={{
                width: "100%",
                padding: "0.875rem 1rem",
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "8px",
                color: "white",
                font: "inherit",
                resize: "vertical"
              }} />
            </div>
            <div className="modal-actions">
              <button className="btn-solid" onClick={() => {
                showToast("Report submitted!", "success");
                setShowNewReportModal(false);
              }}>
                Submit Report
              </button>
              <button className="btn-ghost" onClick={() => setShowNewReportModal(false)}>
                Cancel
              </button>
            </div>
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
