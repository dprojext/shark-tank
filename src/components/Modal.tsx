"use client";

import { useEffect } from "react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  width?: string;
  danger?: boolean;
}

export default function Modal({ isOpen, onClose, title, children, width = "500px", danger = false }: ModalProps) {
  // Close on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div 
      className="modal-overlay"
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0, 0, 0, 0.85)",
        backdropFilter: "blur(4px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
        padding: "1rem"
      }}
    >
      <div 
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: width,
          maxWidth: "95vw",
          maxHeight: "90vh",
          overflowY: "auto",
          background: "var(--obsidian, #0a0c10)",
          border: `1px solid ${danger ? "rgba(231,76,60,0.4)" : "rgba(255,255,255,0.1)"}`,
          borderRadius: "12px",
          padding: "2rem",
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)"
        }}
      >
        <div style={{ 
          display: "flex", 
          justifyContent: "space-between", 
          alignItems: "center",
          marginBottom: "1.5rem",
          paddingBottom: "1rem",
          borderBottom: "1px solid rgba(255,255,255,0.08)"
        }}>
          <h2 style={{ 
            margin: 0, 
            fontSize: "1.25rem", 
            color: danger ? "#e74c3c" : "white",
            border: "none",
            padding: 0
          }}>
            {title}
          </h2>
          <button
            onClick={onClose}
            style={{
              background: "transparent",
              border: "none",
              color: "var(--muted)",
              fontSize: "1.5rem",
              cursor: "pointer",
              padding: "0.25rem",
              lineHeight: 1,
              transition: "color 0.2s"
            }}
            onMouseOver={(e) => e.currentTarget.style.color = "white"}
            onMouseOut={(e) => e.currentTarget.style.color = "var(--muted)"}
          >
            ×
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

// Reusable form field component
export function FormField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="form-group" style={{ marginBottom: "1rem" }}>
      <label style={{
        display: "block",
        fontSize: "0.75rem",
        letterSpacing: "0.1em",
        textTransform: "uppercase",
        color: "var(--muted)",
        marginBottom: "0.5rem"
      }}>
        {label}
      </label>
      {children}
    </div>
  );
}

// Reusable detail row component
export function DetailRow({ label, value, accent }: { label: string; value: React.ReactNode; accent?: boolean }) {
  return (
    <div style={{ marginBottom: "1rem" }}>
      <div style={{ color: "var(--muted)", fontSize: "0.75rem", marginBottom: "0.25rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>
        {label}
      </div>
      <div style={{ color: accent ? "var(--gold)" : "white" }}>{value}</div>
    </div>
  );
}

// Modal action buttons container
export function ModalActions({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ 
      display: "flex", 
      gap: "0.5rem", 
      marginTop: "1.5rem",
      paddingTop: "1rem",
      borderTop: "1px solid rgba(255,255,255,0.08)"
    }}>
      {children}
    </div>
  );
}
