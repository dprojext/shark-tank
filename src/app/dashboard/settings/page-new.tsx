// This file can be deleted - content moved to page.tsx

type SettingsTab = "branding" | "language" | "signup" | "legal" | "safety" | "financial" | "notifications";

export default function SettingsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<SettingsTab>("branding");
  const [saved, setSaved] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [confirmAction, setConfirmAction] = useState<string>("");

  // Branding settings
  const [branding, setBranding] = useState({
    siteName: "Shark Tank",
    tagline: "Elite Companionship Platform",
    primaryColor: "#c79d4b",
    logoUrl: "/logo.png",
    faviconUrl: "/favicon.ico",
    footerText: "© 2024 Shark Tank. All rights reserved."
  });

  // Language settings
  const [language, setLanguage] = useState({
    defaultLanguage: "en",
    availableLanguages: ["en", "fr", "es", "de", "zh"],
    dateFormat: "MM/DD/YYYY",
    timeFormat: "12h",
    currency: "USD",
    timezone: "UTC"
  });

  // Signup settings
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

  // Legal settings
  const [legal, setLegal] = useState({
    requireNDA: true,
    requireTerms: true,
    requirePrivacyPolicy: true,
    ndaVersion: "2.1",
    termsVersion: "3.0",
    privacyVersion: "2.5",
    ndaContent: "This Non-Disclosure Agreement...",
    termsContent: "Terms and Conditions...",
    privacyContent: "Privacy Policy..."
  });

  // Safety settings
  const [safety, setSafety] = useState({
    checkInInterval: 60,
    panicResponseTime: 5,
    requireVenueApproval: true,
    maxBookingDuration: 24,
    requireSafetyBriefing: true,
    autoEscalateAfter: 15
  });

  // Financial settings
  const [financial, setFinancial] = useState({
    commissionRate: 15,
    escrowHoldDays: 3,
    minBookingAmount: 500,
    maxBookingAmount: 50000,
    payoutSchedule: "weekly",
    acceptedPayments: ["card", "wire", "crypto"]
  });

  // Notification settings
  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    smsNotifications: true,
    pushNotifications: true,
    bookingAlerts: true,
    safetyAlerts: true,
    marketingEmails: false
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
    { id: "notifications", label: "Notifications", icon: "🔔" }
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
    display: "flex",
    alignItems: "center",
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
      <div style={{ 
        display: "flex", 
        gap: "0.5rem", 
        marginBottom: "1.5rem",
        overflowX: "auto",
        paddingBottom: "0.5rem"
      }}>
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
              <input
                type="text"
                value={branding.siteName}
                onChange={(e) => setBranding({ ...branding, siteName: e.target.value })}
                style={inputStyle}
              />
            </div>
            <div className="form-group">
              <label>Tagline</label>
              <input
                type="text"
                value={branding.tagline}
                onChange={(e) => setBranding({ ...branding, tagline: e.target.value })}
                style={inputStyle}
              />
            </div>
            <div className="form-group">
              <label>Primary Color</label>
              <div style={{ display: "flex", gap: "0.5rem" }}>
                <input
                  type="color"
                  value={branding.primaryColor}
                  onChange={(e) => setBranding({ ...branding, primaryColor: e.target.value })}
                  style={{ width: "50px", height: "42px", border: "none", borderRadius: "8px", cursor: "pointer" }}
                />
                <input
                  type="text"
                  value={branding.primaryColor}
                  onChange={(e) => setBranding({ ...branding, primaryColor: e.target.value })}
                  style={{ ...inputStyle, flex: 1 }}
                />
              </div>
            </div>
            <div className="form-group">
              <label>Logo URL</label>
              <input
                type="text"
                value={branding.logoUrl}
                onChange={(e) => setBranding({ ...branding, logoUrl: e.target.value })}
                style={inputStyle}
              />
            </div>
            <div className="form-group" style={{ gridColumn: "1 / -1" }}>
              <label>Footer Text</label>
              <input
                type="text"
                value={branding.footerText}
                onChange={(e) => setBranding({ ...branding, footerText: e.target.value })}
                style={inputStyle}
              />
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
              <select
                value={language.defaultLanguage}
                onChange={(e) => setLanguage({ ...language, defaultLanguage: e.target.value })}
                style={inputStyle}
              >
                <option value="en">English</option>
                <option value="fr">French</option>
                <option value="es">Spanish</option>
                <option value="de">German</option>
                <option value="zh">Chinese</option>
              </select>
            </div>
            <div className="form-group">
              <label>Date Format</label>
              <select
                value={language.dateFormat}
                onChange={(e) => setLanguage({ ...language, dateFormat: e.target.value })}
                style={inputStyle}
              >
                <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                <option value="YYYY-MM-DD">YYYY-MM-DD</option>
              </select>
            </div>
            <div className="form-group">
              <label>Time Format</label>
              <select
                value={language.timeFormat}
                onChange={(e) => setLanguage({ ...language, timeFormat: e.target.value })}
                style={inputStyle}
              >
                <option value="12h">12 Hour (AM/PM)</option>
                <option value="24h">24 Hour</option>
              </select>
            </div>
            <div className="form-group">
              <label>Default Currency</label>
              <select
                value={language.currency}
                onChange={(e) => setLanguage({ ...language, currency: e.target.value })}
                style={inputStyle}
              >
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="GBP">GBP (£)</option>
                <option value="SGD">SGD (S$)</option>
              </select>
            </div>
            <div className="form-group">
              <label>Default Timezone</label>
              <select
                value={language.timezone}
                onChange={(e) => setLanguage({ ...language, timezone: e.target.value })}
                style={inputStyle}
              >
                <option value="UTC">UTC</option>
                <option value="America/New_York">Eastern Time</option>
                <option value="America/Los_Angeles">Pacific Time</option>
                <option value="Europe/London">London</option>
                <option value="Asia/Singapore">Singapore</option>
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
            <input
              type="checkbox"
              id="memberSignup"
              checked={signup.memberSignupEnabled}
              onChange={(e) => setSignup({ ...signup, memberSignupEnabled: e.target.checked })}
              style={{ width: "20px", height: "20px", accentColor: "var(--gold)" }}
            />
            <div>
              <label htmlFor="memberSignup" style={{ marginBottom: 0, cursor: "pointer" }}>Enable Member Signups</label>
              <p style={{ color: "var(--muted)", fontSize: "0.8rem", margin: 0 }}>Allow new members to register</p>
            </div>
          </div>
          <div style={checkboxRowStyle}>
            <input
              type="checkbox"
              id="companionSignup"
              checked={signup.companionSignupEnabled}
              onChange={(e) => setSignup({ ...signup, companionSignupEnabled: e.target.checked })}
              style={{ width: "20px", height: "20px", accentColor: "var(--gold)" }}
            />
            <div>
              <label htmlFor="companionSignup" style={{ marginBottom: 0, cursor: "pointer" }}>Enable Companion Applications</label>
              <p style={{ color: "var(--muted)", fontSize: "0.8rem", margin: 0 }}>Allow new companion applications</p>
            </div>
          </div>
          <div style={checkboxRowStyle}>
            <input
              type="checkbox"
              id="requireInvite"
              checked={signup.requireInviteCode}
              onChange={(e) => setSignup({ ...signup, requireInviteCode: e.target.checked })}
              style={{ width: "20px", height: "20px", accentColor: "var(--gold)" }}
            />
            <div>
              <label htmlFor="requireInvite" style={{ marginBottom: 0, cursor: "pointer" }}>Require Invite Code</label>
              <p style={{ color: "var(--muted)", fontSize: "0.8rem", margin: 0 }}>Members need an invite code to register</p>
            </div>
          </div>
          <div style={checkboxRowStyle}>
            <input
              type="checkbox"
              id="emailVerify"
              checked={signup.requireEmailVerification}
              onChange={(e) => setSignup({ ...signup, requireEmailVerification: e.target.checked })}
              style={{ width: "20px", height: "20px", accentColor: "var(--gold)" }}
            />
            <div>
              <label htmlFor="emailVerify" style={{ marginBottom: 0, cursor: "pointer" }}>Require Email Verification</label>
              <p style={{ color: "var(--muted)", fontSize: "0.8rem", margin: 0 }}>Users must verify email before access</p>
            </div>
          </div>
          <div style={checkboxRowStyle}>
            <input
              type="checkbox"
              id="phoneVerify"
              checked={signup.requirePhoneVerification}
              onChange={(e) => setSignup({ ...signup, requirePhoneVerification: e.target.checked })}
              style={{ width: "20px", height: "20px", accentColor: "var(--gold)" }}
            />
            <div>
              <label htmlFor="phoneVerify" style={{ marginBottom: 0, cursor: "pointer" }}>Require Phone Verification</label>
              <p style={{ color: "var(--muted)", fontSize: "0.8rem", margin: 0 }}>Users must verify phone number</p>
            </div>
          </div>
          <div style={{ marginTop: "1.5rem" }}>
            <div className="form-group">
              <label>Minimum Age Requirement</label>
              <input
                type="number"
                value={signup.minAge}
                onChange={(e) => setSignup({ ...signup, minAge: Number(e.target.value) })}
                min={18}
                max={30}
                style={{ ...inputStyle, width: "120px" }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Legal Tab */}
      {activeTab === "legal" && (
        <div className="content-card">
          <h2>Legal Documents & NDA Management</h2>
          <div style={checkboxRowStyle}>
            <input
              type="checkbox"
              id="requireNDA"
              checked={legal.requireNDA}
              onChange={(e) => setLegal({ ...legal, requireNDA: e.target.checked })}
              style={{ width: "20px", height: "20px", accentColor: "var(--gold)" }}
            />
            <div style={{ flex: 1 }}>
              <label htmlFor="requireNDA" style={{ marginBottom: 0, cursor: "pointer" }}>Require NDA Signature</label>
              <p style={{ color: "var(--muted)", fontSize: "0.8rem", margin: 0 }}>All users must sign NDA before access</p>
            </div>
            <span style={{ color: "var(--muted)", fontSize: "0.8rem" }}>v{legal.ndaVersion}</span>
            <button className="btn-ghost" style={{ padding: "0.5rem 1rem" }} onClick={() => alert("Edit NDA document")}>
              Edit
            </button>
          </div>
          <div style={checkboxRowStyle}>
            <input
              type="checkbox"
              id="requireTerms"
              checked={legal.requireTerms}
              onChange={(e) => setLegal({ ...legal, requireTerms: e.target.checked })}
              style={{ width: "20px", height: "20px", accentColor: "var(--gold)" }}
            />
            <div style={{ flex: 1 }}>
              <label htmlFor="requireTerms" style={{ marginBottom: 0, cursor: "pointer" }}>Require Terms Acceptance</label>
              <p style={{ color: "var(--muted)", fontSize: "0.8rem", margin: 0 }}>Users must accept Terms of Service</p>
            </div>
            <span style={{ color: "var(--muted)", fontSize: "0.8rem" }}>v{legal.termsVersion}</span>
            <button className="btn-ghost" style={{ padding: "0.5rem 1rem" }} onClick={() => alert("Edit Terms document")}>
              Edit
            </button>
          </div>
          <div style={checkboxRowStyle}>
            <input
              type="checkbox"
              id="requirePrivacy"
              checked={legal.requirePrivacyPolicy}
              onChange={(e) => setLegal({ ...legal, requirePrivacyPolicy: e.target.checked })}
              style={{ width: "20px", height: "20px", accentColor: "var(--gold)" }}
            />
            <div style={{ flex: 1 }}>
              <label htmlFor="requirePrivacy" style={{ marginBottom: 0, cursor: "pointer" }}>Require Privacy Policy Acceptance</label>
              <p style={{ color: "var(--muted)", fontSize: "0.8rem", margin: 0 }}>Users must accept Privacy Policy</p>
            </div>
            <span style={{ color: "var(--muted)", fontSize: "0.8rem" }}>v{legal.privacyVersion}</span>
            <button className="btn-ghost" style={{ padding: "0.5rem 1rem" }} onClick={() => alert("Edit Privacy Policy")}>
              Edit
            </button>
          </div>
          <div style={{ marginTop: "1.5rem", display: "flex", gap: "0.5rem" }}>
            <button className="btn-solid" onClick={() => alert("Upload new document")}>
              Upload New Document
            </button>
            <button className="btn-ghost" onClick={() => alert("View all signed documents")}>
              View Signed Documents
            </button>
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
              <input
                type="number"
                value={safety.checkInInterval}
                onChange={(e) => setSafety({ ...safety, checkInInterval: Number(e.target.value) })}
                min={15}
                max={120}
                style={inputStyle}
              />
              <p style={{ color: "var(--muted)", fontSize: "0.8rem", marginTop: "0.5rem" }}>
                How often companions check in during engagements
              </p>
            </div>
            <div className="form-group">
              <label>Panic Response Time (Minutes)</label>
              <input
                type="number"
                value={safety.panicResponseTime}
                onChange={(e) => setSafety({ ...safety, panicResponseTime: Number(e.target.value) })}
                min={1}
                max={15}
                style={inputStyle}
              />
              <p style={{ color: "var(--muted)", fontSize: "0.8rem", marginTop: "0.5rem" }}>
                Target response time for safety officers
              </p>
            </div>
            <div className="form-group">
              <label>Auto-Escalate After (Minutes)</label>
              <input
                type="number"
                value={safety.autoEscalateAfter}
                onChange={(e) => setSafety({ ...safety, autoEscalateAfter: Number(e.target.value) })}
                min={5}
                max={60}
                style={inputStyle}
              />
              <p style={{ color: "var(--muted)", fontSize: "0.8rem", marginTop: "0.5rem" }}>
                Auto-escalate missed check-ins after this time
              </p>
            </div>
            <div className="form-group">
              <label>Max Booking Duration (Hours)</label>
              <input
                type="number"
                value={safety.maxBookingDuration}
                onChange={(e) => setSafety({ ...safety, maxBookingDuration: Number(e.target.value) })}
                min={1}
                max={72}
                style={inputStyle}
              />
            </div>
          </div>
          <div style={{ ...checkboxRowStyle, marginTop: "1rem" }}>
            <input
              type="checkbox"
              id="venueApproval"
              checked={safety.requireVenueApproval}
              onChange={(e) => setSafety({ ...safety, requireVenueApproval: e.target.checked })}
              style={{ width: "20px", height: "20px", accentColor: "var(--gold)" }}
            />
            <div>
              <label htmlFor="venueApproval" style={{ marginBottom: 0, cursor: "pointer" }}>Require Venue Pre-Approval</label>
              <p style={{ color: "var(--muted)", fontSize: "0.8rem", margin: 0 }}>All venues must be approved before bookings</p>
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
              <label>Platform Commission (%)</label>
              <input
                type="number"
                value={financial.commissionRate}
                onChange={(e) => setFinancial({ ...financial, commissionRate: Number(e.target.value) })}
                min={0}
                max={50}
                style={inputStyle}
              />
            </div>
            <div className="form-group">
              <label>Escrow Hold Period (Days)</label>
              <input
                type="number"
                value={financial.escrowHoldDays}
                onChange={(e) => setFinancial({ ...financial, escrowHoldDays: Number(e.target.value) })}
                min={1}
                max={14}
                style={inputStyle}
              />
            </div>
            <div className="form-group">
              <label>Minimum Booking Amount ($)</label>
              <input
                type="number"
                value={financial.minBookingAmount}
                onChange={(e) => setFinancial({ ...financial, minBookingAmount: Number(e.target.value) })}
                min={0}
                style={inputStyle}
              />
            </div>
            <div className="form-group">
              <label>Maximum Booking Amount ($)</label>
              <input
                type="number"
                value={financial.maxBookingAmount}
                onChange={(e) => setFinancial({ ...financial, maxBookingAmount: Number(e.target.value) })}
                min={1000}
                style={inputStyle}
              />
            </div>
            <div className="form-group">
              <label>Payout Schedule</label>
              <select
                value={financial.payoutSchedule}
                onChange={(e) => setFinancial({ ...financial, payoutSchedule: e.target.value })}
                style={inputStyle}
              >
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="biweekly">Bi-Weekly</option>
                <option value="monthly">Monthly</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Notifications Tab */}
      {activeTab === "notifications" && (
        <div className="content-card">
          <h2>Notification Settings</h2>
          <div style={checkboxRowStyle}>
            <input
              type="checkbox"
              id="emailNotif"
              checked={notifications.emailNotifications}
              onChange={(e) => setNotifications({ ...notifications, emailNotifications: e.target.checked })}
              style={{ width: "20px", height: "20px", accentColor: "var(--gold)" }}
            />
            <div>
              <label htmlFor="emailNotif" style={{ marginBottom: 0, cursor: "pointer" }}>Email Notifications</label>
              <p style={{ color: "var(--muted)", fontSize: "0.8rem", margin: 0 }}>Send notifications via email</p>
            </div>
          </div>
          <div style={checkboxRowStyle}>
            <input
              type="checkbox"
              id="smsNotif"
              checked={notifications.smsNotifications}
              onChange={(e) => setNotifications({ ...notifications, smsNotifications: e.target.checked })}
              style={{ width: "20px", height: "20px", accentColor: "var(--gold)" }}
            />
            <div>
              <label htmlFor="smsNotif" style={{ marginBottom: 0, cursor: "pointer" }}>SMS Notifications</label>
              <p style={{ color: "var(--muted)", fontSize: "0.8rem", margin: 0 }}>Send notifications via SMS</p>
            </div>
          </div>
          <div style={checkboxRowStyle}>
            <input
              type="checkbox"
              id="pushNotif"
              checked={notifications.pushNotifications}
              onChange={(e) => setNotifications({ ...notifications, pushNotifications: e.target.checked })}
              style={{ width: "20px", height: "20px", accentColor: "var(--gold)" }}
            />
            <div>
              <label htmlFor="pushNotif" style={{ marginBottom: 0, cursor: "pointer" }}>Push Notifications</label>
              <p style={{ color: "var(--muted)", fontSize: "0.8rem", margin: 0 }}>Send browser push notifications</p>
            </div>
          </div>
          <div style={checkboxRowStyle}>
            <input
              type="checkbox"
              id="safetyAlerts"
              checked={notifications.safetyAlerts}
              onChange={(e) => setNotifications({ ...notifications, safetyAlerts: e.target.checked })}
              style={{ width: "20px", height: "20px", accentColor: "var(--gold)" }}
            />
            <div>
              <label htmlFor="safetyAlerts" style={{ marginBottom: 0, cursor: "pointer" }}>Safety Alerts</label>
              <p style={{ color: "var(--muted)", fontSize: "0.8rem", margin: 0 }}>Critical safety notifications (recommended)</p>
            </div>
          </div>
        </div>
      )}

      {/* Danger Zone */}
      <div className="content-card" style={{ marginTop: "1.5rem", borderColor: "rgba(231,76,60,0.3)" }}>
        <h2 style={{ color: "#e74c3c" }}>⚠️ Danger Zone</h2>
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <button 
            className="btn-ghost" 
            style={{ borderColor: "rgba(231,76,60,0.5)", color: "#e74c3c" }}
            onClick={() => handleDangerAction("export")}
          >
            Export All Data
          </button>
          <button 
            className="btn-ghost" 
            style={{ borderColor: "rgba(231,76,60,0.5)", color: "#e74c3c" }}
            onClick={() => handleDangerAction("clearLogs")}
          >
            Clear Audit Logs
          </button>
          <button 
            className="btn-danger"
            onClick={() => handleDangerAction("reset")}
          >
            Reset Platform
          </button>
        </div>
      </div>

      {/* Confirmation Modal */}
      <Modal
        isOpen={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
        title="Confirm Action"
        danger
      >
        <p style={{ color: "var(--muted)", marginBottom: "1rem" }}>
          {confirmAction === "export" && "This will export all platform data. Continue?"}
          {confirmAction === "clearLogs" && "This will permanently delete all audit logs. This action cannot be undone."}
          {confirmAction === "reset" && "This will reset the entire platform to default settings. All data will be lost. This action cannot be undone."}
        </p>
        <ModalActions>
          <button 
            className="btn-danger" 
            onClick={() => {
              alert(`${confirmAction} action executed`);
              setShowConfirmModal(false);
            }}
          >
            Confirm
          </button>
          <button className="btn-ghost" onClick={() => setShowConfirmModal(false)}>
            Cancel
          </button>
        </ModalActions>
      </Modal>
    </DashboardLayout>
  );
}
