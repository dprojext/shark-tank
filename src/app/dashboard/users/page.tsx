"use client";

import { useSession } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import DashboardLayout from "@/components/DashboardLayout";
import Modal, { ModalActions } from "@/components/Modal";
import Toast, { useToast } from "@/components/Toast";

export default function UsersPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const { toast, showToast, hideToast } = useToast();
  const [selectedUser, setSelectedUser] = useState<string | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [filter, setFilter] = useState("ALL");

  if (!session) {
    return <div className="auth-page"><p>Loading...</p></div>;
  }

  if (!["SUPER_ADMIN", "ADMIN"].includes(session.user.role)) {
    router.push("/dashboard");
    return null;
  }

  const users = [
    { id: "1", name: "Ayla Moreau", email: "ayla@sharktank.io", role: "COMPANION", status: "VERIFIED", joined: "Jan 2024" },
    { id: "2", name: "Mateo Vance", email: "mateo@sharktank.io", role: "COMPANION", status: "VERIFIED", joined: "Feb 2024" },
    { id: "3", name: "Sora Tanaka", email: "sora@sharktank.io", role: "COMPANION", status: "VERIFIED", joined: "Mar 2024" },
    { id: "4", name: "Distinguished Guest", email: "guest@sharktank.io", role: "MEMBER", status: "VERIFIED", joined: "Apr 2024" },
    { id: "5", name: "New Applicant", email: "applicant@email.com", role: "MEMBER", status: "PENDING", joined: "Jan 2026" },
    { id: "6", name: "Elena Vasquez", email: "elena@email.com", role: "COMPANION", status: "PENDING", joined: "Jan 2026" },
  ];

  const filteredUsers = filter === "ALL" ? users : users.filter(u => u.role === filter || u.status === filter);

  return (
    <DashboardLayout user={session.user}>
      <div className="page-header">
        <h1>Users</h1>
        <button className="btn-solid" onClick={() => setShowAddModal(true)}>Add User</button>
      </div>

      <div className="stats-grid" style={{ marginBottom: "1.5rem" }}>
        <div className="stat-card" style={{ cursor: "pointer" }} onClick={() => setFilter("ALL")}>
          <div className="label">Total Users</div>
          <div className="value">{users.length}</div>
        </div>
        <div className="stat-card" style={{ cursor: "pointer" }} onClick={() => setFilter("COMPANION")}>
          <div className="label">Companions</div>
          <div className="value">{users.filter(u => u.role === "COMPANION").length}</div>
        </div>
        <div className="stat-card" style={{ cursor: "pointer" }} onClick={() => setFilter("MEMBER")}>
          <div className="label">Members</div>
          <div className="value">{users.filter(u => u.role === "MEMBER").length}</div>
        </div>
        <div className="stat-card" style={{ cursor: "pointer" }} onClick={() => setFilter("PENDING")}>
          <div className="label">Pending</div>
          <div className="value">{users.filter(u => u.status === "PENDING").length}</div>
        </div>
      </div>

      <div className="content-card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
          <h2 style={{ margin: 0, border: "none", padding: 0 }}>
            {filter === "ALL" ? "All Users" : `${filter} Users`}
          </h2>
          {filter !== "ALL" && (
            <button className="btn-ghost" onClick={() => setFilter("ALL")} style={{ padding: "0.5rem 1rem" }}>
              Clear Filter
            </button>
          )}
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Joined</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user) => (
              <tr key={user.id} style={{ cursor: "pointer" }} onClick={() => setSelectedUser(user.id)}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>
                  <span style={{ 
                    padding: "0.25rem 0.5rem", 
                    background: user.role === "COMPANION" ? "var(--gold-soft)" : "rgba(255,255,255,0.05)",
                    color: user.role === "COMPANION" ? "var(--gold)" : "white",
                    borderRadius: "4px",
                    fontSize: "0.8rem"
                  }}>
                    {user.role}
                  </span>
                </td>
                <td>
                  <span className={`status-badge ${user.status.toLowerCase()}`}>
                    {user.status}
                  </span>
                </td>
                <td style={{ color: "var(--muted)" }}>{user.joined}</td>
                <td>
                  <button 
                    className="btn-ghost" 
                    style={{ padding: "0.5rem 1rem" }}
                    onClick={(e) => { e.stopPropagation(); setSelectedUser(user.id); }}
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* User Detail Modal */}
      {selectedUser && (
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
          onClick={() => setSelectedUser(null)}
        >
          <div 
            className="content-card" 
            style={{ width: "500px", maxWidth: "90vw" }}
            onClick={(e) => e.stopPropagation()}
          >
            {(() => {
              const user = users.find(u => u.id === selectedUser);
              if (!user) return null;
              return (
                <>
                  <h2 style={{ marginBottom: "1.5rem" }}>{user.name}</h2>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1.5rem" }}>
                    <div>
                      <div style={{ color: "var(--muted)", fontSize: "0.8rem", marginBottom: "0.25rem" }}>EMAIL</div>
                      <div>{user.email}</div>
                    </div>
                    <div>
                      <div style={{ color: "var(--muted)", fontSize: "0.8rem", marginBottom: "0.25rem" }}>ROLE</div>
                      <div>{user.role}</div>
                    </div>
                    <div>
                      <div style={{ color: "var(--muted)", fontSize: "0.8rem", marginBottom: "0.25rem" }}>STATUS</div>
                      <span className={`status-badge ${user.status.toLowerCase()}`}>{user.status}</span>
                    </div>
                    <div>
                      <div style={{ color: "var(--muted)", fontSize: "0.8rem", marginBottom: "0.25rem" }}>JOINED</div>
                      <div>{user.joined}</div>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                    {user.status === "PENDING" && (
                      <>
                        <button className="btn-solid" onClick={() => showToast("User verified!", "success")}>Verify</button>
                        <button className="btn-danger" onClick={() => showToast("User rejected!", "error")}>Reject</button>
                      </>
                    )}
                    {user.status === "VERIFIED" && (
                      <button className="btn-ghost" onClick={() => router.push("/dashboard/messages")}>
                        Send Message
                      </button>
                    )}
                    {session.user.role === "SUPER_ADMIN" && (
                      <button className="btn-danger" onClick={() => showToast("User suspended!", "warning")}>
                        Suspend
                      </button>
                    )}
                    <button className="btn-ghost" onClick={() => setSelectedUser(null)}>Close</button>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}

      {/* Add User Modal */}
      {showAddModal && (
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
          onClick={() => setShowAddModal(false)}
        >
          <div 
            className="content-card" 
            style={{ width: "500px", maxWidth: "90vw" }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 style={{ marginBottom: "1.5rem" }}>Add New User</h2>
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" placeholder="Enter full name" />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" placeholder="Enter email address" />
            </div>
            <div className="form-group">
              <label>Role</label>
              <select>
                <option value="MEMBER">Member</option>
                <option value="COMPANION">Companion</option>
                <option value="ADMIN">Admin</option>
                <option value="SAFETY_OFFICER">Safety Officer</option>
              </select>
            </div>
            <div style={{ display: "flex", gap: "0.5rem", marginTop: "1.5rem" }}>
              <button 
                className="btn-solid" 
                style={{ flex: 1 }}
                onClick={() => {
                  showToast("User created! An invitation email has been sent.", "success");
                  setShowAddModal(false);
                }}
              >
                Create User
              </button>
              <button className="btn-ghost" onClick={() => setShowAddModal(false)}>Cancel</button>
            </div>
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
