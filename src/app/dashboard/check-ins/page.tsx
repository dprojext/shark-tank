"use client";

import { useSession } from "next-auth/react";
import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";

export default function CheckInsPage() {
  const { data: session } = useSession();

  const [activeEngagements] = useState([
    { 
      id: "1", 
      companion: "Ayla Moreau", 
      member: "G. Laurent", 
      venue: "The Obsidian Room", 
      startTime: "19:00", 
      duration: "4 hours",
      lastCheckIn: "5 min ago",
      status: "ON_TRACK"
    },
    { 
      id: "2", 
      companion: "Mateo Vance", 
      member: "S. Nakamura", 
      venue: "Sentosa House", 
      startTime: "14:00", 
      duration: "6 hours",
      lastCheckIn: "12 min ago",
      status: "ON_TRACK"
    }
  ]);

  const [recentCheckIns] = useState([
    { id: "1", companion: "Ayla Moreau", time: "21:05", message: "All good, dinner wrapping up", status: "OK" },
    { id: "2", companion: "Ayla Moreau", time: "20:05", message: "Enjoying the main course", status: "OK" },
    { id: "3", companion: "Mateo Vance", time: "19:55", message: "Check-in confirmed", status: "OK" },
    { id: "4", companion: "Ayla Moreau", time: "19:05", message: "Arrived at venue, starting engagement", status: "OK" },
    { id: "5", companion: "Mateo Vance", time: "18:55", message: "Check-in confirmed", status: "OK" },
    { id: "6", companion: "Sora Tanaka", time: "17:30", message: "Engagement completed successfully", status: "COMPLETED" }
  ]);

  if (!session) {
    return <div className="auth-page"><p>Loading...</p></div>;
  }

  if (!["SUPER_ADMIN", "SAFETY_OFFICER"].includes(session.user.role)) {
    return (
      <DashboardLayout user={session.user}>
        <div className="content-card" style={{ textAlign: "center", padding: "4rem" }}>
          <h2 style={{ border: "none", marginBottom: "1rem" }}>Access Denied</h2>
          <p style={{ color: "var(--muted)" }}>Only Safety Officers can access check-ins.</p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout user={session.user}>
      <div className="page-header">
        <h1>Safety Check-Ins</h1>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="label">Active Engagements</div>
          <div className="value">2</div>
        </div>
        <div className="stat-card">
          <div className="label">Check-Ins Today</div>
          <div className="value">24</div>
        </div>
        <div className="stat-card">
          <div className="label">Missed Check-Ins</div>
          <div className="value" style={{ color: "#2ecc71" }}>0</div>
        </div>
        <div className="stat-card">
          <div className="label">Avg Response Time</div>
          <div className="value">45s</div>
        </div>
      </div>

      <div className="content-card">
        <h2>Active Engagements</h2>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
          {activeEngagements.map((e) => (
            <div
              key={e.id}
              style={{
                padding: "1.5rem",
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(46,204,113,0.3)",
                borderRadius: "var(--radius-lg)"
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "1rem" }}>
                <div>
                  <h3 style={{ marginBottom: "0.25rem" }}>{e.companion}</h3>
                  <p style={{ color: "var(--muted)" }}>with {e.member}</p>
                </div>
                <span className="status-badge verified">{e.status.replace("_", " ")}</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem", fontSize: "0.9rem" }}>
                <div>
                  <span style={{ color: "var(--muted)" }}>Venue:</span> {e.venue}
                </div>
                <div>
                  <span style={{ color: "var(--muted)" }}>Started:</span> {e.startTime}
                </div>
                <div>
                  <span style={{ color: "var(--muted)" }}>Duration:</span> {e.duration}
                </div>
                <div>
                  <span style={{ color: "var(--muted)" }}>Last Check-In:</span>{" "}
                  <span style={{ color: "#2ecc71" }}>{e.lastCheckIn}</span>
                </div>
              </div>
              <div style={{ display: "flex", gap: "0.5rem", marginTop: "1rem" }}>
                <button className="btn-ghost" style={{ flex: 1, padding: "0.5rem" }}>
                  View Details
                </button>
                <button className="btn-ghost" style={{ flex: 1, padding: "0.5rem" }}>
                  Contact Companion
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="content-card">
        <h2>Recent Check-Ins</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          {recentCheckIns.map((c) => (
            <div
              key={c.id}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "1rem",
                padding: "0.75rem 1rem",
                background: "rgba(255,255,255,0.02)",
                borderRadius: "var(--radius)"
              }}
            >
              <div
                style={{
                  width: "10px",
                  height: "10px",
                  borderRadius: "50%",
                  background: c.status === "OK" ? "#2ecc71" : c.status === "COMPLETED" ? "var(--gold)" : "#e74c3c"
                }}
              />
              <span style={{ width: "60px", color: "var(--muted)", fontSize: "0.85rem" }}>{c.time}</span>
              <span style={{ width: "120px", fontWeight: 500 }}>{c.companion}</span>
              <span style={{ flex: 1, color: "var(--smoke)" }}>{c.message}</span>
              <span className={`status-badge ${c.status === "OK" ? "verified" : c.status === "COMPLETED" ? "approved" : "pending"}`}>
                {c.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
