"use client";

import { useSession } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import DashboardLayout from "@/components/DashboardLayout";
import Modal, { ModalActions } from "@/components/Modal";
import Toast, { useToast } from "@/components/Toast";

export default function AlertsPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const [selectedAlert, setSelectedAlert] = useState<string | null>(null);
  const { toast, showToast, hideToast } = useToast();

  const [alerts, setAlerts] = useState([
    {
      id: "PA-001",
      user: "Ayla Moreau",
      booking: "BK-4520",
      location: "Singapore",
      time: "2 min ago",
      resolved: false,
      phone: "+65 9XXX XXXX",
      venue: "Sentosa House"
    }
  ]);

  const recentCheckIns = [
    { id: "CI-101", user: "Sora Tanaka", booking: "BK-4520", status: "OK", time: "15 min ago" },
    { id: "CI-100", user: "Mateo Vance", booking: "BK-4519", status: "OK", time: "1 hour ago" },
    { id: "CI-099", user: "Ayla Moreau", booking: "BK-4518", status: "OK", time: "2 hours ago" }
  ];

  if (!session) {
    return <div className="auth-page"><p>Loading...</p></div>;
  }

  if (!["SAFETY_OFFICER", "SUPER_ADMIN"].includes(session.user.role)) {
    router.push("/dashboard");
    return null;
  }

  return (
    <DashboardLayout user={session.user}>
      <div className="page-header">
        <h1>Safety Alerts</h1>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="label">Active Alerts</div>
          <div className="value" style={{ color: alerts.length > 0 ? "#e74c3c" : "#27ae60" }}>
            {alerts.length}
          </div>
        </div>
        <div className="stat-card">
          <div className="label">Check-ins Today</div>
          <div className="value">24</div>
        </div>
        <div className="stat-card">
          <div className="label">Active Engagements</div>
          <div className="value">7</div>
        </div>
        <div className="stat-card">
          <div className="label">Avg Response Time</div>
          <div className="value">45s</div>
        </div>
      </div>

      {alerts.length > 0 && (
        <div className="content-card" style={{ borderColor: "rgba(231,76,60,0.5)", background: "rgba(231,76,60,0.05)" }}>
          <h2 style={{ color: "#e74c3c" }}>🚨 Active Panic Alerts</h2>
          <table className="data-table">
            <thead>
              <tr>
                <th>Alert ID</th>
                <th>User</th>
                <th>Booking</th>
                <th>Location</th>
                <th>Time</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {alerts.map((alert) => (
                <tr key={alert.id}>
                  <td><strong>{alert.id}</strong></td>
                  <td>{alert.user}</td>
                  <td>{alert.booking}</td>
                  <td>{alert.location}</td>
                  <td>{alert.time}</td>
                  <td>
                    <button 
                      className="btn-danger" 
                      style={{ padding: "0.5rem 1rem", fontSize: "0.8rem" }}
                      onClick={() => setSelectedAlert(alert.id)}
                    >
                      Respond Now
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Alert Response Modal */}
      <Modal 
        isOpen={!!selectedAlert} 
        onClose={() => setSelectedAlert(null)} 
        title="🚨 PANIC ALERT"
      >
        {(() => {
          const alert = alerts.find(a => a.id === selectedAlert);
          if (!alert) return null;
          return (
            <>
              <div className="detail-grid">
                <div className="detail-row">
                  <span className="detail-label">Companion</span>
                  <span className="detail-value" style={{ fontWeight: "600" }}>{alert.user}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Phone</span>
                  <span className="detail-value" style={{ color: "var(--gold)" }}>{alert.phone}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Location</span>
                  <span className="detail-value">{alert.location}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Venue</span>
                  <span className="detail-value">{alert.venue}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Booking</span>
                  <span className="detail-value">{alert.booking}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Time</span>
                  <span className="detail-value" style={{ color: "#e74c3c" }}>{alert.time}</span>
                </div>
              </div>

              <div style={{ 
                background: "rgba(231,76,60,0.1)", 
                border: "1px solid rgba(231,76,60,0.3)",
                padding: "1rem",
                borderRadius: "var(--radius)",
                marginBottom: "1.5rem"
              }}>
                <strong>Emergency Protocol:</strong>
                <ol style={{ marginTop: "0.5rem", paddingLeft: "1.25rem", lineHeight: "1.8" }}>
                  <li>Attempt to contact companion immediately</li>
                  <li>If no response, dispatch local security</li>
                  <li>Notify local authorities if required</li>
                  <li>Document all actions taken</li>
                </ol>
              </div>

              <div className="form-group">
                <label>Response Notes</label>
                <textarea
                  placeholder="Document your response actions..."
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
                  onClick={() => showToast(`Calling ${alert.phone}...`, "info")}
                >
                  📞 Call Companion
                </button>
                <button 
                  className="btn-solid" 
                  style={{ background: "#2ecc71" }}
                  onClick={() => {
                    setAlerts(prev => prev.filter(a => a.id !== alert.id));
                    setSelectedAlert(null);
                    showToast("Alert resolved and logged.", "success");
                  }}
                >
                  ✓ Mark Resolved
                </button>
                <button 
                  className="btn-ghost" 
                  onClick={() => setSelectedAlert(null)}
                >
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

      <div className="content-card">
        <h2>Recent Check-ins</h2>
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>User</th>
              <th>Booking</th>
              <th>Status</th>
              <th>Time</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {recentCheckIns.map((ci) => (
              <tr key={ci.id}>
                <td>{ci.id}</td>
                <td>{ci.user}</td>
                <td>{ci.booking}</td>
                <td><span className="status-badge verified">{ci.status}</span></td>
                <td>{ci.time}</td>
                <td>
                  <button 
                    className="btn-ghost" 
                    style={{ padding: "0.5rem 1rem" }}
                    onClick={() => router.push("/dashboard/engagements")}
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}
