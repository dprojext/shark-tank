"use client";

import { useSession } from "next-auth/react";
import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";

export default function AvailabilityPage() {
  const { data: session } = useSession();

  const [availability, setAvailability] = useState({
    isAvailable: true,
    cities: ["Paris", "Milan", "London", "New York"],
    schedule: {
      monday: { available: true, start: "10:00", end: "22:00" },
      tuesday: { available: true, start: "10:00", end: "22:00" },
      wednesday: { available: true, start: "10:00", end: "22:00" },
      thursday: { available: true, start: "10:00", end: "22:00" },
      friday: { available: true, start: "10:00", end: "23:00" },
      saturday: { available: true, start: "12:00", end: "23:00" },
      sunday: { available: false, start: "12:00", end: "20:00" }
    },
    blockedDates: ["2026-01-15", "2026-01-16", "2026-02-14"]
  });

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

  const days = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"] as const;

  return (
    <DashboardLayout user={session.user}>
      <div className="page-header">
        <h1>Availability</h1>
        <button className="btn-solid">Save Changes</button>
      </div>

      <div className="content-card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
          <h2 style={{ border: "none", padding: 0, margin: 0 }}>Status</h2>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <span style={{ color: availability.isAvailable ? "#2ecc71" : "var(--muted)" }}>
              {availability.isAvailable ? "Available for Bookings" : "Not Available"}
            </span>
            <button
              onClick={() => setAvailability({ ...availability, isAvailable: !availability.isAvailable })}
              style={{
                width: "60px",
                height: "30px",
                borderRadius: "15px",
                border: "none",
                background: availability.isAvailable ? "var(--gold)" : "rgba(255,255,255,0.1)",
                cursor: "pointer",
                position: "relative",
                transition: "background 0.2s"
              }}
            >
              <div
                style={{
                  width: "24px",
                  height: "24px",
                  borderRadius: "50%",
                  background: "white",
                  position: "absolute",
                  top: "3px",
                  left: availability.isAvailable ? "33px" : "3px",
                  transition: "left 0.2s"
                }}
              />
            </button>
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
        <div className="content-card">
          <h2>Weekly Schedule</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {days.map((day) => (
              <div
                key={day}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "1rem",
                  padding: "0.75rem",
                  background: "rgba(255,255,255,0.02)",
                  borderRadius: "var(--radius)"
                }}
              >
                <input
                  type="checkbox"
                  checked={availability.schedule[day].available}
                  onChange={(e) =>
                    setAvailability({
                      ...availability,
                      schedule: {
                        ...availability.schedule,
                        [day]: { ...availability.schedule[day], available: e.target.checked }
                      }
                    })
                  }
                  style={{ width: "18px", height: "18px" }}
                />
                <span style={{ width: "100px", textTransform: "capitalize" }}>{day}</span>
                <input
                  type="time"
                  value={availability.schedule[day].start}
                  disabled={!availability.schedule[day].available}
                  onChange={(e) =>
                    setAvailability({
                      ...availability,
                      schedule: {
                        ...availability.schedule,
                        [day]: { ...availability.schedule[day], start: e.target.value }
                      }
                    })
                  }
                  style={{
                    padding: "0.5rem",
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "var(--radius)",
                    color: "white",
                    opacity: availability.schedule[day].available ? 1 : 0.4
                  }}
                />
                <span style={{ color: "var(--muted)" }}>to</span>
                <input
                  type="time"
                  value={availability.schedule[day].end}
                  disabled={!availability.schedule[day].available}
                  onChange={(e) =>
                    setAvailability({
                      ...availability,
                      schedule: {
                        ...availability.schedule,
                        [day]: { ...availability.schedule[day], end: e.target.value }
                      }
                    })
                  }
                  style={{
                    padding: "0.5rem",
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "var(--radius)",
                    color: "white",
                    opacity: availability.schedule[day].available ? 1 : 0.4
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="content-card">
            <h2>Available Cities</h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {availability.cities.map((city) => (
                <span
                  key={city}
                  style={{
                    padding: "0.5rem 1rem",
                    background: "var(--gold-soft)",
                    borderRadius: "999px",
                    fontSize: "0.85rem",
                    color: "var(--gold)",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem"
                  }}
                >
                  {city}
                  <button
                    onClick={() =>
                      setAvailability({
                        ...availability,
                        cities: availability.cities.filter((c) => c !== city)
                      })
                    }
                    style={{
                      background: "none",
                      border: "none",
                      color: "var(--gold)",
                      cursor: "pointer",
                      padding: 0,
                      fontSize: "1rem"
                    }}
                  >
                    ×
                  </button>
                </span>
              ))}
              <button
                style={{
                  padding: "0.5rem 1rem",
                  background: "transparent",
                  border: "1px dashed rgba(255,255,255,0.2)",
                  borderRadius: "999px",
                  fontSize: "0.85rem",
                  color: "var(--muted)",
                  cursor: "pointer"
                }}
              >
                + Add City
              </button>
            </div>
          </div>

          <div className="content-card" style={{ marginTop: "1rem" }}>
            <h2>Blocked Dates</h2>
            <p style={{ color: "var(--muted)", fontSize: "0.9rem", marginBottom: "1rem" }}>
              Dates when you are not available for bookings
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {availability.blockedDates.map((date) => (
                <div
                  key={date}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "0.75rem",
                    background: "rgba(255,255,255,0.02)",
                    borderRadius: "var(--radius)"
                  }}
                >
                  <span>{new Date(date).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" })}</span>
                  <button
                    onClick={() =>
                      setAvailability({
                        ...availability,
                        blockedDates: availability.blockedDates.filter((d) => d !== date)
                      })
                    }
                    style={{
                      background: "none",
                      border: "none",
                      color: "#e74c3c",
                      cursor: "pointer",
                      fontSize: "0.85rem"
                    }}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
            <button className="btn-ghost" style={{ width: "100%", marginTop: "1rem" }}>
              + Block Date
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
