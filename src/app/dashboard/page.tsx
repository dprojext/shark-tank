"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import DashboardLayout from "@/components/DashboardLayout";
import Link from "next/link";

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  if (status === "loading") {
    return (
      <div className="auth-page">
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>⏳</div>
          <p>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!session) {
    router.push("/login");
    return null;
  }

  const role = session.user.role;

  const StatCard = ({ label, value, change, href, icon, accent }: { 
    label: string; 
    value: string | number; 
    change?: string; 
    href: string;
    icon?: string;
    accent?: string;
  }) => (
    <Link 
      href={href}
      className="stat-card"
      style={{ 
        cursor: "pointer", 
        textDecoration: "none",
        borderLeft: accent ? `3px solid ${accent}` : undefined,
        transition: "all 0.2s ease"
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div className="label">{label}</div>
        {icon && <span style={{ fontSize: "1.25rem", opacity: 0.6 }}>{icon}</span>}
      </div>
      <div className="value">{value}</div>
      {change && <div className="change">{change}</div>}
    </Link>
  );

  return (
    <DashboardLayout user={session.user}>
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p style={{ color: "var(--muted)", fontSize: "0.9rem", marginTop: "0.25rem" }}>
            Welcome back, {session.user.name || "User"}
          </p>
        </div>
        <div style={{ display: "flex", gap: "0.5rem" }}>
          {role === "MEMBER" && (
            <Link href="/dashboard/browse" className="btn-solid">Browse Companions</Link>
          )}
          {role === "COMPANION" && (
            <Link href="/dashboard/availability" className="btn-solid">Update Availability</Link>
          )}
          {["SUPER_ADMIN", "ADMIN"].includes(role) && (
            <Link href="/dashboard/verifications" className="btn-solid">Review Pending</Link>
          )}
        </div>
      </div>

      <div className="stats-grid">
        {role === "SUPER_ADMIN" && (
          <>
            <StatCard 
              label="Total Revenue" 
              value="$847,290" 
              change="+12.5% this month" 
              href="/dashboard/commissions"
              icon="💰"
              accent="var(--gold)"
            />
            <StatCard 
              label="Platform Commission" 
              value="$127,093" 
              change="15% rate" 
              href="/dashboard/commissions"
              icon="📊"
              accent="#2ecc71"
            />
            <StatCard 
              label="Active Members" 
              value="1,247" 
              change="+48 this month"
              href="/dashboard/users"
              icon="👥"
              accent="#3498db"
            />
            <StatCard 
              label="Active Companions" 
              value="89" 
              change="+5 this month"
              href="/dashboard/companions"
              icon="⭐"
              accent="#9b59b6"
            />
          </>
        )}

        {role === "ADMIN" && (
          <>
            <StatCard 
              label="Pending Verifications" 
              value="23" 
              href="/dashboard/verifications"
              icon="📋"
              accent="#e67e22"
            />
            <StatCard 
              label="Open Disputes" 
              value="4" 
              href="/dashboard/disputes"
              icon="⚖️"
              accent="#e74c3c"
            />
            <StatCard 
              label="Today's Bookings" 
              value="18" 
              href="/dashboard/bookings"
              icon="📅"
              accent="var(--gold)"
            />
            <StatCard 
              label="Active Users" 
              value="1,336" 
              href="/dashboard/users"
              icon="👥"
              accent="#2ecc71"
            />
          </>
        )}

        {role === "SAFETY_OFFICER" && (
          <>
            <StatCard 
              label="Active Engagements" 
              value="7" 
              href="/dashboard/engagements"
              icon="🔴"
              accent="#e74c3c"
            />
            <StatCard 
              label="Pending Check-ins" 
              value="3" 
              href="/dashboard/check-ins"
              icon="⏰"
              accent="#e67e22"
            />
            <StatCard 
              label="Panic Alerts (24h)" 
              value="0" 
              change="All clear"
              href="/dashboard/alerts"
              icon="🚨"
              accent="#2ecc71"
            />
            <StatCard 
              label="Resolved Today" 
              value="12" 
              href="/dashboard/reports"
              icon="✓"
              accent="#3498db"
            />
          </>
        )}

        {role === "COMPANION" && (
          <>
            <StatCard 
              label="Upcoming Bookings" 
              value="3" 
              href="/dashboard/bookings"
              icon="📅"
              accent="var(--gold)"
            />
            <StatCard 
              label="This Month Earnings" 
              value="$8,400" 
              change="+$1,200 vs last month"
              href="/dashboard/earnings"
              icon="💰"
              accent="#2ecc71"
            />
            <StatCard 
              label="Rating" 
              value="4.9 ⭐" 
              change="Top 5%"
              href="/dashboard/profile"
              icon="🏆"
              accent="#f1c40f"
            />
            <StatCard 
              label="Profile Views" 
              value="142" 
              change="+23 this week"
              href="/dashboard/profile"
              icon="👁️"
              accent="#3498db"
            />
          </>
        )}

        {role === "MEMBER" && (
          <>
            <StatCard 
              label="Upcoming Bookings" 
              value="1" 
              href="/dashboard/bookings"
              icon="📅"
              accent="var(--gold)"
            />
            <StatCard 
              label="Total Engagements" 
              value="12" 
              href="/dashboard/bookings"
              icon="✓"
              accent="#2ecc71"
            />
            <StatCard 
              label="Membership Tier" 
              value="Gilded" 
              change="Premium benefits"
              href="/dashboard/profile"
              icon="👑"
              accent="var(--gold)"
            />
            <StatCard 
              label="Escrow Balance" 
              value="$2,500" 
              href="/dashboard/bookings"
              icon="💳"
              accent="#3498db"
            />
          </>
        )}
      </div>

      {/* Quick Actions */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem", marginBottom: "1.5rem" }}>
        {role === "SUPER_ADMIN" && (
          <>
            <Link href="/dashboard/admin" className="content-card" style={{ textAlign: "center", padding: "1.5rem", textDecoration: "none" }}>
              <div style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>🎛️</div>
              <div style={{ fontWeight: "500" }}>Command Center</div>
              <div style={{ fontSize: "0.8rem", color: "var(--muted)" }}>Full analytics</div>
            </Link>
            <Link href="/dashboard/escrow" className="content-card" style={{ textAlign: "center", padding: "1.5rem", textDecoration: "none" }}>
              <div style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>💳</div>
              <div style={{ fontWeight: "500" }}>Escrow</div>
              <div style={{ fontSize: "0.8rem", color: "var(--muted)" }}>2 pending</div>
            </Link>
            <Link href="/dashboard/settings" className="content-card" style={{ textAlign: "center", padding: "1.5rem", textDecoration: "none" }}>
              <div style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>⚙️</div>
              <div style={{ fontWeight: "500" }}>Settings</div>
              <div style={{ fontSize: "0.8rem", color: "var(--muted)" }}>Platform config</div>
            </Link>
            <Link href="/dashboard/audit-logs" className="content-card" style={{ textAlign: "center", padding: "1.5rem", textDecoration: "none" }}>
              <div style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>📋</div>
              <div style={{ fontWeight: "500" }}>Audit Logs</div>
              <div style={{ fontSize: "0.8rem", color: "var(--muted)" }}>System activity</div>
            </Link>
          </>
        )}
        {role === "COMPANION" && (
          <>
            <Link href="/dashboard/messages" className="content-card" style={{ textAlign: "center", padding: "1.5rem", textDecoration: "none" }}>
              <div style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>💬</div>
              <div style={{ fontWeight: "500" }}>Messages</div>
              <div style={{ fontSize: "0.8rem", color: "var(--gold)" }}>1 unread</div>
            </Link>
            <Link href="/dashboard/availability" className="content-card" style={{ textAlign: "center", padding: "1.5rem", textDecoration: "none" }}>
              <div style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>📆</div>
              <div style={{ fontWeight: "500" }}>Availability</div>
              <div style={{ fontSize: "0.8rem", color: "var(--muted)" }}>Manage schedule</div>
            </Link>
            <Link href="/dashboard/profile" className="content-card" style={{ textAlign: "center", padding: "1.5rem", textDecoration: "none" }}>
              <div style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>👤</div>
              <div style={{ fontWeight: "500" }}>Profile</div>
              <div style={{ fontSize: "0.8rem", color: "var(--muted)" }}>Edit details</div>
            </Link>
            <Link href="/dashboard/earnings" className="content-card" style={{ textAlign: "center", padding: "1.5rem", textDecoration: "none" }}>
              <div style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>💰</div>
              <div style={{ fontWeight: "500" }}>Earnings</div>
              <div style={{ fontSize: "0.8rem", color: "var(--muted)" }}>View payouts</div>
            </Link>
          </>
        )}
        {role === "MEMBER" && (
          <>
            <Link href="/dashboard/browse" className="content-card" style={{ textAlign: "center", padding: "1.5rem", textDecoration: "none" }}>
              <div style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>🔍</div>
              <div style={{ fontWeight: "500" }}>Browse</div>
              <div style={{ fontSize: "0.8rem", color: "var(--muted)" }}>Find companions</div>
            </Link>
            <Link href="/dashboard/messages" className="content-card" style={{ textAlign: "center", padding: "1.5rem", textDecoration: "none" }}>
              <div style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>💬</div>
              <div style={{ fontWeight: "500" }}>Messages</div>
              <div style={{ fontSize: "0.8rem", color: "var(--gold)" }}>1 unread</div>
            </Link>
            <Link href="/dashboard/bookings" className="content-card" style={{ textAlign: "center", padding: "1.5rem", textDecoration: "none" }}>
              <div style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>📅</div>
              <div style={{ fontWeight: "500" }}>Bookings</div>
              <div style={{ fontSize: "0.8rem", color: "var(--muted)" }}>View history</div>
            </Link>
            <Link href="/dashboard/profile" className="content-card" style={{ textAlign: "center", padding: "1.5rem", textDecoration: "none" }}>
              <div style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>👤</div>
              <div style={{ fontWeight: "500" }}>Profile</div>
              <div style={{ fontSize: "0.8rem", color: "var(--muted)" }}>Edit details</div>
            </Link>
          </>
        )}
      </div>

      <div className="content-card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
          <h2 style={{ margin: 0, border: "none", padding: 0 }}>Recent Activity</h2>
          <Link href="/dashboard/bookings" style={{ color: "var(--gold)", fontSize: "0.85rem" }}>View all →</Link>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Event</th>
              <th>Details</th>
              <th>Time</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ cursor: "pointer" }} onClick={() => router.push("/dashboard/bookings")}>
              <td>
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <span style={{ fontSize: "1.25rem" }}>📅</span>
                  <span>Booking Confirmed</span>
                </div>
              </td>
              <td>Gallery Evening · Milan</td>
              <td style={{ color: "var(--muted)" }}>2 hours ago</td>
              <td><span className="status-badge approved">Confirmed</span></td>
            </tr>
            <tr style={{ cursor: "pointer" }} onClick={() => router.push("/dashboard/check-ins")}>
              <td>
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <span style={{ fontSize: "1.25rem" }}>✓</span>
                  <span>Safety Check-in</span>
                </div>
              </td>
              <td>Engagement #4521</td>
              <td style={{ color: "var(--muted)" }}>4 hours ago</td>
              <td><span className="status-badge verified">Completed</span></td>
            </tr>
            <tr style={{ cursor: "pointer" }} onClick={() => router.push("/dashboard/messages")}>
              <td>
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <span style={{ fontSize: "1.25rem" }}>💬</span>
                  <span>New Message</span>
                </div>
              </td>
              <td>From Concierge</td>
              <td style={{ color: "var(--muted)" }}>6 hours ago</td>
              <td><span className="status-badge pending">Unread</span></td>
            </tr>
            <tr style={{ cursor: "pointer" }} onClick={() => router.push("/dashboard/bookings")}>
              <td>
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <span style={{ fontSize: "1.25rem" }}>⭐</span>
                  <span>Review Received</span>
                </div>
              </td>
              <td>5-star rating</td>
              <td style={{ color: "var(--muted)" }}>1 day ago</td>
              <td><span className="status-badge verified">Positive</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}
