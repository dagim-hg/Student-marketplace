import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Tag } from 'lucide-react';

const ListingCard = ({ listing }) => {
  return (
    <Link to={`/listing/${listing.id}`} className="glass-panel" style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden', transition: 'transform 0.2s', textDecoration: 'none', color: 'inherit' }}>
      <div style={{ height: '130px', backgroundColor: 'var(--bg-primary)', overflow: 'hidden' }}>
        <img 
          src={listing.images[0]} 
          alt={listing.title}
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }}
          className="listing-img"
        />
      </div>
      <div style={{ padding: '0.8rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <h3 style={{ fontSize: '0.95rem', marginBottom: '0.5rem', flex: 1, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {listing.title}
        </h3>
        
        <div className="flex justify-between items-center" style={{ marginTop: 'auto' }}>
          <span style={{ fontWeight: 'bold', fontSize: '1.1rem', color: 'var(--text-primary)' }}>
            ${listing.price.toFixed(2)}
          </span>
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
            {listing.condition}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default ListingCard;
