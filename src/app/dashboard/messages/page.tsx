"use client";

import { useSession } from "next-auth/react";
import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import Toast, { useToast } from "@/components/Toast";

export default function MessagesPage() {
  const { data: session } = useSession();
  const { toast, showToast, hideToast } = useToast();
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const [newMessage, setNewMessage] = useState("");

  if (!session) {
    return <div className="auth-page"><p>Loading...</p></div>;
  }

  const conversations = [
    { 
      id: "1", 
      with: "Concierge Team", 
      lastMessage: "Your booking has been confirmed for Jan 5th.", 
      time: "2h ago", 
      unread: true,
      messages: [
        { from: "Concierge Team", text: "Welcome to Shark Tank! How can we assist you today?", time: "3h ago" },
        { from: "You", text: "I'd like to confirm my booking for Jan 5th.", time: "2h ago" },
        { from: "Concierge Team", text: "Your booking has been confirmed for Jan 5th.", time: "2h ago" }
      ]
    },
    { 
      id: "2", 
      with: "Ayla Moreau", 
      lastMessage: "Looking forward to the gallery evening!", 
      time: "1d ago", 
      unread: false,
      messages: [
        { from: "Ayla Moreau", text: "Hello! I received your booking request.", time: "2d ago" },
        { from: "You", text: "Great! I'm excited about the gallery tour.", time: "1d ago" },
        { from: "Ayla Moreau", text: "Looking forward to the gallery evening!", time: "1d ago" }
      ]
    },
    { 
      id: "3", 
      with: "Safety Command", 
      lastMessage: "Check-in reminder for your upcoming engagement.", 
      time: "2d ago", 
      unread: false,
      messages: [
        { from: "Safety Command", text: "This is an automated safety reminder.", time: "2d ago" },
        { from: "Safety Command", text: "Check-in reminder for your upcoming engagement.", time: "2d ago" }
      ]
    },
  ];

  const selectedConv = conversations.find(c => c.id === selectedConversation);

  return (
    <DashboardLayout user={session.user}>
      <div className="page-header">
        <h1>Messages</h1>
        <button className="btn-solid" onClick={() => showToast("New conversation feature coming soon!", "info")}>
          New Message
        </button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: selectedConversation ? "350px 1fr" : "1fr", gap: "1.5rem" }}>
        {/* Conversations List */}
        <div className="content-card">
          <h2>Encrypted Conversations</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            {conversations.map((conv) => (
              <div
                key={conv.id}
                onClick={() => setSelectedConversation(conv.id)}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "1rem",
                  background: selectedConversation === conv.id 
                    ? "rgba(199,157,75,0.15)" 
                    : conv.unread 
                    ? "rgba(199,157,75,0.08)" 
                    : "transparent",
                  borderRadius: "var(--radius)",
                  cursor: "pointer",
                  transition: "background 0.2s",
                  border: selectedConversation === conv.id ? "1px solid var(--gold)" : "1px solid transparent"
                }}
              >
                <div>
                  <div style={{ fontWeight: conv.unread ? 600 : 400, marginBottom: "0.25rem" }}>
                    {conv.with}
                    {conv.unread && <span style={{ marginLeft: "0.5rem", color: "var(--gold)", fontSize: "0.75rem" }}>NEW</span>}
                  </div>
                  <div style={{ color: "var(--smoke)", fontSize: "0.9rem", maxWidth: "200px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {conv.lastMessage}
                  </div>
                </div>
                <div style={{ color: "var(--muted)", fontSize: "0.8rem" }}>{conv.time}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat View */}
        {selectedConv && (
          <div className="content-card" style={{ display: "flex", flexDirection: "column", height: "500px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem", paddingBottom: "1rem", borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
              <h2 style={{ margin: 0, border: "none", padding: 0 }}>{selectedConv.with}</h2>
              <button className="btn-ghost" style={{ padding: "0.5rem" }} onClick={() => setSelectedConversation(null)}>
                ✕
              </button>
            </div>
            
            <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: "1rem", marginBottom: "1rem" }}>
              {selectedConv.messages.map((msg, i) => (
                <div 
                  key={i} 
                  style={{ 
                    alignSelf: msg.from === "You" ? "flex-end" : "flex-start",
                    maxWidth: "70%"
                  }}
                >
                  <div style={{ 
                    padding: "0.75rem 1rem", 
                    background: msg.from === "You" ? "var(--gold)" : "rgba(255,255,255,0.05)",
                    color: msg.from === "You" ? "var(--night)" : "white",
                    borderRadius: "var(--radius)"
                  }}>
                    {msg.text}
                  </div>
                  <div style={{ fontSize: "0.75rem", color: "var(--muted)", marginTop: "0.25rem", textAlign: msg.from === "You" ? "right" : "left" }}>
                    {msg.time}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", gap: "0.5rem" }}>
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Type a message..."
                style={{ 
                  flex: 1, 
                  padding: "0.75rem 1rem",
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "var(--radius)",
                  color: "white",
                  font: "inherit"
                }}
                onKeyPress={(e) => {
                  if (e.key === "Enter" && newMessage.trim()) {
                    showToast("Message sent: " + newMessage, "success");
                    setNewMessage("");
                  }
                }}
              />
              <button 
                className="btn-solid" 
                onClick={() => {
                  if (newMessage.trim()) {
                    showToast("Message sent: " + newMessage, "success");
                    setNewMessage("");
                  }
                }}
              >
                Send
              </button>
            </div>
          </div>
        )}
      </div>

      <div style={{ textAlign: "center", padding: "2rem", color: "var(--muted)" }}>
        <p>🔒 All messages are end-to-end encrypted</p>
      </div>

      <Toast 
        message={toast.message} 
        type={toast.type} 
        isVisible={toast.visible} 
        onClose={hideToast} 
      />
    </DashboardLayout>
  );
}
