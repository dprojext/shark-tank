"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import DashboardLayout from "@/components/DashboardLayout";
import Modal, { ModalActions } from "@/components/Modal";
import Toast, { useToast } from "@/components/Toast";

export default function EngagementsPage() {
  const { data: session } = useSession();
  const { toast, showToast, hideToast } = useToast();
  const [selectedEngagement, setSelectedEngagement] = useState<string | null>(null);
  const [showCallModal, setShowCallModal] = useState(false);
  const [callTarget, setCallTarget] = useState("");

  if (!session) {
    return <div className="auth-page"><p>Loading...</p></div>;
  }

  if (!["SUPER_ADMIN", "SAFETY_OFFICER"].includes(session.user.role)) {
    return (
      <DashboardLayout user={session.user}>
        <div className="content-card" style={{ textAlign: "center", padding: "4rem" }}>
          <h2 style={{ border: "none", marginBottom: "1rem" }}>Access Denied</h2>
          <p style={{ color: "var(--muted)" }}>Only Safety Officers can access engagements.</p>
        </div>
      </DashboardLayout>
    );
  }

  const engagements = [
    { 
      id: "ENG-001", 
      companion: "Ayla Moreau", 
      member: "G. Laurent", 
      venue: "The Obsidian Room, London",
      date: "Jan 5, 2026",
      time: "19:00 - 23:00",
      status: "IN_PROGRESS",
      checkIns: 3,
      alerts: 0
    },
    { 
      id: "ENG-002", 
      companion: "Mateo Vance", 
      member: "S. Nakamura", 
      venue: "Sentosa House, Singapore",
      date: "Jan 5, 2026",
      time: "14:00 - 20:00",
      status: "IN_PROGRESS",
      checkIns: 5,
      alerts: 0
    },
    { 
      id: "ENG-003", 
      companion: "Sora Tanaka", 
      member: "M. Chen", 
      venue: "Galerie Noir, Paris",
      date: "Jan 4, 2026",
      time: "18:00 - 22:00",
      status: "COMPLETED",
      checkIns: 4,
      alerts: 0
    },
    { 
      id: "ENG-004", 
      companion: "Ayla Moreau", 
      member: "A. Rothschild", 
      venue: "Private Residence, Monaco",
      date: "Jan 3, 2026",
      time: "20:00 - 02:00",
      status: "COMPLETED",
      checkIns: 6,
      alerts: 0
    },
    { 
      id: "ENG-005", 
      companion: "Mateo Vance", 
      member: "J. Hartwell", 
      venue: "Azure Terrace, Monaco",
      date: "Jan 2, 2026",
      time: "12:00 - 18:00",
      status: "FLAGGED",
      checkIns: 4,
      alerts: 1
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "IN_PROGRESS": return "pending";
      case "COMPLETED": return "verified";
      case "FLAGGED": return "rejected";
      default: return "";
    }
  };

  return (
    <DashboardLayout user={session.user}>
      <div className="page-header">
        <h1>Engagements</h1>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="label">Active Now</div>
          <div className="value">2</div>
        </div>
        <div className="stat-card">
          <div className="label">Completed Today</div>
          <div className="value">3</div>
        </div>
        <div className="stat-card">
          <div className="label">This Week</div>
          <div className="value">18</div>
        </div>
        <div className="stat-card">
          <div className="label">Flagged</div>
          <div className="value" style={{ color: "#e74c3c" }}>1</div>
        </div>
      </div>

      <div className="content-card">
        <h2>All Engagements</h2>
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Companion</th>
              <th>Member</th>
              <th>Venue</th>
              <th>Date</th>
              <th>Time</th>
              <th>Check-Ins</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {engagements.map((e) => (
              <tr key={e.id}>
                <td><strong>{e.id}</strong></td>
                <td>{e.companion}</td>
                <td>{e.member}</td>
                <td style={{ maxWidth: "180px" }}>{e.venue}</td>
                <td>{e.date}</td>
                <td>{e.time}</td>
                <td>
                  <span style={{ color: e.alerts > 0 ? "#e74c3c" : "#2ecc71" }}>
                    {e.checkIns} {e.alerts > 0 && `(${e.alerts} alert)`}
                  </span>
                </td>
                <td>
                  <span className={`status-badge ${getStatusBadge(e.status)}`}>
                    {e.status.replace("_", " ")}
                  </span>
                </td>
                <td>
                  <div style={{ display: "flex", gap: "0.5rem" }}>
                    <button 
                      className="btn-ghost" 
                      style={{ padding: "0.5rem 1rem" }}
                      onClick={() => setSelectedEngagement(e.id)}
                    >
                      View
                    </button>
                    <button 
                      className="btn-ghost" 
                      style={{ padding: "0.5rem 1rem" }}
                      onClick={() => { setCallTarget(e.companion); setShowCallModal(true); }}
                    >
                      Call
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Engagement Detail Modal */}
      <Modal 
        isOpen={!!selectedEngagement} 
        onClose={() => setSelectedEngagement(null)} 
        title="Engagement Details"
      >
        {(() => {
          const e = engagements.find(eng => eng.id === selectedEngagement);
          if (!e) return null;
          return (
            <>
              <div className="detail-grid">
                <div className="detail-row">
                  <span className="detail-label">Engagement ID</span>
                  <span className="detail-value">{e.id}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Companion</span>
                  <span className="detail-value">{e.companion}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Member</span>
                  <span className="detail-value">{e.member}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Venue</span>
                  <span className="detail-value">{e.venue}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Date</span>
                  <span className="detail-value">{e.date}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Time</span>
                  <span className="detail-value">{e.time}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Check-Ins</span>
                  <span className="detail-value">{e.checkIns}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Alerts</span>
                  <span className="detail-value" style={{ color: e.alerts > 0 ? "#e74c3c" : "#2ecc71" }}>
                    {e.alerts}
                  </span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Status</span>
                  <span className={`status-badge ${getStatusBadge(e.status)}`}>
                    {e.status.replace("_", " ")}
                  </span>
                </div>
              </div>
              <ModalActions>
                <button className="btn-solid" onClick={() => { setCallTarget(e.companion); setShowCallModal(true); setSelectedEngagement(null); }}>
                  📞 Call Companion
                </button>
                <button className="btn-ghost" onClick={() => showToast("Sending message to member...", "info")}>
                  💬 Message Member
                </button>
                {e.status === "FLAGGED" && (
                  <button className="btn-danger" onClick={() => showToast("Escalating to authorities...", "warning")}>
                    🚨 Escalate
                  </button>
                )}
                <button className="btn-ghost" onClick={() => setSelectedEngagement(null)}>Close</button>
              </ModalActions>
            </>
          );
        })()}
      </Modal>

      {/* Call Companion Modal */}
      <Modal 
        isOpen={showCallModal} 
        onClose={() => setShowCallModal(false)} 
        title="Call Companion"
      >
        <p style={{ color: "var(--muted)", marginBottom: "1.5rem" }}>
          Initiating secure call to <strong>{callTarget}</strong>
        </p>
        <div style={{ 
          background: "rgba(255,255,255,0.02)", 
          padding: "2rem", 
          borderRadius: "var(--radius)", 
          textAlign: "center",
          marginBottom: "1.5rem"
        }}>
          <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>📞</div>
          <p style={{ color: "var(--gold)", fontSize: "1.2rem" }}>Connecting...</p>
          <p style={{ color: "var(--muted)", fontSize: "0.85rem" }}>Call will be recorded for safety purposes</p>
        </div>
        <ModalActions>
          <button className="btn-danger" onClick={() => { setShowCallModal(false); showToast("Call ended", "info"); }}>
            End Call
          </button>
          <button className="btn-ghost" onClick={() => setShowCallModal(false)}>Cancel</button>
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
