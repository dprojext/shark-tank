"use client";

import { useEffect, useState } from "react";

interface ToastProps {
  message: string;
  type?: "success" | "error" | "info" | "warning";
  isVisible: boolean;
  onClose: () => void;
  duration?: number;
}

export default function Toast({ message, type = "success", isVisible, onClose, duration = 3000 }: ToastProps) {
  useEffect(() => {
    if (isVisible && duration > 0) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [isVisible, duration, onClose]);

  if (!isVisible) return null;

  const getTypeStyles = () => {
    switch (type) {
      case "success":
        return { background: "linear-gradient(135deg, #1a1a1a 0%, #0d1f0d 100%)", borderColor: "#2ecc71", icon: "✓" };
      case "error":
        return { background: "linear-gradient(135deg, #1a1a1a 0%, #1f0d0d 100%)", borderColor: "#e74c3c", icon: "✕" };
      case "warning":
        return { background: "linear-gradient(135deg, #1a1a1a 0%, #1f1a0d 100%)", borderColor: "#f39c12", icon: "⚠" };
      case "info":
      default:
        return { background: "linear-gradient(135deg, #1a1a1a 0%, #0d1a1f 100%)", borderColor: "var(--gold)", icon: "ℹ" };
    }
  };

  const styles = getTypeStyles();

  return (
    <div
      style={{
        position: "fixed",
        top: "2rem",
        right: "2rem",
        zIndex: 9999,
        animation: "slideIn 0.3s ease-out"
      }}
    >
      <div
        style={{
          background: styles.background,
          border: `1px solid ${styles.borderColor}`,
          borderRadius: "12px",
          padding: "1rem 1.5rem",
          display: "flex",
          alignItems: "center",
          gap: "1rem",
          boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
          minWidth: "280px",
          maxWidth: "400px"
        }}
      >
        <div
          style={{
            width: "32px",
            height: "32px",
            borderRadius: "50%",
            background: styles.borderColor,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
            fontWeight: "bold",
            fontSize: "1rem",
            flexShrink: 0
          }}
        >
          {styles.icon}
        </div>
        <div style={{ flex: 1, color: "#fff", fontSize: "0.95rem" }}>
          {message}
        </div>
        <button
          onClick={onClose}
          style={{
            background: "none",
            border: "none",
            color: "var(--muted)",
            cursor: "pointer",
            padding: "0.25rem",
            fontSize: "1.2rem",
            lineHeight: 1
          }}
        >
          ×
        </button>
      </div>
      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(100px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  );
}

// Hook for easy toast management
export function useToast() {
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" | "info" | "warning"; visible: boolean }>({
    message: "",
    type: "success",
    visible: false
  });

  const showToast = (message: string, type: "success" | "error" | "info" | "warning" = "success") => {
    setToast({ message, type, visible: true });
  };

  const hideToast = () => {
    setToast(prev => ({ ...prev, visible: false }));
  };

  return { toast, showToast, hideToast };
}
