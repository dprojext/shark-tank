"use client";

import { useSession } from "next-auth/react";
import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";

export default function ProfilePage() {
  const { data: session } = useSession();
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "+1 (555) 000-0000",
    tagline: "Cultural Curator",
    bio: "Specializes in gallery evenings, architectural tours, and refined dining dialogue.",
    specialties: ["Art", "Architecture", "Fine Dining", "Wine"],
    languages: ["English", "French", "Italian"],
    hourlyRate: 500,
    halfDayRate: 1800,
    fullDayRate: 3200,
    cities: ["Paris", "Milan", "London", "New York"],
    tier: "GILDED",
    preferences: ["Fine Dining", "Art", "Opera"]
  });

  if (!session) {
    return <div className="auth-page"><p>Loading...</p></div>;
  }

  const user = session.user;
  const isCompanion = user.role === "COMPANION";
  const isMember = user.role === "MEMBER";
  
  const displayProfile = {
    ...profile,
    name: user.name || profile.name,
    email: user.email || profile.email,
    tagline: isCompanion ? profile.tagline : "",
    bio: isCompanion ? profile.bio : "Distinguished member seeking refined social experiences."
  };

  const handleSave = () => {
    setIsEditing(false);
    // API call would go here
  };

  return (
    <DashboardLayout user={user}>
      <div className="page-header">
        <h1>My Profile</h1>
        {!isEditing ? (
          <button className="btn-solid" onClick={() => setIsEditing(true)}>
            Edit Profile
          </button>
        ) : (
          <div style={{ display: "flex", gap: "0.5rem" }}>
            <button className="btn-ghost" onClick={() => setIsEditing(false)}>
              Cancel
            </button>
            <button className="btn-solid" onClick={handleSave}>
              Save Changes
            </button>
          </div>
        )}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "300px 1fr", gap: "2rem" }}>
        {/* Profile Card */}
        <div className="content-card" style={{ textAlign: "center" }}>
          <div
            style={{
              width: "120px",
              height: "120px",
              borderRadius: "50%",
              background: "linear-gradient(135deg, var(--gold), #6f4a1f)",
              margin: "0 auto 1.5rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "2.5rem",
              fontWeight: "600"
            }}
          >
            {user.name?.charAt(0) || "U"}
          </div>
          <h2 style={{ marginBottom: "0.5rem", border: "none", padding: 0 }}>{user.name}</h2>
          <p style={{ color: "var(--gold)", marginBottom: "1rem" }}>
            {isCompanion ? displayProfile.tagline : `${profile.tier} Member`}
          </p>
          <span className="status-badge verified">Verified</span>

          {isCompanion && (
            <div style={{ marginTop: "2rem", textAlign: "left" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.5rem" }}>
                <span style={{ color: "var(--muted)" }}>Rating</span>
                <span>⭐ 4.9</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.5rem" }}>
                <span style={{ color: "var(--muted)" }}>Engagements</span>
                <span>47</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "var(--muted)" }}>Member Since</span>
                <span>2024</span>
              </div>
            </div>
          )}
        </div>

        {/* Profile Details */}
        <div>
          <div className="content-card">
            <h2>Personal Information</h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  value={displayProfile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  disabled={!isEditing}
                  style={{ opacity: isEditing ? 1 : 0.7 }}
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  value={displayProfile.email}
                  disabled
                  style={{ opacity: 0.5 }}
                />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input
                  type="tel"
                  value={profile.phone}
                  onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                  disabled={!isEditing}
                  style={{ opacity: isEditing ? 1 : 0.7 }}
                />
              </div>
              <div className="form-group">
                <label>Verification Status</label>
                <input type="text" value="Verified" disabled style={{ opacity: 0.5 }} />
              </div>
            </div>
          </div>

          {isCompanion && (
            <>
              <div className="content-card">
                <h2>Professional Profile</h2>
                <div className="form-group">
                  <label>Tagline</label>
                  <input
                    type="text"
                    value={profile.tagline}
                    onChange={(e) => setProfile({ ...profile, tagline: e.target.value })}
                    disabled={!isEditing}
                    style={{ opacity: isEditing ? 1 : 0.7 }}
                  />
                </div>
                <div className="form-group">
                  <label>Bio</label>
                  <textarea
                    value={profile.bio}
                    onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                    disabled={!isEditing}
                    rows={4}
                    style={{
                      width: "100%",
                      padding: "0.875rem 1rem",
                      background: "rgba(255,255,255,0.03)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: "var(--radius)",
                      color: "white",
                      font: "inherit",
                      resize: "vertical",
                      opacity: isEditing ? 1 : 0.7
                    }}
                  />
                </div>
                <div className="form-group">
                  <label>Specialties</label>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                    {profile.specialties.map((s) => (
                      <span
                        key={s}
                        style={{
                          padding: "0.5rem 1rem",
                          background: "var(--gold-soft)",
                          borderRadius: "999px",
                          fontSize: "0.85rem",
                          color: "var(--gold)"
                        }}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="form-group">
                  <label>Languages</label>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                    {profile.languages.map((l) => (
                      <span
                        key={l}
                        style={{
                          padding: "0.5rem 1rem",
                          background: "rgba(255,255,255,0.05)",
                          borderRadius: "999px",
                          fontSize: "0.85rem"
                        }}
                      >
                        {l}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="content-card">
                <h2>Rates</h2>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1.5rem" }}>
                  <div className="form-group">
                    <label>Hourly Rate ($)</label>
                    <input
                      type="number"
                      value={profile.hourlyRate}
                      onChange={(e) => setProfile({ ...profile, hourlyRate: Number(e.target.value) })}
                      disabled={!isEditing}
                      style={{ opacity: isEditing ? 1 : 0.7 }}
                    />
                  </div>
                  <div className="form-group">
                    <label>Half-Day Rate ($)</label>
                    <input
                      type="number"
                      value={profile.halfDayRate}
                      onChange={(e) => setProfile({ ...profile, halfDayRate: Number(e.target.value) })}
                      disabled={!isEditing}
                      style={{ opacity: isEditing ? 1 : 0.7 }}
                    />
                  </div>
                  <div className="form-group">
                    <label>Full-Day Rate ($)</label>
                    <input
                      type="number"
                      value={profile.fullDayRate}
                      onChange={(e) => setProfile({ ...profile, fullDayRate: Number(e.target.value) })}
                      disabled={!isEditing}
                      style={{ opacity: isEditing ? 1 : 0.7 }}
                    />
                  </div>
                </div>
              </div>

              <div className="content-card">
                <h2>Available Cities</h2>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                  {profile.cities.map((city) => (
                    <span
                      key={city}
                      style={{
                        padding: "0.5rem 1rem",
                        background: "rgba(255,255,255,0.05)",
                        borderRadius: "999px",
                        fontSize: "0.85rem"
                      }}
                    >
                      {city}
                    </span>
                  ))}
                  {isEditing && (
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
                  )}
                </div>
              </div>
            </>
          )}

          {isMember && (
            <>
              <div className="content-card">
                <h2>Membership</h2>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
                  <div className="form-group">
                    <label>Membership Tier</label>
                    <input type="text" value={profile.tier} disabled style={{ opacity: 0.5 }} />
                  </div>
                  <div className="form-group">
                    <label>Member Since</label>
                    <input type="text" value="January 2024" disabled style={{ opacity: 0.5 }} />
                  </div>
                </div>
              </div>

              <div className="content-card">
                <h2>Preferences</h2>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                  {profile.preferences.map((p) => (
                    <span
                      key={p}
                      style={{
                        padding: "0.5rem 1rem",
                        background: "var(--gold-soft)",
                        borderRadius: "999px",
                        fontSize: "0.85rem",
                        color: "var(--gold)"
                      }}
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
