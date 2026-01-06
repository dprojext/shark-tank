"use client";

import { useState } from "react";
import Link from "next/link";

export default function RequestInvitePage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    interest: "member"
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="auth-page">
        <div className="auth-card" style={{ textAlign: "center" }}>
          <div className="logo">Shark Tank</div>
          <h1>Request Received</h1>
          <p style={{ color: "var(--smoke)", margin: "1.5rem 0" }}>
            Thank you for your interest. Our concierge team will review your application 
            and contact you within 48 hours.
          </p>
          <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
            All applications are subject to verification and approval.
          </p>
          <div className="auth-footer" style={{ marginTop: "2rem" }}>
            <Link href="/">← Back to home</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="logo">Shark Tank</div>
        <h1>Request an Invitation</h1>
        <p className="subtitle">Join our exclusive community</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Your full name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="your@email.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone (Optional)</label>
            <input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="+1 (555) 000-0000"
            />
          </div>

          <div className="form-group">
            <label htmlFor="interest">I am interested as a</label>
            <select
              id="interest"
              value={formData.interest}
              onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
              style={{
                width: "100%",
                padding: "0.875rem 1rem",
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "var(--radius)",
                color: "white",
                font: "inherit"
              }}
            >
              <option value="member">Member (seeking companionship)</option>
              <option value="companion">Companion (offering services)</option>
            </select>
          </div>

          <button type="submit" className="btn-solid">
            Submit Request
          </button>
        </form>

        <div className="auth-footer">
          <p style={{ fontSize: "0.8rem", marginBottom: "1rem" }}>
            By submitting, you confirm you are 18+ and agree to our terms of service.
          </p>
          <Link href="/">← Back to home</Link>
        </div>
      </div>
    </div>
  );
}
