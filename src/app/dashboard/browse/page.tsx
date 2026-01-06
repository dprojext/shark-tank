"use client";

import { useSession } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import DashboardLayout from "@/components/DashboardLayout";
import Toast, { useToast } from "@/components/Toast";

export default function BrowseCompanionsPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const { toast, showToast, hideToast } = useToast();
  const [selectedCompanion, setSelectedCompanion] = useState<string | null>(null);
  const [bookingModal, setBookingModal] = useState(false);
  const [bookingForm, setBookingForm] = useState({
    date: "",
    duration: "2 hours",
    venue: "",
    notes: ""
  });

  if (!session) {
    return <div className="auth-page"><p>Loading...</p></div>;
  }

  if (session.user.role !== "MEMBER") {
    router.push("/dashboard");
    return null;
  }

  const companions = [
    {
      id: "1",
      name: "Ayla Moreau",
      tagline: "Cultural Curator",
      bio: "Specializes in gallery evenings, architectural tours, and refined dining dialogue.",
      cities: ["Paris", "Milan", "London", "New York"],
      hourlyRate: 500,
      rating: 4.9,
      available: true,
      portrait: "amber"
    },
    {
      id: "2",
      name: "Mateo Vance",
      tagline: "Lifestyle Strategist",
      bio: "Expert in private members clubs, regatta weekends, and mindful escapes.",
      cities: ["Monaco", "Dubai", "Miami", "Singapore"],
      hourlyRate: 600,
      rating: 4.8,
      available: true,
      portrait: "noir"
    },
    {
      id: "3",
      name: "Sora Tanaka",
      tagline: "Culinary Liaison",
      bio: "Guides bespoke tasting menus and cross-cultural dining etiquette.",
      cities: ["Tokyo", "Kyoto", "Hong Kong", "Singapore"],
      hourlyRate: 450,
      rating: 5.0,
      available: false,
      portrait: "dusk"
    }
  ];

  return (
    <DashboardLayout user={session.user}>
      <div className="page-header">
        <h1>Browse Companions</h1>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "1.5rem" }}>
        {companions.map((c) => (
          <div
            key={c.id}
            style={{
              background: "rgba(255,255,255,0.02)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "var(--radius-lg)",
              padding: "2rem",
              opacity: c.available ? 1 : 0.6
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
              <div
                style={{
                  width: "64px",
                  height: "64px",
                  borderRadius: "50%",
                  background: c.portrait === "amber" 
                    ? "linear-gradient(135deg, #f8c77c, #6f4a1f)"
                    : c.portrait === "noir"
                    ? "linear-gradient(135deg, #3f4f62, #0f1a27)"
                    : "linear-gradient(135deg, #b38fd6, #2a1440)"
                }}
              />
              <div>
                <h3 style={{ marginBottom: "0.25rem" }}>{c.name}</h3>
                <p style={{ color: "var(--gold)", fontSize: "0.85rem" }}>{c.tagline}</p>
              </div>
            </div>

            <p style={{ color: "var(--smoke)", fontSize: "0.9rem", marginBottom: "1rem" }}>{c.bio}</p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1rem" }}>
              {c.cities.map((city) => (
                <span
                  key={city}
                  style={{
                    padding: "0.25rem 0.75rem",
                    background: "rgba(255,255,255,0.05)",
                    borderRadius: "999px",
                    fontSize: "0.75rem"
                  }}
                >
                  {city}
                </span>
              ))}
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
              <span style={{ color: "var(--muted)" }}>From ${c.hourlyRate}/hr</span>
              <span>⭐ {c.rating}</span>
            </div>

            <button
              className={c.available ? "btn-solid" : "btn-ghost"}
              style={{ width: "100%" }}
              disabled={!c.available}
              onClick={() => {
                setSelectedCompanion(c.id);
                setBookingModal(true);
              }}
            >
              {c.available ? "Request Booking" : "Currently Engaged"}
            </button>
          </div>
        ))}
      </div>

      {/* Booking Request Modal */}
      {bookingModal && selectedCompanion && (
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
          onClick={() => setBookingModal(false)}
        >
          <div 
            className="content-card" 
            style={{ width: "500px", maxWidth: "90vw" }}
            onClick={(e) => e.stopPropagation()}
          >
            {(() => {
              const companion = companions.find(c => c.id === selectedCompanion);
              if (!companion) return null;
              return (
                <>
                  <h2 style={{ marginBottom: "0.5rem" }}>Request Booking</h2>
                  <p style={{ color: "var(--muted)", marginBottom: "1.5rem" }}>
                    with {companion.name}
                  </p>

                  <div className="form-group">
                    <label>Preferred Date</label>
                    <input
                      type="date"
                      value={bookingForm.date}
                      onChange={(e) => setBookingForm({ ...bookingForm, date: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label>Duration</label>
                    <select
                      value={bookingForm.duration}
                      onChange={(e) => setBookingForm({ ...bookingForm, duration: e.target.value })}
                    >
                      <option value="2 hours">2 Hours - ${companion.hourlyRate * 2}</option>
                      <option value="4 hours">4 Hours - ${companion.hourlyRate * 4}</option>
                      <option value="Half-day">Half Day - ${companion.hourlyRate * 6}</option>
                      <option value="Full-day">Full Day - ${companion.hourlyRate * 10}</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Preferred Venue / Location</label>
                    <input
                      type="text"
                      value={bookingForm.venue}
                      onChange={(e) => setBookingForm({ ...bookingForm, venue: e.target.value })}
                      placeholder="e.g., The Ritz, London or suggest a location"
                    />
                  </div>

                  <div className="form-group">
                    <label>Notes for Companion</label>
                    <textarea
                      value={bookingForm.notes}
                      onChange={(e) => setBookingForm({ ...bookingForm, notes: e.target.value })}
                      placeholder="Any special requests or preferences..."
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

                  <div style={{ display: "flex", gap: "0.5rem", marginTop: "1.5rem" }}>
                    <button 
                      className="btn-solid" 
                      style={{ flex: 1 }}
                      onClick={() => {
                        showToast("Booking request submitted! The companion will review and respond shortly.", "success");
                        setBookingModal(false);
                        setBookingForm({ date: "", duration: "2 hours", venue: "", notes: "" });
                      }}
                    >
                      Submit Request
                    </button>
                    <button className="btn-ghost" onClick={() => setBookingModal(false)}>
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
