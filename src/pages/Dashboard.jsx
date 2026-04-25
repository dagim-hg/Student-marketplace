import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, Plus } from 'lucide-react';
import { getMyListings } from '../services/mockApi';
import { useAuth } from '../context/AuthContext';
import ListingCard from '../components/ListingCard';

const Dashboard = () => {
  const [myListings, setMyListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMyListings = async () => {
      try {
        const data = await getMyListings(user.id);
        setMyListings(data.filter(l => l.status !== 'removed'));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    if (user) fetchMyListings();
  }, [user]);

  return (
    <div className="container">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2>My Dashboard</h2>
          <p className="text-secondary">Manage your listings and account settings.</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/create')}>
          <Plus size={18} /> New Listing
        </button>
      </div>

      <div className="glass-panel" style={{ padding: '2rem' }}>
        <h3 className="flex items-center gap-2 mb-4">
          <Package size={20} className="text-primary" /> Active Listings
        </h3>

        {loading ? (
          <p className="text-secondary text-center py-4">Loading your items...</p>
        ) : myListings.length > 0 ? (
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1.5rem' }}>
            {myListings.map(listing => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        ) : (
          <div className="text-center py-8" style={{ backgroundColor: 'var(--bg-primary)', borderRadius: 'var(--radius-md)' }}>
            <Package size={48} className="text-secondary mb-4 mx-auto" />
            <h4 style={{ marginBottom: '0.5rem' }}>No Listings Yet</h4>
            <p className="text-secondary mb-4">You haven't posted any items for sale.</p>
            <button className="btn btn-outline" onClick={() => navigate('/create')}>
              Sell Your First Item
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
