"use client";

import { useSession } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import DashboardLayout from "@/components/DashboardLayout";

export default function BookingsPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const [selectedBooking, setSelectedBooking] = useState<string | null>(null);

  if (!session) {
    return <div className="auth-page"><p>Loading...</p></div>;
  }

  const bookings = [
    {
      id: "BK-4521",
      client: "G. Laurent",
      companion: "Ayla Moreau",
      venue: "Galerie Noir, Paris",
      date: "Jan 5, 2026",
      duration: "4 hours",
      amount: "$2,000",
      status: "APPROVED"
    },
    {
      id: "BK-4520",
      client: "M. Chen",
      companion: "Sora Tanaka",
      venue: "Sentosa House, Singapore",
      date: "Jan 4, 2026",
      duration: "Half-day",
      amount: "$1,600",
      status: "IN_PROGRESS"
    },
    {
      id: "BK-4519",
      client: "A. Williams",
      companion: "Mateo Vance",
      venue: "The Obsidian Room, London",
      date: "Jan 3, 2026",
      duration: "Full-day",
      amount: "$4,000",
      status: "COMPLETED"
    },
    {
      id: "BK-4518",
      client: "New Request",
      companion: "Ayla Moreau",
      venue: "TBD",
      date: "Jan 8, 2026",
      duration: "2 hours",
      amount: "$1,000",
      status: "PENDING"
    }
  ];

  const statusClass: Record<string, string> = {
    PENDING: "pending",
    APPROVED: "approved",
    IN_PROGRESS: "in-progress",
    COMPLETED: "verified",
    CANCELLED: "cancelled"
  };

  return (
    <DashboardLayout user={session.user}>
      <div className="page-header">
        <h1>Bookings</h1>
        {session.user.role === "MEMBER" && (
          <button className="btn-solid" onClick={() => router.push("/dashboard/browse")}>
            New Booking
          </button>
        )}
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="label">Total Bookings</div>
          <div className="value">156</div>
        </div>
        <div className="stat-card">
          <div className="label">This Month</div>
          <div className="value">23</div>
        </div>
        <div className="stat-card">
          <div className="label">Pending Approval</div>
          <div className="value">4</div>
        </div>
        <div className="stat-card">
          <div className="label">In Progress</div>
          <div className="value">2</div>
        </div>
      </div>

      <div className="content-card">
        <h2>Recent Bookings</h2>
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Client</th>
              <th>Companion</th>
              <th>Venue</th>
              <th>Date</th>
              <th>Duration</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking) => (
              <tr 
                key={booking.id} 
                onClick={() => setSelectedBooking(booking.id)}
                style={{ cursor: "pointer" }}
              >
                <td>{booking.id}</td>
                <td>{booking.client}</td>
                <td>{booking.companion}</td>
                <td>{booking.venue}</td>
                <td>{booking.date}</td>
                <td>{booking.duration}</td>
                <td>{booking.amount}</td>
                <td>
                  <span className={`status-badge ${statusClass[booking.status]}`}>
                    {booking.status.replace("_", " ")}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Booking Detail Modal */}
      {selectedBooking && (
        <div 
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.8)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000
          }}
          onClick={() => setSelectedBooking(null)}
        >
          <div 
            className="content-card" 
            style={{ width: "500px", maxWidth: "90vw" }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 style={{ marginBottom: "1.5rem" }}>Booking {selectedBooking}</h2>
            {(() => {
              const booking = bookings.find(b => b.id === selectedBooking);
              if (!booking) return null;
              return (
                <>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1.5rem" }}>
                    <div>
                      <div style={{ color: "var(--muted)", fontSize: "0.8rem", marginBottom: "0.25rem" }}>CLIENT</div>
                      <div>{booking.client}</div>
                    </div>
                    <div>
                      <div style={{ color: "var(--muted)", fontSize: "0.8rem", marginBottom: "0.25rem" }}>COMPANION</div>
                      <div>{booking.companion}</div>
                    </div>
                    <div>
                      <div style={{ color: "var(--muted)", fontSize: "0.8rem", marginBottom: "0.25rem" }}>VENUE</div>
                      <div>{booking.venue}</div>
                    </div>
                    <div>
                      <div style={{ color: "var(--muted)", fontSize: "0.8rem", marginBottom: "0.25rem" }}>DATE</div>
                      <div>{booking.date}</div>
                    </div>
                    <div>
                      <div style={{ color: "var(--muted)", fontSize: "0.8rem", marginBottom: "0.25rem" }}>DURATION</div>
                      <div>{booking.duration}</div>
                    </div>
                    <div>
                      <div style={{ color: "var(--muted)", fontSize: "0.8rem", marginBottom: "0.25rem" }}>AMOUNT</div>
                      <div style={{ color: "var(--gold)" }}>{booking.amount}</div>
                    </div>
                  </div>
                  <div style={{ marginBottom: "1.5rem" }}>
                    <span className={`status-badge ${statusClass[booking.status]}`}>
                      {booking.status.replace("_", " ")}
                    </span>
                  </div>
                  <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                    {booking.status === "PENDING" && ["SUPER_ADMIN", "ADMIN"].includes(session.user.role) && (
                      <>
                        <button className="btn-solid">Approve</button>
                        <button className="btn-danger">Reject</button>
                      </>
                    )}
                    {booking.status === "APPROVED" && session.user.role === "COMPANION" && (
                      <button className="btn-solid">Start Engagement</button>
                    )}
                    {booking.status === "IN_PROGRESS" && (
                      <button className="btn-solid" onClick={() => router.push("/dashboard/messages")}>
                        Message
                      </button>
                    )}
                    <button className="btn-ghost" onClick={() => setSelectedBooking(null)}>
                      Close
                    </button>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
