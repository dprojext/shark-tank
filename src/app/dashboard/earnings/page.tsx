"use client";

import { useSession } from "next-auth/react";
import DashboardLayout from "@/components/DashboardLayout";

export default function EarningsPage() {
  const { data: session } = useSession();

  if (!session) {
    return <div className="auth-page"><p>Loading...</p></div>;
  }

  if (session.user.role !== "COMPANION") {
    return (
      <DashboardLayout user={session.user}>
        <div className="content-card" style={{ textAlign: "center", padding: "4rem" }}>
          <h2 style={{ border: "none", marginBottom: "1rem" }}>Access Denied</h2>
          <p style={{ color: "var(--muted)" }}>This page is only available for companions.</p>
        </div>
      </DashboardLayout>
    );
  }

  const earnings = {
    thisMonth: 8400,
    lastMonth: 7200,
    thisYear: 94500,
    pending: 2400,
    available: 6000
  };

  const transactions = [
    { id: "TXN-001", date: "Jan 5, 2026", booking: "BK-4521", client: "G. Laurent", amount: 1700, status: "PENDING" },
    { id: "TXN-002", date: "Jan 3, 2026", booking: "BK-4518", client: "M. Chen", amount: 2800, status: "RELEASED" },
    { id: "TXN-003", date: "Dec 28, 2025", booking: "BK-4512", client: "A. Rothschild", amount: 3200, status: "RELEASED" },
    { id: "TXN-004", date: "Dec 22, 2025", booking: "BK-4505", client: "S. Nakamura", amount: 1500, status: "RELEASED" },
    { id: "TXN-005", date: "Dec 18, 2025", booking: "BK-4498", client: "J. Hartwell", amount: 2200, status: "RELEASED" }
  ];

  return (
    <DashboardLayout user={session.user}>
      <div className="page-header">
        <h1>Earnings</h1>
        <button className="btn-solid">Request Payout</button>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="label">This Month</div>
          <div className="value">${earnings.thisMonth.toLocaleString()}</div>
        </div>
        <div className="stat-card">
          <div className="label">Last Month</div>
          <div className="value">${earnings.lastMonth.toLocaleString()}</div>
        </div>
        <div className="stat-card">
          <div className="label">Year to Date</div>
          <div className="value">${earnings.thisYear.toLocaleString()}</div>
        </div>
        <div className="stat-card">
          <div className="label">Pending Release</div>
          <div className="value" style={{ color: "var(--gold)" }}>${earnings.pending.toLocaleString()}</div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: "1.5rem" }}>
        <div className="content-card">
          <h2>Transaction History</h2>
          <table className="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Booking</th>
                <th>Client</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((txn) => (
                <tr key={txn.id}>
                  <td>{txn.date}</td>
                  <td>{txn.booking}</td>
                  <td>{txn.client}</td>
                  <td>${txn.amount.toLocaleString()}</td>
                  <td>
                    <span className={`status-badge ${txn.status === "PENDING" ? "pending" : "verified"}`}>
                      {txn.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div>
          <div className="content-card">
            <h2>Available Balance</h2>
            <div style={{ textAlign: "center", padding: "1rem 0" }}>
              <div style={{ fontSize: "2.5rem", fontWeight: "600", color: "var(--gold)" }}>
                ${earnings.available.toLocaleString()}
              </div>
              <p style={{ color: "var(--muted)", marginTop: "0.5rem" }}>Ready for withdrawal</p>
            </div>
            <button className="btn-solid" style={{ width: "100%", marginTop: "1rem" }}>
              Withdraw Funds
            </button>
          </div>

          <div className="content-card" style={{ marginTop: "1rem" }}>
            <h2>Payout Method</h2>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem", padding: "1rem", background: "rgba(255,255,255,0.03)", borderRadius: "var(--radius)" }}>
              <div style={{ fontSize: "1.5rem" }}>🏦</div>
              <div>
                <div style={{ fontWeight: "500" }}>Bank Account</div>
                <div style={{ color: "var(--muted)", fontSize: "0.85rem" }}>****4521</div>
              </div>
            </div>
            <button className="btn-ghost" style={{ width: "100%", marginTop: "1rem" }}>
              Update Payment Method
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
