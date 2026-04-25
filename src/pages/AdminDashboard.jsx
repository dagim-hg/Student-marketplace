import React, { useState, useEffect } from 'react';
import { ShieldAlert, Users, Package } from 'lucide-react';
import { getListings } from '../services/mockApi';
import { useAuth } from '../context/AuthContext';

const AdminDashboard = () => {
  const { addAdmin } = useAuth();
  const [listings, setListings] = useState([]);
  const [newAdminEmail, setNewAdminEmail] = useState('');
  
  const handleAddAdmin = (e) => {
    e.preventDefault();
    if (!newAdminEmail) return;
    addAdmin(newAdminEmail);
    setNewAdminEmail('');
    alert(`Successfully granted Admin privileges to ${newAdminEmail}`);
  };
  
  useEffect(() => {
    // In a real app this would call an admin-specific endpoint
    getListings().then(data => setListings(data));
  }, []);

  return (
    <div className="container">
      <div className="flex items-center gap-2 mb-6 text-primary">
        <ShieldAlert size={28} />
        <h2 style={{ color: 'var(--text-primary)', margin: 0 }}>Admin Moderation Dashboard</h2>
      </div>
      
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <div className="glass-panel" style={{ padding: '1.5rem', textAlign: 'center' }}>
          <Package size={32} className="text-primary mx-auto mb-2" />
          <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{listings.length}</div>
          <div className="text-secondary text-sm">Total Listings</div>
        </div>
        
        <div className="glass-panel" style={{ padding: '1.5rem', textAlign: 'center' }}>
          <Users size={32} className="text-success mx-auto mb-2" />
          <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>142</div>
          <div className="text-secondary text-sm">Verified Users</div>
        </div>
        
        <div className="glass-panel" style={{ padding: '1.5rem', textAlign: 'center', border: '1px solid rgba(255,100,100,0.3)' }}>
          <ShieldAlert size={32} className="text-danger mx-auto mb-2" />
          <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>0</div>
          <div className="text-secondary text-sm">Active Reports</div>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
        <h3 className="mb-4">Admin Management</h3>
        <p className="text-secondary mb-4" style={{ fontSize: '0.9rem' }}>Grant administrative privileges to another university email.</p>
        <form onSubmit={handleAddAdmin} className="flex gap-2" style={{ maxWidth: '400px' }}>
          <input 
            type="email" 
            placeholder="New Admin Email (e.g. staff@astu.edu)" 
            className="input-field"
            style={{ flex: 1, padding: '0.6rem 1rem' }}
            value={newAdminEmail}
            onChange={(e) => setNewAdminEmail(e.target.value)}
            required
          />
          <button type="submit" className="btn btn-primary" style={{ padding: '0.6rem 1.2rem' }}>Grant Access</button>
        </form>
      </div>

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <h3 className="mb-4">Recent Listings Overview</h3>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border)', color: 'var(--text-secondary)' }}>
                <th style={{ padding: '1rem 0' }}>Item Title</th>
                <th style={{ padding: '1rem 0' }}>Seller</th>
                <th style={{ padding: '1rem 0' }}>Status</th>
                <th style={{ padding: '1rem 0' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {listings.map(l => (
                <tr key={l.id} style={{ borderBottom: '1px solid var(--border)' }}>
                  <td style={{ padding: '1rem 0', fontWeight: '500' }}>{l.title}</td>
                  <td style={{ padding: '1rem 0', color: 'var(--text-secondary)' }}>{l.sellerName}</td>
                  <td style={{ padding: '1rem 0' }}>
                    <span style={{ 
                      backgroundColor: l.status === 'active' ? 'rgba(50,255,100,0.1)' : 'rgba(255,100,100,0.1)',
                      color: l.status === 'active' ? 'var(--success)' : 'var(--danger)',
                      padding: '0.2rem 0.5rem', borderRadius: '1rem', fontSize: '0.8rem'
                     }}>
                      {l.status}
                    </span>
                  </td>
                  <td style={{ padding: '1rem 0' }}>
                    <a href={`/listing/${l.id}`} className="text-primary" style={{ fontSize: '0.9rem', marginRight: '1rem' }}>View</a>
                    {l.status === 'active' && (
                      <button style={{ background: 'none', border: 'none', color: 'var(--danger)', cursor: 'pointer', fontSize: '0.9rem' }}>Remove</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
