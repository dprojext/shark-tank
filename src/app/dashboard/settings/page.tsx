"use client";

import { useSession } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import DashboardLayout from "@/components/DashboardLayout";
import Modal, { ModalActions } from "@/components/Modal";
import Toast, { useToast } from "@/components/Toast";

type SettingsTab = "branding" | "language" | "signup" | "legal" | "safety" | "financial" | "notifications" | "data";

export default function SettingsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const { toast, showToast, hideToast } = useToast();
  const [activeTab, setActiveTab] = useState<SettingsTab>("branding");
  const [saved, setSaved] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [confirmAction, setConfirmAction] = useState<string>("");
  const [showEditDocModal, setShowEditDocModal] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showSignedDocsModal, setShowSignedDocsModal] = useState(false);
  const [editingDoc, setEditingDoc] = useState<string>("");
  const [docContent, setDocContent] = useState("");

  const [branding, setBranding] = useState({
    siteName: "Shark Tank",
    tagline: "Elite Companionship Platform",
    backgroundColor: "#0a0c10",
    accentColor: "#c79d4b",
    logoUrl: "/logo.png",
    faviconUrl: "/favicon.ico",
    fontFamily: "Inter",
    footerText: "© 2024 Shark Tank. All rights reserved."
  });

  const [language, setLanguage] = useState({
    defaultLanguage: "en",
    availableLanguages: ["en", "am", "fr", "es", "de", "zh"],
    dateFormat: "MM/DD/YYYY",
    timeFormat: "12h",
    currency: "USD",
    timezone: "UTC"
  });

  const [signup, setSignup] = useState({
    memberSignupEnabled: true,
    companionSignupEnabled: true,
    requireEmailVerification: true,
    requirePhoneVerification: true,
    requireInviteCode: true,
    autoApproveMembers: false,
    autoApproveCompanions: false,
    minAge: 21,
    allowedCountries: ["US", "UK", "FR", "DE", "SG", "AE"]
  });

  const [legal, setLegal] = useState({
    requireNDA: true,
    requireTerms: true,
    requirePrivacyPolicy: true,
    ndaVersion: "2.1",
    termsVersion: "3.0",
    privacyVersion: "2.5"
  });

  const [safety, setSafety] = useState({
    checkInInterval: 60,
    panicResponseTime: 5,
    requireVenueApproval: true,
    maxBookingDuration: 24,
    autoEscalateAfter: 15
  });

  const [financial, setFinancial] = useState({
    commissionRate: 15,
    escrowHoldDays: 3,
    minBookingAmount: 500,
    maxBookingAmount: 50000,
    payoutSchedule: "weekly",
    currency: "USD"
  });

  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    smsNotifications: true,
    pushNotifications: true,
    safetyAlerts: true
  });

  if (status === "loading") {
    return (
      <div className="auth-page">
        <div style={{ textAlign: "center" }}>
          <div className="loading-spinner" style={{ margin: "0 auto 1rem" }} />
          <p>Loading settings...</p>
        </div>
      </div>
    );
  }

  if (!session) {
    router.push("/login");
    return null;
  }

  if (session.user.role !== "SUPER_ADMIN") {
    return (
      <DashboardLayout user={session.user}>
        <div className="content-card" style={{ textAlign: "center", padding: "4rem" }}>
          <h2 style={{ border: "none", marginBottom: "1rem" }}>Access Denied</h2>
          <p style={{ color: "var(--muted)" }}>Only Super Admins can access platform settings.</p>
        </div>
      </DashboardLayout>
    );
  }

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleDangerAction = (action: string) => {
    setConfirmAction(action);
    setShowConfirmModal(true);
  };

  const tabs: { id: SettingsTab; label: string; icon: string }[] = [
    { id: "branding", label: "Branding", icon: "🎨" },
    { id: "language", label: "Language & Region", icon: "🌐" },
    { id: "signup", label: "Signup & Access", icon: "🔐" },
    { id: "legal", label: "Legal Documents", icon: "📜" },
    { id: "safety", label: "Safety", icon: "🛡️" },
    { id: "financial", label: "Financial", icon: "💰" },
    { id: "notifications", label: "Notifications", icon: "🔔" },
    { id: "data", label: "Data", icon: "⚠️" }
  ];

  const inputStyle = {
    width: "100%",
    padding: "0.875rem 1rem",
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "8px",
    color: "white",
    fontSize: "0.95rem"
  };

  const checkboxRowStyle = {
    display: "flex" as const,
    alignItems: "center" as const,
    gap: "1rem",
    padding: "0.75rem 0",
    borderBottom: "1px solid rgba(255,255,255,0.05)"
  };

  return (
    <DashboardLayout user={session.user}>
      <div className="page-header">
        <h1>Platform Settings</h1>
        <button className="btn-solid" onClick={handleSave}>
          {saved ? "✓ Saved" : "Save Changes"}
        </button>
      </div>

      {/* Tab Navigation */}
      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1.5rem", overflowX: "auto", paddingBottom: "0.5rem" }}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              padding: "0.75rem 1.25rem",
              background: activeTab === tab.id ? "rgba(199,157,75,0.15)" : "rgba(255,255,255,0.02)",
              border: `1px solid ${activeTab === tab.id ? "var(--gold)" : "rgba(255,255,255,0.08)"}`,
              borderRadius: "8px",
              color: activeTab === tab.id ? "var(--gold)" : "var(--muted)",
              cursor: "pointer",
              whiteSpace: "nowrap",
              transition: "all 0.2s",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem"
            }}
          >
            <span>{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Branding Tab */}
      {activeTab === "branding" && (
        <div className="content-card">
          <h2>Branding & Appearance</h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
            <div className="form-group">
              <label>Site Name</label>
              <input type="text" value={branding.siteName} onChange={(e) => setBranding({ ...branding, siteName: e.target.value })} style={inputStyle} />
            </div>
            <div className="form-group">
              <label>Tagline</label>
              <input type="text" value={branding.tagline} onChange={(e) => setBranding({ ...branding, tagline: e.target.value })} style={inputStyle} />
            </div>
            <div className="form-group">
              <label>Background Color</label>
              <div style={{ display: "flex", gap: "0.5rem" }}>
                <input type="color" value={branding.backgroundColor} onChange={(e) => setBranding({ ...branding, backgroundColor: e.target.value })} style={{ width: "50px", height: "42px", border: "none", borderRadius: "8px", cursor: "pointer" }} />
                <input type="text" value={branding.backgroundColor} onChange={(e) => setBranding({ ...branding, backgroundColor: e.target.value })} style={{ ...inputStyle, flex: 1 }} />
              </div>
            </div>
            <div className="form-group">
              <label>Accent Color</label>
              <div style={{ display: "flex", gap: "0.5rem" }}>
                <input type="color" value={branding.accentColor} onChange={(e) => setBranding({ ...branding, accentColor: e.target.value })} style={{ width: "50px", height: "42px", border: "none", borderRadius: "8px", cursor: "pointer" }} />
                <input type="text" value={branding.accentColor} onChange={(e) => setBranding({ ...branding, accentColor: e.target.value })} style={{ ...inputStyle, flex: 1 }} />
              </div>
            </div>
            <div className="form-group">
              <label>Logo</label>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                <input type="text" value={branding.logoUrl} onChange={(e) => setBranding({ ...branding, logoUrl: e.target.value })} placeholder="Logo URL" style={inputStyle} />
                <div style={{
                  padding: "1.5rem",
                  background: "rgba(255,255,255,0.02)",
                  border: "2px dashed rgba(255,255,255,0.1)",
                  borderRadius: "8px",
                  textAlign: "center",
                  cursor: "pointer"
                }}>
                  <p style={{ color: "var(--muted)", marginBottom: "0.25rem", fontSize: "0.9rem" }}>📷 Click to upload logo</p>
                  <p style={{ color: "var(--muted)", fontSize: "0.75rem" }}>PNG, SVG, or JPG (max 2MB)</p>
                </div>
              </div>
            </div>
            <div className="form-group">
              <label>Font Family</label>
              <select value={branding.fontFamily} onChange={(e) => setBranding({ ...branding, fontFamily: e.target.value })} style={inputStyle}>
                <option value="Inter">Inter</option>
                <option value="Roboto">Roboto</option>
                <option value="Open Sans">Open Sans</option>
                <option value="Lato">Lato</option>
                <option value="Montserrat">Montserrat</option>
                <option value="Playfair Display">Playfair Display</option>
                <option value="Poppins">Poppins</option>
              </select>
            </div>
            <div className="form-group" style={{ gridColumn: "1 / -1" }}>
              <label>Footer Text</label>
              <input type="text" value={branding.footerText} onChange={(e) => setBranding({ ...branding, footerText: e.target.value })} style={inputStyle} />
            </div>
          </div>
        </div>
      )}

      {/* Language Tab */}
      {activeTab === "language" && (
        <div className="content-card">
          <h2>Language & Regional Settings</h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
            <div className="form-group">
              <label>Default Language</label>
              <select value={language.defaultLanguage} onChange={(e) => setLanguage({ ...language, defaultLanguage: e.target.value })} style={inputStyle}>
                <option value="en">English</option>
                <option value="am">አማርኛ (Amharic)</option>
                <option value="fr">Français (French)</option>
                <option value="es">Español (Spanish)</option>
                <option value="de">Deutsch (German)</option>
                <option value="zh">中文 (Chinese)</option>
              </select>
            </div>
            <div className="form-group">
              <label>Date Format</label>
              <select value={language.dateFormat} onChange={(e) => setLanguage({ ...language, dateFormat: e.target.value })} style={inputStyle}>
                <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                <option value="YYYY-MM-DD">YYYY-MM-DD</option>
              </select>
            </div>
            <div className="form-group">
              <label>Time Format</label>
              <select value={language.timeFormat} onChange={(e) => setLanguage({ ...language, timeFormat: e.target.value })} style={inputStyle}>
                <option value="12h">12 Hour (AM/PM)</option>
                <option value="24h">24 Hour</option>
              </select>
            </div>
            <div className="form-group">
              <label>Default Currency</label>
              <select value={language.currency} onChange={(e) => setLanguage({ ...language, currency: e.target.value })} style={inputStyle}>
                <option value="USD">USD ($)</option>
                <option value="ETB">ETB (Br)</option>
                <option value="EUR">EUR (€)</option>
                <option value="GBP">GBP (£)</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Signup Tab */}
      {activeTab === "signup" && (
        <div className="content-card">
          <h2>Signup & Access Control</h2>
          <div style={checkboxRowStyle}>
            <input type="checkbox" id="memberSignup" checked={signup.memberSignupEnabled} onChange={(e) => setSignup({ ...signup, memberSignupEnabled: e.target.checked })} style={{ width: "20px", height: "20px", accentColor: "var(--gold)" }} />
            <div>
              <label htmlFor="memberSignup" style={{ marginBottom: 0, cursor: "pointer" }}>Enable Member Signups</label>
              <p style={{ color: "var(--muted)", fontSize: "0.8rem", margin: 0 }}>Allow new members to register</p>
            </div>
          </div>
          <div style={checkboxRowStyle}>
            <input type="checkbox" id="companionSignup" checked={signup.companionSignupEnabled} onChange={(e) => setSignup({ ...signup, companionSignupEnabled: e.target.checked })} style={{ width: "20px", height: "20px", accentColor: "var(--gold)" }} />
            <div>
              <label htmlFor="companionSignup" style={{ marginBottom: 0, cursor: "pointer" }}>Enable Companion Applications</label>
              <p style={{ color: "var(--muted)", fontSize: "0.8rem", margin: 0 }}>Allow new companion applications</p>
            </div>
          </div>
          <div style={checkboxRowStyle}>
            <input type="checkbox" id="requireInvite" checked={signup.requireInviteCode} onChange={(e) => setSignup({ ...signup, requireInviteCode: e.target.checked })} style={{ width: "20px", height: "20px", accentColor: "var(--gold)" }} />
            <div>
              <label htmlFor="requireInvite" style={{ marginBottom: 0, cursor: "pointer" }}>Require Invite Code</label>
              <p style={{ color: "var(--muted)", fontSize: "0.8rem", margin: 0 }}>Members need an invite code to register</p>
            </div>
          </div>
          <div style={{ marginTop: "1.5rem" }}>
            <div className="form-group">
              <label>Minimum Age Requirement</label>
              <input type="number" value={signup.minAge} onChange={(e) => setSignup({ ...signup, minAge: Number(e.target.value) })} min={18} max={30} style={{ ...inputStyle, width: "120px" }} />
            </div>
          </div>
        </div>
      )}

      {/* Legal Tab */}
      {activeTab === "legal" && (
        <div className="content-card">
          <h2>Legal Documents & NDA Management</h2>
          <div style={checkboxRowStyle}>
            <input type="checkbox" id="requireNDA" checked={legal.requireNDA} onChange={(e) => setLegal({ ...legal, requireNDA: e.target.checked })} style={{ width: "20px", height: "20px", accentColor: "var(--gold)" }} />
            <div style={{ flex: 1 }}>
              <label htmlFor="requireNDA" style={{ marginBottom: 0, cursor: "pointer" }}>Require NDA Signature</label>
              <p style={{ color: "var(--muted)", fontSize: "0.8rem", margin: 0 }}>All users must sign NDA before access</p>
            </div>
            <span style={{ color: "var(--muted)", fontSize: "0.8rem" }}>v{legal.ndaVersion}</span>
            <button className="btn-ghost" style={{ padding: "0.5rem 1rem" }} onClick={() => { setEditingDoc("NDA"); setDocContent("This Non-Disclosure Agreement (\"Agreement\") is entered into...\n\n1. CONFIDENTIAL INFORMATION\nThe parties agree to keep all information confidential...\n\n2. OBLIGATIONS\nBoth parties shall protect confidential information...\n\n3. TERM\nThis agreement shall remain in effect for 5 years..."); setShowEditDocModal(true); }}>Edit</button>
          </div>
          <div style={checkboxRowStyle}>
            <input type="checkbox" id="requireTerms" checked={legal.requireTerms} onChange={(e) => setLegal({ ...legal, requireTerms: e.target.checked })} style={{ width: "20px", height: "20px", accentColor: "var(--gold)" }} />
            <div style={{ flex: 1 }}>
              <label htmlFor="requireTerms" style={{ marginBottom: 0, cursor: "pointer" }}>Require Terms Acceptance</label>
              <p style={{ color: "var(--muted)", fontSize: "0.8rem", margin: 0 }}>Users must accept Terms of Service</p>
            </div>
            <span style={{ color: "var(--muted)", fontSize: "0.8rem" }}>v{legal.termsVersion}</span>
            <button className="btn-ghost" style={{ padding: "0.5rem 1rem" }} onClick={() => { setEditingDoc("Terms of Service"); setDocContent("TERMS OF SERVICE\n\n1. ACCEPTANCE OF TERMS\nBy accessing this platform, you agree to these terms...\n\n2. USER RESPONSIBILITIES\nUsers must maintain accurate account information...\n\n3. PROHIBITED ACTIVITIES\nUsers may not engage in illegal activities..."); setShowEditDocModal(true); }}>Edit</button>
          </div>
          <div style={checkboxRowStyle}>
            <input type="checkbox" id="requirePrivacy" checked={legal.requirePrivacyPolicy} onChange={(e) => setLegal({ ...legal, requirePrivacyPolicy: e.target.checked })} style={{ width: "20px", height: "20px", accentColor: "var(--gold)" }} />
            <div style={{ flex: 1 }}>
              <label htmlFor="requirePrivacy" style={{ marginBottom: 0, cursor: "pointer" }}>Require Privacy Policy Acceptance</label>
              <p style={{ color: "var(--muted)", fontSize: "0.8rem", margin: 0 }}>Users must accept Privacy Policy</p>
            </div>
            <span style={{ color: "var(--muted)", fontSize: "0.8rem" }}>v{legal.privacyVersion}</span>
            <button className="btn-ghost" style={{ padding: "0.5rem 1rem" }} onClick={() => { setEditingDoc("Privacy Policy"); setDocContent("PRIVACY POLICY\n\n1. INFORMATION WE COLLECT\nWe collect personal information you provide...\n\n2. HOW WE USE YOUR INFORMATION\nWe use information to provide services...\n\n3. DATA SECURITY\nWe implement security measures to protect your data..."); setShowEditDocModal(true); }}>Edit</button>
          </div>
          <div style={{ marginTop: "1.5rem", display: "flex", gap: "0.5rem" }}>
            <button className="btn-solid" onClick={() => setShowUploadModal(true)}>Upload New Document</button>
            <button className="btn-ghost" onClick={() => setShowSignedDocsModal(true)}>View Signed Documents</button>
          </div>
        </div>
      )}

      {/* Safety Tab */}
      {activeTab === "safety" && (
        <div className="content-card">
          <h2>Safety & Security Settings</h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
            <div className="form-group">
              <label>Check-in Interval (Minutes)</label>
              <input type="number" value={safety.checkInInterval} onChange={(e) => setSafety({ ...safety, checkInInterval: Number(e.target.value) })} min={15} max={120} style={inputStyle} />
              <p style={{ color: "var(--muted)", fontSize: "0.8rem", marginTop: "0.5rem" }}>How often companions check in during engagements</p>
            </div>
            <div className="form-group">
              <label>Panic Response Time (Minutes)</label>
              <input type="number" value={safety.panicResponseTime} onChange={(e) => setSafety({ ...safety, panicResponseTime: Number(e.target.value) })} min={1} max={15} style={inputStyle} />
              <p style={{ color: "var(--muted)", fontSize: "0.8rem", marginTop: "0.5rem" }}>Target response time for safety officers</p>
            </div>
            <div className="form-group">
              <label>Auto-Escalate After (Minutes)</label>
              <input type="number" value={safety.autoEscalateAfter} onChange={(e) => setSafety({ ...safety, autoEscalateAfter: Number(e.target.value) })} min={5} max={60} style={inputStyle} />
            </div>
            <div className="form-group">
              <label>Max Booking Duration (Hours)</label>
              <input type="number" value={safety.maxBookingDuration} onChange={(e) => setSafety({ ...safety, maxBookingDuration: Number(e.target.value) })} min={1} max={72} style={inputStyle} />
            </div>
          </div>
        </div>
      )}

      {/* Financial Tab */}
      {activeTab === "financial" && (
        <div className="content-card">
          <h2>Financial Settings</h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
            <div className="form-group">
              <label>Platform Currency</label>
              <select value={financial.currency} onChange={(e) => setFinancial({ ...financial, currency: e.target.value })} style={inputStyle}>
                <option value="USD">USD - US Dollar ($)</option>
                <option value="ETB">ETB - Ethiopian Birr (Br)</option>
                <option value="EUR">EUR - Euro (€)</option>
                <option value="GBP">GBP - British Pound (£)</option>
              </select>
            </div>
            <div className="form-group">
              <label>Platform Commission (%)</label>
              <input type="number" value={financial.commissionRate} onChange={(e) => setFinancial({ ...financial, commissionRate: Number(e.target.value) })} min={0} max={50} style={inputStyle} />
            </div>
            <div className="form-group">
              <label>Escrow Hold Period (Days)</label>
              <input type="number" value={financial.escrowHoldDays} onChange={(e) => setFinancial({ ...financial, escrowHoldDays: Number(e.target.value) })} min={1} max={14} style={inputStyle} />
            </div>
            <div className="form-group">
              <label>Payout Schedule</label>
              <select value={financial.payoutSchedule} onChange={(e) => setFinancial({ ...financial, payoutSchedule: e.target.value })} style={inputStyle}>
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="biweekly">Bi-Weekly</option>
                <option value="monthly">Monthly</option>
              </select>
            </div>
            <div className="form-group">
              <label>Minimum Booking Amount</label>
              <input type="number" value={financial.minBookingAmount} onChange={(e) => setFinancial({ ...financial, minBookingAmount: Number(e.target.value) })} min={0} style={inputStyle} />
            </div>
            <div className="form-group">
              <label>Maximum Booking Amount</label>
              <input type="number" value={financial.maxBookingAmount} onChange={(e) => setFinancial({ ...financial, maxBookingAmount: Number(e.target.value) })} min={1000} style={inputStyle} />
            </div>
          </div>
        </div>
      )}

      {/* Notifications Tab */}
      {activeTab === "notifications" && (
        <div className="content-card">
          <h2>Notification Settings</h2>
          <div style={checkboxRowStyle}>
            <input type="checkbox" id="emailNotif" checked={notifications.emailNotifications} onChange={(e) => setNotifications({ ...notifications, emailNotifications: e.target.checked })} style={{ width: "20px", height: "20px", accentColor: "var(--gold)" }} />
            <div>
              <label htmlFor="emailNotif" style={{ marginBottom: 0, cursor: "pointer" }}>Email Notifications</label>
              <p style={{ color: "var(--muted)", fontSize: "0.8rem", margin: 0 }}>Send notifications via email</p>
            </div>
          </div>
          <div style={checkboxRowStyle}>
            <input type="checkbox" id="smsNotif" checked={notifications.smsNotifications} onChange={(e) => setNotifications({ ...notifications, smsNotifications: e.target.checked })} style={{ width: "20px", height: "20px", accentColor: "var(--gold)" }} />
            <div>
              <label htmlFor="smsNotif" style={{ marginBottom: 0, cursor: "pointer" }}>SMS Notifications</label>
              <p style={{ color: "var(--muted)", fontSize: "0.8rem", margin: 0 }}>Send notifications via SMS</p>
            </div>
          </div>
          <div style={checkboxRowStyle}>
            <input type="checkbox" id="safetyAlerts" checked={notifications.safetyAlerts} onChange={(e) => setNotifications({ ...notifications, safetyAlerts: e.target.checked })} style={{ width: "20px", height: "20px", accentColor: "var(--gold)" }} />
            <div>
              <label htmlFor="safetyAlerts" style={{ marginBottom: 0, cursor: "pointer" }}>Safety Alerts</label>
              <p style={{ color: "var(--muted)", fontSize: "0.8rem", margin: 0 }}>Critical safety notifications (recommended)</p>
            </div>
          </div>
        </div>
      )}

      {/* Data Tab (Danger Zone) */}
      {activeTab === "data" && (
        <div className="content-card" style={{ borderColor: "rgba(231,76,60,0.3)" }}>
          <h2 style={{ color: "#e74c3c" }}>⚠️ Data Management</h2>
          <p style={{ color: "var(--muted)", marginBottom: "1.5rem" }}>
            Manage platform data exports, imports, and critical operations. Use with caution.
          </p>
          
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
            <div style={{ padding: "1.5rem", background: "rgba(255,255,255,0.02)", borderRadius: "var(--radius)", border: "1px solid rgba(255,255,255,0.05)" }}>
              <h3 style={{ marginBottom: "0.5rem" }}>📤 Export Data</h3>
              <p style={{ color: "var(--muted)", fontSize: "0.85rem", marginBottom: "1rem" }}>Download all platform data in various formats.</p>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                <button className="btn-solid" style={{ justifyContent: "flex-start" }} onClick={() => handleDangerAction("exportAllData")}>📦 Export All Data (Complete Backup)</button>
                <button className="btn-ghost" style={{ justifyContent: "flex-start" }} onClick={() => handleDangerAction("exportUsers")}>Export Users (CSV)</button>
                <button className="btn-ghost" style={{ justifyContent: "flex-start" }} onClick={() => handleDangerAction("exportCompanions")}>Export Companions (CSV)</button>
                <button className="btn-ghost" style={{ justifyContent: "flex-start" }} onClick={() => handleDangerAction("exportBookings")}>Export Bookings (CSV)</button>
                <button className="btn-ghost" style={{ justifyContent: "flex-start" }} onClick={() => handleDangerAction("exportTransactions")}>Export Transactions (CSV)</button>
                <button className="btn-ghost" style={{ justifyContent: "flex-start" }} onClick={() => handleDangerAction("exportAll")}>Export All Data (JSON)</button>
              </div>
            </div>
            
            <div style={{ padding: "1.5rem", background: "rgba(255,255,255,0.02)", borderRadius: "var(--radius)", border: "1px solid rgba(255,255,255,0.05)" }}>
              <h3 style={{ marginBottom: "0.5rem" }}>📥 Import Data</h3>
              <p style={{ color: "var(--muted)", fontSize: "0.85rem", marginBottom: "1rem" }}>Import data from backup or migration files.</p>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                <button className="btn-solid" style={{ justifyContent: "flex-start" }} onClick={() => handleDangerAction("importAllData")}>📦 Import All Data (Full Restore)</button>
                <button className="btn-ghost" style={{ justifyContent: "flex-start" }} onClick={() => handleDangerAction("importUsers")}>Import Users</button>
                <button className="btn-ghost" style={{ justifyContent: "flex-start" }} onClick={() => handleDangerAction("importCompanions")}>Import Companions</button>
                <button className="btn-ghost" style={{ justifyContent: "flex-start" }} onClick={() => handleDangerAction("importBookings")}>Import Bookings</button>
                <button className="btn-ghost" style={{ justifyContent: "flex-start" }} onClick={() => handleDangerAction("importBackup")}>Restore from Backup</button>
              </div>
            </div>
            
            <div style={{ padding: "1.5rem", background: "rgba(255,255,255,0.02)", borderRadius: "var(--radius)", border: "1px solid rgba(255,255,255,0.05)" }}>
              <h3 style={{ marginBottom: "0.5rem" }}>🗑️ Clear Data</h3>
              <p style={{ color: "var(--muted)", fontSize: "0.85rem", marginBottom: "1rem" }}>Remove specific data from the platform.</p>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                <button className="btn-ghost" style={{ justifyContent: "flex-start", borderColor: "rgba(231,76,60,0.3)", color: "#e74c3c" }} onClick={() => handleDangerAction("clearLogs")}>Clear Audit Logs</button>
                <button className="btn-ghost" style={{ justifyContent: "flex-start", borderColor: "rgba(231,76,60,0.3)", color: "#e74c3c" }} onClick={() => handleDangerAction("clearCache")}>Clear System Cache</button>
                <button className="btn-ghost" style={{ justifyContent: "flex-start", borderColor: "rgba(231,76,60,0.3)", color: "#e74c3c" }} onClick={() => handleDangerAction("clearMessages")}>Clear Old Messages</button>
              </div>
            </div>
            
            <div style={{ padding: "1.5rem", background: "rgba(231,76,60,0.05)", borderRadius: "var(--radius)", border: "1px solid rgba(231,76,60,0.2)" }}>
              <h3 style={{ marginBottom: "0.5rem", color: "#e74c3c" }}>💀 Destructive Actions</h3>
              <p style={{ color: "var(--muted)", fontSize: "0.85rem", marginBottom: "1rem" }}>These actions cannot be undone. Proceed with extreme caution.</p>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                <button className="btn-danger" onClick={() => handleDangerAction("resetSettings")}>Reset All Settings</button>
                <button className="btn-danger" onClick={() => handleDangerAction("deleteAllUsers")}>Delete All Users</button>
                <button className="btn-danger" onClick={() => handleDangerAction("resetPlatform")}>Factory Reset Platform</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Modal */}
      <Modal isOpen={showConfirmModal} onClose={() => setShowConfirmModal(false)} title="Confirm Action" danger>
        <p style={{ color: "var(--muted)", marginBottom: "1rem" }}>
          {confirmAction === "exportAllData" && "This will create a complete backup of all platform data. Continue?"}
          {confirmAction === "exportUsers" && "This will export all user data as CSV. Continue?"}
          {confirmAction === "exportCompanions" && "This will export all companion data as CSV. Continue?"}
          {confirmAction === "exportBookings" && "This will export all booking data as CSV. Continue?"}
          {confirmAction === "exportTransactions" && "This will export all transaction data as CSV. Continue?"}
          {confirmAction === "exportAll" && "This will export all platform data as JSON. Continue?"}
          {confirmAction === "importAllData" && "⚠️ This will import all data from a backup file. Existing data may be overwritten!"}
          {confirmAction === "importUsers" && "This will import users from a file. Existing users may be affected."}
          {confirmAction === "importCompanions" && "This will import companions from a file. Existing companions may be affected."}
          {confirmAction === "importBookings" && "This will import bookings from a file. Existing bookings may be affected."}
          {confirmAction === "importBackup" && "This will restore from a backup. Current data may be overwritten."}
          {confirmAction === "clearLogs" && "This will permanently delete all audit logs. This action cannot be undone."}
          {confirmAction === "clearCache" && "This will clear all system cache. The platform may be slower temporarily."}
          {confirmAction === "clearMessages" && "This will delete messages older than 90 days. This cannot be undone."}
          {confirmAction === "resetSettings" && "This will reset all settings to defaults. Your customizations will be lost."}
          {confirmAction === "deleteAllUsers" && "⚠️ WARNING: This will permanently delete ALL users and their data!"}
          {confirmAction === "resetPlatform" && "⚠️ CRITICAL: This will completely reset the platform to factory state. ALL DATA WILL BE LOST!"}
        </p>
        <ModalActions>
          <button className="btn-danger" onClick={() => { showToast(`${confirmAction} action executed`, "success"); setShowConfirmModal(false); }}>Confirm</button>
          <button className="btn-ghost" onClick={() => setShowConfirmModal(false)}>Cancel</button>
        </ModalActions>
      </Modal>

      {/* Edit Document Modal */}
      <Modal isOpen={showEditDocModal} onClose={() => setShowEditDocModal(false)} title={`Edit ${editingDoc}`}>
        <div className="form-group">
          <label>Document Content</label>
          <textarea
            value={docContent}
            onChange={(e) => setDocContent(e.target.value)}
            rows={12}
            style={{
              width: "100%",
              padding: "0.875rem 1rem",
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "8px",
              color: "white",
              font: "inherit",
              fontSize: "0.9rem",
              resize: "vertical",
              lineHeight: "1.6"
            }}
          />
        </div>
        <div className="form-group">
          <label>Version</label>
          <input
            type="text"
            defaultValue={editingDoc === "NDA" ? legal.ndaVersion : editingDoc === "Terms of Service" ? legal.termsVersion : legal.privacyVersion}
            style={{
              width: "120px",
              padding: "0.875rem 1rem",
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "8px",
              color: "white"
            }}
          />
        </div>
        <ModalActions>
          <button className="btn-solid" onClick={() => { showToast(`${editingDoc} saved!`, "success"); setShowEditDocModal(false); }}>Save Document</button>
          <button className="btn-ghost" onClick={() => setShowEditDocModal(false)}>Cancel</button>
        </ModalActions>
      </Modal>

      {/* Upload Document Modal */}
      <Modal isOpen={showUploadModal} onClose={() => setShowUploadModal(false)} title="Upload New Document">
        <div className="form-group">
          <label>Document Type</label>
          <select style={{
            width: "100%",
            padding: "0.875rem 1rem",
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: "8px",
            color: "white"
          }}>
            <option value="nda">Non-Disclosure Agreement (NDA)</option>
            <option value="terms">Terms of Service</option>
            <option value="privacy">Privacy Policy</option>
            <option value="companion">Companion Agreement</option>
            <option value="member">Member Agreement</option>
            <option value="other">Other Legal Document</option>
          </select>
        </div>
        <div className="form-group">
          <label>Document Name</label>
          <input type="text" placeholder="e.g., Updated NDA 2026" style={{
            width: "100%",
            padding: "0.875rem 1rem",
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: "8px",
            color: "white"
          }} />
        </div>
        <div className="form-group">
          <label>Upload File</label>
          <div style={{
            padding: "2rem",
            background: "rgba(255,255,255,0.02)",
            border: "2px dashed rgba(255,255,255,0.1)",
            borderRadius: "8px",
            textAlign: "center",
            cursor: "pointer"
          }}>
            <p style={{ color: "var(--muted)", marginBottom: "0.5rem" }}>📄 Drop file here or click to browse</p>
            <p style={{ color: "var(--muted)", fontSize: "0.8rem" }}>Supported: PDF, DOCX, TXT (max 10MB)</p>
          </div>
        </div>
        <ModalActions>
          <button className="btn-solid" onClick={() => { showToast("Document uploaded!", "success"); setShowUploadModal(false); }}>Upload Document</button>
          <button className="btn-ghost" onClick={() => setShowUploadModal(false)}>Cancel</button>
        </ModalActions>
      </Modal>

      {/* View Signed Documents Modal */}
      <Modal isOpen={showSignedDocsModal} onClose={() => setShowSignedDocsModal(false)} title="Signed Documents">
        <div style={{ maxHeight: "400px", overflowY: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
                <th style={{ textAlign: "left", padding: "0.75rem 0.5rem", color: "var(--muted)", fontSize: "0.8rem" }}>User</th>
                <th style={{ textAlign: "left", padding: "0.75rem 0.5rem", color: "var(--muted)", fontSize: "0.8rem" }}>Document</th>
                <th style={{ textAlign: "left", padding: "0.75rem 0.5rem", color: "var(--muted)", fontSize: "0.8rem" }}>Signed</th>
                <th style={{ textAlign: "left", padding: "0.75rem 0.5rem", color: "var(--muted)", fontSize: "0.8rem" }}>Version</th>
              </tr>
            </thead>
            <tbody>
              {[
                { user: "J. Hartwell", doc: "NDA", date: "Jan 3, 2026", version: "2.1" },
                { user: "J. Hartwell", doc: "Terms", date: "Jan 3, 2026", version: "3.0" },
                { user: "Ayla Moreau", doc: "NDA", date: "Dec 15, 2025", version: "2.1" },
                { user: "Ayla Moreau", doc: "Companion Agreement", date: "Dec 15, 2025", version: "1.5" },
                { user: "R. Sterling", doc: "NDA", date: "Dec 10, 2025", version: "2.0" },
                { user: "Mateo Vance", doc: "NDA", date: "Nov 28, 2025", version: "2.0" },
              ].map((item, i) => (
                <tr key={i} style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                  <td style={{ padding: "0.75rem 0.5rem" }}>{item.user}</td>
                  <td style={{ padding: "0.75rem 0.5rem" }}>{item.doc}</td>
                  <td style={{ padding: "0.75rem 0.5rem", color: "var(--muted)" }}>{item.date}</td>
                  <td style={{ padding: "0.75rem 0.5rem", color: "var(--gold)" }}>v{item.version}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ModalActions>
          <button className="btn-ghost" onClick={() => showToast("Exporting signed documents...", "info")}>Export All</button>
          <button className="btn-ghost" onClick={() => setShowSignedDocsModal(false)}>Close</button>
        </ModalActions>
      </Modal>

      <Toast 
        message={toast.message} 
        type={toast.type} 
        isVisible={toast.visible} 
        onClose={hideToast} 
      />
    </DashboardLayout>
  );
}
