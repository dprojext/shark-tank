"use client";

import { useSession } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import DashboardLayout from "@/components/DashboardLayout";

export default function OnboardingPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const [step, setStep] = useState<"nda" | "profile">("nda");
  const [ndaAccepted, setNdaAccepted] = useState(false);
  const [signature, setSignature] = useState("");
  const [saving, setSaving] = useState(false);

  const [profile, setProfile] = useState({
    tagline: "",
    bio: "",
    specialties: [] as string[],
    languages: [] as string[],
    hourlyRate: 0,
    halfDayRate: 0,
    fullDayRate: 0,
    cities: [] as string[]
  });

  const [newSpecialty, setNewSpecialty] = useState("");
  const [newLanguage, setNewLanguage] = useState("");
  const [newCity, setNewCity] = useState("");

  if (!session) {
    return <div className="auth-page"><p>Loading...</p></div>;
  }

  if (session.user.role !== "COMPANION") {
    return (
      <DashboardLayout user={session.user}>
        <div className="content-card" style={{ textAlign: "center", padding: "4rem" }}>
          <h2 style={{ border: "none", marginBottom: "1rem" }}>Access Denied</h2>
          <p style={{ color: "var(--muted)" }}>This page is only for companion onboarding.</p>
        </div>
      </DashboardLayout>
    );
  }

  const handleNdaSign = async () => {
    if (!ndaAccepted || !signature.trim()) return;
    setSaving(true);
    try {
      const res = await fetch("/api/companions/sign-nda", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ signature: signature.trim() })
      });
      if (res.ok) {
        setStep("profile");
      }
    } catch (error) {
      console.error("Error signing NDA:", error);
    }
    setSaving(false);
  };

  const handleProfileSubmit = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/companions/complete-profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profile)
      });
      if (res.ok) {
        router.push("/dashboard");
        router.refresh();
      }
    } catch (error) {
      console.error("Error completing profile:", error);
    }
    setSaving(false);
  };

  const addItem = (type: "specialties" | "languages" | "cities", value: string, setter: (v: string) => void) => {
    if (!value.trim()) return;
    setProfile({ ...profile, [type]: [...profile[type], value.trim()] });
    setter("");
  };

  const removeItem = (type: "specialties" | "languages" | "cities", index: number) => {
    setProfile({ ...profile, [type]: profile[type].filter((_, i) => i !== index) });
  };

  return (
    <DashboardLayout user={session.user}>
      <div className="page-header">
        <h1>Companion Onboarding</h1>
        <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
          <span style={{ 
            padding: "0.5rem 1rem", 
            background: step === "nda" ? "var(--gold)" : "rgba(255,255,255,0.1)",
            color: step === "nda" ? "var(--night)" : "white",
            borderRadius: "999px",
            fontSize: "0.85rem"
          }}>
            1. NDA Agreement
          </span>
          <span style={{ color: "var(--muted)" }}>→</span>
          <span style={{ 
            padding: "0.5rem 1rem", 
            background: step === "profile" ? "var(--gold)" : "rgba(255,255,255,0.1)",
            color: step === "profile" ? "var(--night)" : "white",
            borderRadius: "999px",
            fontSize: "0.85rem"
          }}>
            2. Profile Setup
          </span>
        </div>
      </div>

      {step === "nda" && (
        <div className="content-card">
          <h2>Non-Disclosure Agreement</h2>
          <p style={{ color: "var(--muted)", marginBottom: "2rem" }}>
            Please read and sign the following agreement to proceed with your companion profile.
          </p>

          <div style={{ 
            background: "rgba(0,0,0,0.3)", 
            padding: "2rem", 
            borderRadius: "var(--radius)",
            maxHeight: "400px",
            overflowY: "auto",
            marginBottom: "2rem",
            fontSize: "0.9rem",
            lineHeight: "1.8"
          }}>
            <h3 style={{ color: "var(--gold)", marginBottom: "1rem" }}>SHARK TANK CONFIDENTIALITY AGREEMENT</h3>
            
            <p style={{ marginBottom: "1rem" }}>
              <strong>Effective Date:</strong> Upon electronic signature
            </p>

            <p style={{ marginBottom: "1rem" }}>
              This Non-Disclosure Agreement ("Agreement") is entered into by and between Shark Tank Platform ("Company") 
              and the undersigned Companion ("Companion").
            </p>

            <h4 style={{ marginTop: "1.5rem", marginBottom: "0.5rem" }}>1. CONFIDENTIAL INFORMATION</h4>
            <p style={{ marginBottom: "1rem" }}>
              Companion agrees to maintain strict confidentiality regarding all client information, engagement details, 
              venue locations, financial arrangements, and any personal information disclosed during the course of 
              providing companionship services through the Platform.
            </p>

            <h4 style={{ marginTop: "1.5rem", marginBottom: "0.5rem" }}>2. NON-DISCLOSURE OBLIGATIONS</h4>
            <p style={{ marginBottom: "1rem" }}>
              Companion shall not, directly or indirectly, disclose, publish, or otherwise reveal any Confidential 
              Information to any third party during or after their engagement with the Platform. This includes but 
              is not limited to: client identities, meeting locations, conversation content, and financial details.
            </p>

            <h4 style={{ marginTop: "1.5rem", marginBottom: "0.5rem" }}>3. PROFESSIONAL CONDUCT</h4>
            <p style={{ marginBottom: "1rem" }}>
              Companion agrees to maintain the highest standards of professionalism, discretion, and ethical conduct 
              in all interactions facilitated through the Platform. Any breach of professional conduct may result in 
              immediate termination and potential legal action.
            </p>

            <h4 style={{ marginTop: "1.5rem", marginBottom: "0.5rem" }}>4. MEDIA & PHOTOGRAPHY</h4>
            <p style={{ marginBottom: "1rem" }}>
              Companion shall not photograph, record, or otherwise capture any media of clients or engagements 
              without explicit written consent from all parties involved.
            </p>

            <h4 style={{ marginTop: "1.5rem", marginBottom: "0.5rem" }}>5. DURATION</h4>
            <p style={{ marginBottom: "1rem" }}>
              This Agreement shall remain in effect indefinitely, surviving the termination of Companion's 
              relationship with the Platform.
            </p>

            <h4 style={{ marginTop: "1.5rem", marginBottom: "0.5rem" }}>6. REMEDIES</h4>
            <p style={{ marginBottom: "1rem" }}>
              Companion acknowledges that any breach of this Agreement may cause irreparable harm to the Company 
              and its clients, and agrees that the Company shall be entitled to seek injunctive relief and damages.
            </p>

            <h4 style={{ marginTop: "1.5rem", marginBottom: "0.5rem" }}>7. GOVERNING LAW</h4>
            <p>
              This Agreement shall be governed by applicable international privacy and confidentiality laws.
            </p>
          </div>

          <div style={{ 
            background: "rgba(199,157,75,0.1)", 
            border: "1px solid rgba(199,157,75,0.3)",
            padding: "1.5rem", 
            borderRadius: "var(--radius)",
            marginBottom: "2rem"
          }}>
            <label style={{ display: "flex", alignItems: "flex-start", gap: "1rem", cursor: "pointer" }}>
              <input 
                type="checkbox" 
                checked={ndaAccepted}
                onChange={(e) => setNdaAccepted(e.target.checked)}
                style={{ 
                  width: "20px", 
                  height: "20px", 
                  marginTop: "2px",
                  accentColor: "var(--gold)"
                }}
              />
              <span>
                I have read, understood, and agree to be bound by the terms of this Non-Disclosure Agreement. 
                I understand that violation of this agreement may result in legal action and termination from the platform.
              </span>
            </label>
          </div>

          <div className="form-group" style={{ maxWidth: "400px" }}>
            <label>Digital Signature (Type your full legal name)</label>
            <input
              type="text"
              value={signature}
              onChange={(e) => setSignature(e.target.value)}
              placeholder="Enter your full legal name"
              style={{ fontStyle: "italic" }}
            />
          </div>

          <div style={{ display: "flex", gap: "1rem", marginTop: "2rem" }}>
            <button 
              className="btn-solid" 
              onClick={handleNdaSign}
              disabled={!ndaAccepted || !signature.trim()}
              style={{ opacity: (!ndaAccepted || !signature.trim()) ? 0.5 : 1 }}
            >
              Sign & Continue
            </button>
          </div>
        </div>
      )}

      {step === "profile" && (
        <>
          <div className="content-card">
            <h2>Professional Profile</h2>
            <p style={{ color: "var(--muted)", marginBottom: "2rem" }}>
              Create your companion profile. This information will be visible to verified members.
            </p>

            <div className="form-group">
              <label>Tagline</label>
              <input
                type="text"
                value={profile.tagline}
                onChange={(e) => setProfile({ ...profile, tagline: e.target.value })}
                placeholder="e.g., Cultural Curator, Art Enthusiast, Wine Connoisseur"
              />
            </div>

            <div className="form-group">
              <label>Bio</label>
              <textarea
                value={profile.bio}
                onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                placeholder="Tell potential clients about yourself, your interests, and what makes you unique..."
                rows={5}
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
          </div>

          <div className="content-card">
            <h2>Specialties</h2>
            <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem" }}>
              <input
                type="text"
                value={newSpecialty}
                onChange={(e) => setNewSpecialty(e.target.value)}
                placeholder="Add a specialty..."
                onKeyPress={(e) => e.key === "Enter" && addItem("specialties", newSpecialty, setNewSpecialty)}
                style={{ flex: 1 }}
              />
              <button className="btn-ghost" onClick={() => addItem("specialties", newSpecialty, setNewSpecialty)}>
                Add
              </button>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {profile.specialties.map((s, i) => (
                <span
                  key={i}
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
                  {s}
                  <button 
                    onClick={() => removeItem("specialties", i)}
                    style={{ background: "none", border: "none", color: "var(--gold)", cursor: "pointer" }}
                  >
                    ×
                  </button>
                </span>
              ))}
              {profile.specialties.length === 0 && (
                <span style={{ color: "var(--muted)", fontSize: "0.9rem" }}>No specialties added yet</span>
              )}
            </div>
          </div>

          <div className="content-card">
            <h2>Languages</h2>
            <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem" }}>
              <input
                type="text"
                value={newLanguage}
                onChange={(e) => setNewLanguage(e.target.value)}
                placeholder="Add a language..."
                onKeyPress={(e) => e.key === "Enter" && addItem("languages", newLanguage, setNewLanguage)}
                style={{ flex: 1 }}
              />
              <button className="btn-ghost" onClick={() => addItem("languages", newLanguage, setNewLanguage)}>
                Add
              </button>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {profile.languages.map((l, i) => (
                <span
                  key={i}
                  style={{
                    padding: "0.5rem 1rem",
                    background: "rgba(255,255,255,0.05)",
                    borderRadius: "999px",
                    fontSize: "0.85rem",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem"
                  }}
                >
                  {l}
                  <button 
                    onClick={() => removeItem("languages", i)}
                    style={{ background: "none", border: "none", color: "white", cursor: "pointer" }}
                  >
                    ×
                  </button>
                </span>
              ))}
              {profile.languages.length === 0 && (
                <span style={{ color: "var(--muted)", fontSize: "0.9rem" }}>No languages added yet</span>
              )}
            </div>
          </div>

          <div className="content-card">
            <h2>Rates</h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1.5rem" }}>
              <div className="form-group">
                <label>Hourly Rate ($)</label>
                <input
                  type="number"
                  value={profile.hourlyRate || ""}
                  onChange={(e) => setProfile({ ...profile, hourlyRate: Number(e.target.value) })}
                  placeholder="500"
                />
              </div>
              <div className="form-group">
                <label>Half-Day Rate ($)</label>
                <input
                  type="number"
                  value={profile.halfDayRate || ""}
                  onChange={(e) => setProfile({ ...profile, halfDayRate: Number(e.target.value) })}
                  placeholder="1800"
                />
              </div>
              <div className="form-group">
                <label>Full-Day Rate ($)</label>
                <input
                  type="number"
                  value={profile.fullDayRate || ""}
                  onChange={(e) => setProfile({ ...profile, fullDayRate: Number(e.target.value) })}
                  placeholder="3200"
                />
              </div>
            </div>
          </div>

          <div className="content-card">
            <h2>Available Cities</h2>
            <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem" }}>
              <input
                type="text"
                value={newCity}
                onChange={(e) => setNewCity(e.target.value)}
                placeholder="Add a city..."
                onKeyPress={(e) => e.key === "Enter" && addItem("cities", newCity, setNewCity)}
                style={{ flex: 1 }}
              />
              <button className="btn-ghost" onClick={() => addItem("cities", newCity, setNewCity)}>
                Add
              </button>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {profile.cities.map((c, i) => (
                <span
                  key={i}
                  style={{
                    padding: "0.5rem 1rem",
                    background: "rgba(255,255,255,0.05)",
                    borderRadius: "999px",
                    fontSize: "0.85rem",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem"
                  }}
                >
                  {c}
                  <button 
                    onClick={() => removeItem("cities", i)}
                    style={{ background: "none", border: "none", color: "white", cursor: "pointer" }}
                  >
                    ×
                  </button>
                </span>
              ))}
              {profile.cities.length === 0 && (
                <span style={{ color: "var(--muted)", fontSize: "0.9rem" }}>No cities added yet</span>
              )}
            </div>
          </div>

          <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
            <button className="btn-ghost" onClick={() => setStep("nda")}>
              ← Back to NDA
            </button>
            <button 
              className="btn-solid" 
              onClick={handleProfileSubmit}
              disabled={saving || !profile.tagline || !profile.bio}
              style={{ opacity: (saving || !profile.tagline || !profile.bio) ? 0.5 : 1 }}
            >
              {saving ? "Saving..." : "Complete Profile & Go Live"}
            </button>
          </div>
        </>
      )}
    </DashboardLayout>
  );
}
