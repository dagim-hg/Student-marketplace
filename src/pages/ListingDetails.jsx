import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Mail, MapPin, Tag, ArrowLeft, Trash2, Phone, MessageCircle } from 'lucide-react';
import { getListingById, deleteListing } from '../services/mockApi';
import { useAuth } from '../context/AuthContext';

const ListingDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchListing = async () => {
      try {
        const data = await getListingById(id);
        setListing(data);
      } catch (err) {
        setError('Listing not found or has been removed.');
      } finally {
        setLoading(false);
      }
    };
    fetchListing();
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this listing?')) {
      try {
        await deleteListing(id);
        navigate('/dashboard');
      } catch (err) {
        alert('Failed to delete listing');
      }
    }
  };

  if (loading) return <div className="container mt-8 text-center text-secondary">Loading details...</div>;
  if (error) return <div className="container mt-8 text-center text-danger">{error}</div>;
  if (!listing) return null;

  const isOwner = user && user.id === listing.ownerId;
  const isAdmin = user && user.role === 'Admin';

  return (
    <div className="container">
      <button 
        onClick={() => navigate(-1)} 
        className="btn btn-secondary mb-4" 
        style={{ padding: '0.4rem 0.8rem', fontSize: '0.9rem', border: 'none' }}
      >
        <ArrowLeft size={16} /> Back
      </button>

      <div className="glass-panel" style={{ overflow: 'hidden' }}>
        <div className="grid listing-layout" style={{ gridTemplateColumns: 'minmax(300px, 1fr) minmax(300px, 400px)', gap: 0 }}>
          
          {/* Image Section */}
          <div style={{ backgroundColor: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <img 
              src={listing.images[0]} 
              alt={listing.title} 
              style={{ maxHeight: '500px', width: '100%', objectFit: 'contain' }}
            />
          </div>

          {/* Details Section */}
          <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column' }}>
            <div className="flex justify-between items-start mb-2">
              <span style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: '600', backgroundColor: 'rgba(255, 56, 92, 0.1)', padding: '0.2rem 0.6rem', borderRadius: '1rem' }}>
                {listing.category}
              </span>
              <span className="text-secondary" style={{ fontSize: '0.8rem' }}>
                Posted {new Date(listing.createdAt).toLocaleDateString()}
              </span>
            </div>

            <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem', lineHeight: 1.1 }}>{listing.title}</h1>
            <div style={{ fontSize: '1.8rem', fontWeight: 'bold', color: 'var(--text-primary)', marginBottom: '1.5rem' }}>
              ${listing.price.toFixed(2)}
            </div>

            <div className="flex flex-col gap-3 mb-6" style={{ padding: '1rem', backgroundColor: 'var(--bg-primary)', borderRadius: 'var(--radius-md)' }}>
              <div className="flex items-center gap-2">
                <Tag size={16} className="text-secondary" />
                <span className="text-secondary">Condition:</span>
                <span className="font-medium">{listing.condition}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-secondary" />
                <span className="text-secondary">Pickup Location:</span>
                <span className="font-medium">{listing.campusLocation}</span>
              </div>
            </div>

            <div className="mb-6" style={{ flex: 1 }}>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>Description</h3>
              <p style={{ color: 'var(--text-secondary)', whiteSpace: 'pre-wrap' }}>
                {listing.description}
              </p>
            </div>

            {/* Action Buttons */}
            <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
              <div className="text-secondary mb-2" style={{ fontSize: '0.9rem' }}>
                Seller: <strong>{listing.sellerName}</strong>
              </div>
              
              {!user ? (
                <button className="btn btn-primary" style={{ width: '100%' }} onClick={() => navigate('/login')}>
                  Log in to contact seller
                </button>
              ) : isOwner ? (
                <div className="flex gap-2">
                  <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => navigate(`/create?edit=${listing.id}`)}>
                    Edit Listing
                  </button>
                  <button className="btn btn-danger flex items-center justify-center" style={{ width: '40px', padding: 0 }} onClick={handleDelete}>
                    <Trash2 size={16} />
                  </button>
                </div>
              ) : (
                <div>
                  <div className="glass-panel" style={{ padding: '1rem', backgroundColor: 'rgba(100,255,100,0.05)', borderColor: 'var(--success)' }}>
                    <div className="flex flex-col gap-3 mb-3">
                      <div className="flex items-center gap-2">
                        <Mail size={16} className="text-success" />
                        <span style={{ fontWeight: 'bold' }}>{listing.sellerName.toLowerCase().split(' ')[0]}@astu.edu</span>
                      </div>
                      {listing.sellerPhone && (
                        <div className="flex items-center gap-2">
                          <Phone size={16} className="text-success" />
                          <span style={{ fontWeight: 'bold' }}>{listing.sellerPhone}</span>
                        </div>
                      )}
                      {listing.sellerTelegram && (
                        <div className="flex items-center gap-2">
                          <MessageCircle size={16} className="text-success" />
                          <span style={{ fontWeight: 'bold' }}>{listing.sellerTelegram}</span>
                        </div>
                      )}
                    </div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textAlign: 'center', borderTop: '1px solid rgba(100,255,100,0.2)', paddingTop: '0.5rem' }}>Mention Student Marketplace when contacting!</p>
                  </div>
                  {isAdmin && (
                    <button className="btn btn-danger mt-2" style={{ width: '100%', fontSize: '0.85rem' }} onClick={handleDelete}>
                      Moderate: Remove Listing
                    </button>
                  )}
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ListingDetails;
