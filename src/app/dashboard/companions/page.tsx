"use client";

import { useSession } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import DashboardLayout from "@/components/DashboardLayout";
import Toast, { useToast } from "@/components/Toast";

export default function CompanionsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const { toast, showToast, hideToast } = useToast();
  const [selectedCompanion, setSelectedCompanion] = useState<string | null>(null);
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [messageText, setMessageText] = useState("");

  const companions = [
    {
      id: "1",
      name: "Ayla Moreau",
      tagline: "Cultural Curator",
      cities: "Paris, Milan, London, New York",
      hourlyRate: 500,
      rating: "4.9",
      status: "Available",
      email: "ayla@example.com",
      phone: "+33 6XX XXX XXX",
      bookings: 47,
      joined: "Jan 2023",
      bio: "Expert in art history and cultural experiences across European capitals."
    },
    {
      id: "2",
      name: "Mateo Vance",
      tagline: "Lifestyle Strategist",
      cities: "Monaco, Dubai, Miami, Singapore",
      hourlyRate: 600,
      rating: "4.8",
      status: "Available",
      email: "mateo@example.com",
      phone: "+377 6XX XXX XXX",
      bookings: 62,
      joined: "Mar 2022",
      bio: "Specializing in luxury lifestyle experiences and high-end networking events."
    },
    {
      id: "3",
      name: "Sora Tanaka",
      tagline: "Culinary Liaison",
      cities: "Tokyo, Kyoto, Hong Kong, Singapore",
      hourlyRate: 450,
      rating: "5.0",
      status: "Engaged",
      email: "sora@example.com",
      phone: "+81 90 XXXX XXXX",
      bookings: 89,
      joined: "Nov 2021",
      bio: "Michelin-starred restaurant connections and exclusive culinary experiences."
    }
  ];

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

  const handleSendMessage = () => {
    if (!messageText.trim()) return;
    showToast("Message sent to companion!", "success");
    setMessageText("");
    setShowMessageModal(false);
  };

  return (
    <DashboardLayout user={session.user}>
      <div className="page-header">
        <h1>Companions</h1>
        <button className="btn-solid" onClick={() => router.push("/dashboard/verifications")}>
          Review Applications
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card" onClick={() => {}}>
          <div className="label">Total Companions</div>
          <div className="value">{companions.length}</div>
        </div>
        <div className="stat-card" onClick={() => {}}>
          <div className="label">Available</div>
          <div className="value">{companions.filter(c => c.status === "Available").length}</div>
        </div>
        <div className="stat-card" onClick={() => {}}>
          <div className="label">Engaged</div>
          <div className="value">{companions.filter(c => c.status === "Engaged").length}</div>
        </div>
        <div className="stat-card" onClick={() => {}}>
          <div className="label">Avg Rating</div>
          <div className="value">4.9 ⭐</div>
        </div>
      </div>

      <div className="content-card">
        <h2>All Companions</h2>
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Specialty</th>
              <th>Cities</th>
              <th>Hourly Rate</th>
              <th>Rating</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {companions.map((c) => (
              <tr key={c.id} style={{ cursor: "pointer" }} onClick={() => setSelectedCompanion(c.id)}>
                <td><strong>{c.name}</strong></td>
                <td>{c.tagline}</td>
                <td>{c.cities}</td>
                <td>${c.hourlyRate}</td>
                <td>⭐ {c.rating}</td>
                <td>
                  <span className={`status-badge ${c.status === "Available" ? "approved" : "in-progress"}`}>
                    {c.status}
                  </span>
                </td>
                <td>
                  <button 
                    className="btn-ghost" 
                    style={{ padding: "0.5rem 1rem" }}
                    onClick={(e) => { e.stopPropagation(); setSelectedCompanion(c.id); }}
                  >
                    View Profile
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Companion Profile Modal */}
      {selectedCompanion && (
        <div className="modal-overlay" onClick={() => setSelectedCompanion(null)}>
          <div className="modal-content" style={{ width: "600px" }} onClick={(e) => e.stopPropagation()}>
            {(() => {
              const c = companions.find(comp => comp.id === selectedCompanion);
              if (!c) return null;
              return (
                <>
                  <h2>{c.name}</h2>
                  <p style={{ color: "var(--gold)", marginBottom: "1.5rem" }}>{c.tagline}</p>
                  
                  <div className="detail-grid">
                    <div className="detail-row">
                      <div className="label">Email</div>
                      <div>{c.email}</div>
                    </div>
                    <div className="detail-row">
                      <div className="label">Phone</div>
                      <div>{c.phone}</div>
                    </div>
                    <div className="detail-row">
                      <div className="label">Hourly Rate</div>
                      <div style={{ color: "var(--gold)" }}>${c.hourlyRate}</div>
                    </div>
                    <div className="detail-row">
                      <div className="label">Rating</div>
                      <div>⭐ {c.rating}</div>
                    </div>
                    <div className="detail-row">
                      <div className="label">Total Bookings</div>
                      <div>{c.bookings}</div>
                    </div>
                    <div className="detail-row">
                      <div className="label">Member Since</div>
                      <div>{c.joined}</div>
                    </div>
                  </div>

                  <div className="detail-row">
                    <div className="label">Cities</div>
                    <div>{c.cities}</div>
                  </div>

                  <div className="detail-row">
                    <div className="label">Bio</div>
                    <div style={{ color: "var(--smoke)" }}>{c.bio}</div>
                  </div>

                  <div className="detail-row">
                    <div className="label">Status</div>
                    <span className={`status-badge ${c.status === "Available" ? "approved" : "in-progress"}`}>
                      {c.status}
                    </span>
                  </div>

                  <div className="modal-actions">
                    <button 
                      className="btn-solid" 
                      onClick={() => {
                        setSelectedCompanion(null);
                        setShowMessageModal(true);
                      }}
                    >
                      New Message
                    </button>
                    <button 
                      className="btn-ghost"
                      onClick={() => router.push("/dashboard/bookings")}
                    >
                      View Bookings
                    </button>
                    <button className="btn-ghost" onClick={() => setSelectedCompanion(null)}>
                      Close
                    </button>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}

      {/* Send Message Modal */}
      {showMessageModal && (
        <div className="modal-overlay" onClick={() => setShowMessageModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>New Message</h2>
            <div className="form-group">
              <label>Message</label>
              <textarea
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                placeholder="Type your message..."
                rows={5}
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
              <button className="btn-solid" onClick={handleSendMessage}>
                Send
              </button>
              <button className="btn-ghost" onClick={() => setShowMessageModal(false)}>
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
