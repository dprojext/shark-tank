"use client";

import { useSession } from "next-auth/react";
import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";

export default function AdminDashboardPage() {
  const { data: session } = useSession();
  const [timeRange, setTimeRange] = useState("30d");

  if (!session) {
    return <div className="auth-page"><p>Loading...</p></div>;
  }

  if (session.user.role !== "SUPER_ADMIN") {
    return (
      <DashboardLayout user={session.user}>
        <div className="content-card" style={{ textAlign: "center", padding: "4rem" }}>
          <h2 style={{ border: "none", marginBottom: "1rem" }}>Access Denied</h2>
          <p style={{ color: "var(--muted)" }}>Only Super Admins can access this dashboard.</p>
        </div>
      </DashboardLayout>
    );
  }

  const stats = {
    totalRevenue: 847290,
    monthlyRevenue: 89000,
    platformCommission: 127093,
    activeMembers: 1247,
    activeCompanions: 89,
    pendingVerifications: 23,
    activeBookings: 7,
    completedBookings: 1842,
    disputeRate: 0.8,
    avgBookingValue: 2200,
    escrowHeld: 45600,
    pendingPayouts: 32400
  };

  const recentActivity = [
    { type: "booking", message: "New booking created", user: "G. Laurent", amount: 2400, time: "5 min ago" },
    { type: "payout", message: "Payout processed", user: "Ayla Moreau", amount: 6800, time: "1 hour ago" },
    { type: "verification", message: "Companion verified", user: "Elena Vasquez", time: "2 hours ago" },
    { type: "alert", message: "Panic alert resolved", user: "Safety Team", time: "3 hours ago" },
    { type: "dispute", message: "Dispute opened", user: "R. Sterling", amount: 600, time: "5 hours ago" },
    { type: "signup", message: "New member registered", user: "Anonymous", time: "6 hours ago" }
  ];

  const pendingApprovals = [
    { id: "1", name: "Elena Vasquez", type: "COMPANION", submitted: "2 days ago", documents: 4 },
    { id: "2", name: "Marcus Webb", type: "MEMBER", submitted: "3 days ago", documents: 2 },
    { id: "3", name: "Priya Sharma", type: "COMPANION", submitted: "4 days ago", documents: 5 }
  ];

  const topCompanions = [
    { name: "Ayla Moreau", bookings: 12, revenue: 24000, rating: 4.9 },
    { name: "Mateo Vance", bookings: 10, revenue: 28000, rating: 4.8 },
    { name: "Sora Tanaka", bookings: 8, revenue: 16000, rating: 5.0 }
  ];

  const revenueByCity = [
    { city: "London", revenue: 245000, bookings: 112 },
    { city: "Paris", revenue: 198000, bookings: 89 },
    { city: "New York", revenue: 176000, bookings: 78 },
    { city: "Milan", revenue: 124000, bookings: 56 },
    { city: "Singapore", revenue: 104290, bookings: 47 }
  ];

  return (
    <DashboardLayout user={session.user}>
      <div className="page-header">
        <h1>Admin Command Center</h1>
        <div style={{ display: "flex", gap: "0.5rem" }}>
          {["7d", "30d", "90d", "1y"].map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              style={{
                padding: "0.5rem 1rem",
                background: timeRange === range ? "var(--gold)" : "rgba(255,255,255,0.05)",
                color: timeRange === range ? "var(--night)" : "white",
                border: "none",
                borderRadius: "var(--radius)",
                cursor: "pointer",
                fontSize: "0.85rem"
              }}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* Key Metrics */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1rem", marginBottom: "1.5rem" }}>
        <div className="stat-card" style={{ borderLeft: "3px solid var(--gold)" }}>
          <div className="label">Total Revenue</div>
          <div className="value">${stats.totalRevenue.toLocaleString()}</div>
          <div className="change" style={{ color: "var(--success)" }}>+12.5% vs last period</div>
        </div>
        <div className="stat-card" style={{ borderLeft: "3px solid var(--success)" }}>
          <div className="label">Platform Commission</div>
          <div className="value">${stats.platformCommission.toLocaleString()}</div>
          <div className="change">15% rate</div>
        </div>
        <div className="stat-card" style={{ borderLeft: "3px solid #3498db" }}>
          <div className="label">Active Members</div>
          <div className="value">{stats.activeMembers.toLocaleString()}</div>
          <div className="change" style={{ color: "var(--success)" }}>+48 this month</div>
        </div>
        <div className="stat-card" style={{ borderLeft: "3px solid #9b59b6" }}>
          <div className="label">Active Companions</div>
          <div className="value">{stats.activeCompanions}</div>
          <div className="change" style={{ color: "var(--success)" }}>+5 this month</div>
        </div>
      </div>

      {/* Secondary Metrics */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1rem", marginBottom: "1.5rem" }}>
        <div className="stat-card">
          <div className="label">Pending Verifications</div>
          <div className="value" style={{ color: stats.pendingVerifications > 10 ? "var(--gold)" : "white" }}>
            {stats.pendingVerifications}
          </div>
        </div>
        <div className="stat-card">
          <div className="label">Active Bookings</div>
          <div className="value">{stats.activeBookings}</div>
        </div>
        <div className="stat-card">
          <div className="label">Escrow Held</div>
          <div className="value">${stats.escrowHeld.toLocaleString()}</div>
        </div>
        <div className="stat-card">
          <div className="label">Dispute Rate</div>
          <div className="value" style={{ color: stats.disputeRate < 2 ? "var(--success)" : "var(--danger)" }}>
            {stats.disputeRate}%
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "1.5rem" }}>
        {/* Left Column */}
        <div>
          {/* Revenue by City */}
          <div className="content-card" style={{ marginBottom: "1.5rem" }}>
            <h2>Revenue by City</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {revenueByCity.map((city, i) => (
                <div key={city.city} style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                  <span style={{ width: "100px", fontWeight: "500" }}>{city.city}</span>
                  <div style={{ flex: 1, background: "rgba(255,255,255,0.05)", borderRadius: "4px", height: "24px", overflow: "hidden" }}>
                    <div 
                      style={{ 
                        width: `${(city.revenue / revenueByCity[0].revenue) * 100}%`,
                        height: "100%",
                        background: `linear-gradient(90deg, var(--gold), ${i === 0 ? "#e8c068" : "rgba(199,157,75,0.6)"})`,
                        borderRadius: "4px"
                      }} 
                    />
                  </div>
                  <span style={{ width: "100px", textAlign: "right", color: "var(--gold)" }}>
                    ${(city.revenue / 1000).toFixed(0)}k
                  </span>
                  <span style={{ width: "80px", textAlign: "right", color: "var(--muted)", fontSize: "0.85rem" }}>
                    {city.bookings} bookings
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="content-card">
            <h2>Live Activity Feed</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {recentActivity.map((activity, i) => (
                <div 
                  key={i} 
                  style={{ 
                    display: "flex", 
                    alignItems: "center", 
                    gap: "1rem",
                    padding: "1rem",
                    background: "rgba(255,255,255,0.02)",
                    borderRadius: "var(--radius)",
                    borderLeft: `3px solid ${
                      activity.type === "booking" ? "var(--gold)" :
                      activity.type === "payout" ? "var(--success)" :
                      activity.type === "alert" ? "var(--danger)" :
                      activity.type === "dispute" ? "#e67e22" :
                      "#3498db"
                    }`
                  }}
                >
                  <div style={{ 
                    width: "40px", 
                    height: "40px", 
                    borderRadius: "50%", 
                    background: "rgba(255,255,255,0.05)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.2rem"
                  }}>
                    {activity.type === "booking" && "📅"}
                    {activity.type === "payout" && "💰"}
                    {activity.type === "verification" && "✓"}
                    {activity.type === "alert" && "🚨"}
                    {activity.type === "dispute" && "⚠️"}
                    {activity.type === "signup" && "👤"}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: "500" }}>{activity.message}</div>
                    <div style={{ fontSize: "0.85rem", color: "var(--muted)" }}>{activity.user}</div>
                  </div>
                  {activity.amount && (
                    <div style={{ color: "var(--gold)", fontWeight: "600" }}>
                      ${activity.amount.toLocaleString()}
                    </div>
                  )}
                  <div style={{ color: "var(--muted)", fontSize: "0.85rem" }}>{activity.time}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div>
          {/* Pending Approvals */}
          <div className="content-card" style={{ marginBottom: "1.5rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
              <h2 style={{ margin: 0, border: "none", padding: 0 }}>Pending Approvals</h2>
              <span className="status-badge pending">{pendingApprovals.length}</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {pendingApprovals.map((approval) => (
                <div 
                  key={approval.id}
                  style={{ 
                    display: "flex", 
                    alignItems: "center", 
                    justifyContent: "space-between",
                    padding: "0.75rem",
                    background: "rgba(255,255,255,0.02)",
                    borderRadius: "var(--radius)"
                  }}
                >
                  <div>
                    <div style={{ fontWeight: "500" }}>{approval.name}</div>
                    <div style={{ fontSize: "0.8rem", color: "var(--muted)" }}>
                      {approval.type} · {approval.documents} docs · {approval.submitted}
                    </div>
                  </div>
                  <button className="btn-ghost" style={{ padding: "0.5rem 1rem", fontSize: "0.8rem" }}>
                    Review
                  </button>
                </div>
              ))}
            </div>
            <button 
              className="btn-solid" 
              style={{ width: "100%", marginTop: "1rem" }}
              onClick={() => window.location.href = "/dashboard/verifications"}
            >
              View All Verifications
            </button>
          </div>

          {/* Top Companions */}
          <div className="content-card" style={{ marginBottom: "1.5rem" }}>
            <h2>Top Companions</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {topCompanions.map((companion, i) => (
                <div 
                  key={companion.name}
                  style={{ 
                    display: "flex", 
                    alignItems: "center", 
                    gap: "1rem",
                    padding: "0.75rem",
                    background: "rgba(255,255,255,0.02)",
                    borderRadius: "var(--radius)"
                  }}
                >
                  <div style={{ 
                    width: "32px", 
                    height: "32px", 
                    borderRadius: "50%", 
                    background: i === 0 ? "var(--gold)" : "rgba(255,255,255,0.1)",
                    color: i === 0 ? "var(--night)" : "white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: "600"
                  }}>
                    {i + 1}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: "500" }}>{companion.name}</div>
                    <div style={{ fontSize: "0.8rem", color: "var(--muted)" }}>
                      {companion.bookings} bookings · ⭐ {companion.rating}
                    </div>
                  </div>
                  <div style={{ color: "var(--gold)", fontWeight: "600" }}>
                    ${(companion.revenue / 1000).toFixed(0)}k
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="content-card">
            <h2>Quick Actions</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <button 
                className="btn-ghost" 
                style={{ width: "100%", justifyContent: "flex-start" }}
                onClick={() => window.location.href = "/dashboard/users"}
              >
                👥 Manage Users
              </button>
              <button 
                className="btn-ghost" 
                style={{ width: "100%", justifyContent: "flex-start" }}
                onClick={() => window.location.href = "/dashboard/escrow"}
              >
                💳 Release Escrow
              </button>
              <button 
                className="btn-ghost" 
                style={{ width: "100%", justifyContent: "flex-start" }}
                onClick={() => window.location.href = "/dashboard/disputes"}
              >
                ⚖️ Resolve Disputes
              </button>
              <button 
                className="btn-ghost" 
                style={{ width: "100%", justifyContent: "flex-start" }}
                onClick={() => window.location.href = "/dashboard/settings"}
              >
                ⚙️ Platform Settings
              </button>
              <button 
                className="btn-ghost" 
                style={{ width: "100%", justifyContent: "flex-start" }}
                onClick={() => window.location.href = "/dashboard/audit-logs"}
              >
                📋 View Audit Logs
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
