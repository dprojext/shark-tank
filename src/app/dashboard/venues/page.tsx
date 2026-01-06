"use client";

import { useSession } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import DashboardLayout from "@/components/DashboardLayout";
import Modal, { ModalActions } from "@/components/Modal";
import Toast, { useToast } from "@/components/Toast";

export default function VenuesPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const { toast, showToast, hideToast } = useToast();
  const [selectedVenue, setSelectedVenue] = useState<string | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  const [venues, setVenues] = useState([
    { id: "1", name: "The Obsidian Room", city: "London", country: "UK", type: "Private Dining", approved: true, address: "12 Mayfair Lane", description: "Exclusive private dining experience" },
    { id: "2", name: "Galerie Noir", city: "Paris", country: "France", type: "Art Gallery", approved: true, address: "8 Rue de Rivoli", description: "Contemporary art gallery with private viewing rooms" },
    { id: "3", name: "Sentosa House", city: "Singapore", country: "Singapore", type: "Resort", approved: true, address: "Sentosa Island", description: "Luxury beachfront resort" },
    { id: "4", name: "Azure Terrace", city: "Monaco", country: "Monaco", type: "Rooftop Lounge", approved: false, address: "Monte Carlo", description: "Panoramic rooftop with Mediterranean views" },
  ]);

  const [newVenue, setNewVenue] = useState({ name: "", city: "", country: "", type: "", address: "", description: "" });

  if (!session) {
    return <div className="auth-page"><p>Loading...</p></div>;
  }

  if (!["SUPER_ADMIN", "ADMIN"].includes(session.user.role)) {
    router.push("/dashboard");
    return null;
  }

  const handleApprove = (id: string) => {
    setVenues(prev => prev.map(v => v.id === id ? { ...v, approved: true } : v));
    setSelectedVenue(null);
    showToast("Venue approved!", "success");
  };

  const handleAddVenue = () => {
    if (!newVenue.name || !newVenue.city) return;
    setVenues(prev => [...prev, { ...newVenue, id: String(prev.length + 1), approved: false }]);
    setNewVenue({ name: "", city: "", country: "", type: "", address: "", description: "" });
    setShowAddModal(false);
    showToast("Venue added for review!", "success");
  };

  return (
    <DashboardLayout user={session.user}>
      <div className="page-header">
        <h1>Venues</h1>
        <button className="btn-solid" onClick={() => setShowAddModal(true)}>Add Venue</button>
      </div>

      <div className="stats-grid" style={{ marginBottom: "1.5rem" }}>
        <div className="stat-card">
          <div className="label">Total Venues</div>
          <div className="value">{venues.length}</div>
        </div>
        <div className="stat-card">
          <div className="label">Approved</div>
          <div className="value">{venues.filter(v => v.approved).length}</div>
        </div>
        <div className="stat-card">
          <div className="label">Pending Review</div>
          <div className="value">{venues.filter(v => !v.approved).length}</div>
        </div>
        <div className="stat-card">
          <div className="label">Cities Covered</div>
          <div className="value">{new Set(venues.map(v => v.city)).size}</div>
        </div>
      </div>

      <div className="content-card">
        <h2>Platform Venues</h2>
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>City</th>
              <th>Country</th>
              <th>Type</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {venues.map((venue) => (
              <tr key={venue.id} style={{ cursor: "pointer" }} onClick={() => setSelectedVenue(venue.id)}>
                <td><strong>{venue.name}</strong></td>
                <td>{venue.city}</td>
                <td>{venue.country}</td>
                <td>{venue.type}</td>
                <td>
                  <span className={`status-badge ${venue.approved ? "approved" : "pending"}`}>
                    {venue.approved ? "Approved" : "Pending"}
                  </span>
                </td>
                <td>
                  <button 
                    className="btn-ghost" 
                    style={{ padding: "0.5rem 1rem" }}
                    onClick={(e) => { e.stopPropagation(); setSelectedVenue(venue.id); }}
                  >
                    {venue.approved ? "View" : "Review"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Venue Detail Modal */}
      <Modal 
        isOpen={!!selectedVenue} 
        onClose={() => setSelectedVenue(null)} 
        title={venues.find(v => v.id === selectedVenue)?.name || "Venue Details"}
      >
        {(() => {
          const venue = venues.find(v => v.id === selectedVenue);
          if (!venue) return null;
          return (
            <>
              <div className="detail-grid">
                <div className="detail-row">
                  <span className="detail-label">City</span>
                  <span className="detail-value">{venue.city}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Country</span>
                  <span className="detail-value">{venue.country}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Type</span>
                  <span className="detail-value">{venue.type}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Status</span>
                  <span className={`status-badge ${venue.approved ? "approved" : "pending"}`}>
                    {venue.approved ? "Approved" : "Pending"}
                  </span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Address</span>
                  <span className="detail-value">{venue.address}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Description</span>
                  <span className="detail-value">{venue.description}</span>
                </div>
              </div>
              <ModalActions>
                {!venue.approved && (
                  <button 
                    className="btn-solid" 
                    style={{ background: "#2ecc71" }}
                    onClick={() => handleApprove(venue.id)}
                  >
                    Approve
                  </button>
                )}
                <button className="btn-ghost" onClick={() => setSelectedVenue(null)}>Close</button>
              </ModalActions>
            </>
          );
        })()}
      </Modal>

      {/* Add Venue Modal */}
      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="Add New Venue">
        <div className="form-group">
          <label>Venue Name</label>
          <input
            type="text"
            value={newVenue.name}
            onChange={(e) => setNewVenue({ ...newVenue, name: e.target.value })}
            placeholder="Enter venue name"
            style={{
              width: "100%",
              padding: "0.875rem 1rem",
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "8px",
              color: "white"
            }}
          />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
          <div className="form-group">
            <label>City</label>
            <input
              type="text"
              value={newVenue.city}
              onChange={(e) => setNewVenue({ ...newVenue, city: e.target.value })}
              placeholder="City"
              style={{
                width: "100%",
                padding: "0.875rem 1rem",
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "8px",
                color: "white"
              }}
            />
          </div>
          <div className="form-group">
            <label>Country</label>
            <input
              type="text"
              value={newVenue.country}
              onChange={(e) => setNewVenue({ ...newVenue, country: e.target.value })}
              placeholder="Country"
              style={{
                width: "100%",
                padding: "0.875rem 1rem",
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "8px",
                color: "white"
              }}
            />
          </div>
        </div>
        <div className="form-group">
          <label>Type</label>
          <select
            value={newVenue.type}
            onChange={(e) => setNewVenue({ ...newVenue, type: e.target.value })}
            style={{
              width: "100%",
              padding: "0.875rem 1rem",
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "8px",
              color: "white"
            }}
          >
            <option value="">Select type</option>
            <option value="Private Dining">Private Dining</option>
            <option value="Art Gallery">Art Gallery</option>
            <option value="Resort">Resort</option>
            <option value="Rooftop Lounge">Rooftop Lounge</option>
            <option value="Members Club">Members Club</option>
            <option value="Hotel">Hotel</option>
          </select>
        </div>
        <div className="form-group">
          <label>Address</label>
          <input
            type="text"
            value={newVenue.address}
            onChange={(e) => setNewVenue({ ...newVenue, address: e.target.value })}
            placeholder="Full address"
            style={{
              width: "100%",
              padding: "0.875rem 1rem",
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "8px",
              color: "white"
            }}
          />
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea
            value={newVenue.description}
            onChange={(e) => setNewVenue({ ...newVenue, description: e.target.value })}
            placeholder="Brief description of the venue"
            rows={3}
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
        <ModalActions>
          <button className="btn-solid" onClick={handleAddVenue}>Add Venue</button>
          <button className="btn-ghost" onClick={() => setShowAddModal(false)}>Cancel</button>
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
