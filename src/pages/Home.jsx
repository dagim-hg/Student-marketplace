import React, { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import { getListings } from '../services/mockApi';
import ListingCard from '../components/ListingCard';

const CATEGORIES = [
  'All', 
  'Textbooks & Study Materials', 
  'Electronics', 
  'Furniture', 
  'Bags & Accessories', 
  'Clothing', 
  'Dorm & Living Essentials', 
  'Stationery & Supplies', 
  'Other'
];

const Home = () => {
  const [allListings, setAllListings] = useState([]); // Base listings
  const [listings, setListings] = useState([]); // Filtered listings
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Fetch all once
  useEffect(() => {
    const fetchInitial = async () => {
      setLoading(true);
      try {
        const data = await getListings({});
        const active = data.filter(l => l.status === 'active');
        setAllListings(active);
        setListings(active);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchInitial();
  }, []);

  // Filter client-side when category or search changes natively
  useEffect(() => {
    let filtered = [...allListings];
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(l => l.category === selectedCategory);
    }
    if (searchTerm) {
      const q = searchTerm.toLowerCase();
      filtered = filtered.filter(l => 
        l.title.toLowerCase().includes(q) || 
        l.description.toLowerCase().includes(q)
      );
    }
    setListings(filtered);
  }, [selectedCategory, searchTerm, allListings]);

  const handleSearch = (e) => {
    e.preventDefault();
    // The useEffect handles the logic based on searchTerm string
  };

  const renderCategoryRow = (categoryName) => {
    const categoryListings = allListings.filter(l => l.category === categoryName);
    if (categoryListings.length === 0) return null;

    return (
      <div key={categoryName} style={{ marginBottom: '2rem' }}>
        <div className="flex justify-between items-center mb-4" style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.8rem' }}>
          <h2 style={{ fontSize: '1.4rem', margin: 0 }}>{categoryName}</h2>
          <button 
            onClick={() => setSelectedCategory(categoryName)}
            style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontWeight: '500', fontSize: '0.95rem' }}
          >
            View All →
          </button>
        </div>
        
        <div style={{ display: 'flex', overflowX: 'auto', gap: '1rem', paddingBottom: '1rem', scrollBehavior: 'smooth', scrollSnapType: 'x mandatory' }}>
          {categoryListings.slice(0, 6).map(listing => (
            <div key={listing.id} style={{ minWidth: '180px', width: '180px', flex: '0 0 auto', scrollSnapAlign: 'start' }}>
              <ListingCard listing={listing} />
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="container">
      <section className="flex flex-col items-center text-center mt-4 mb-10">
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
          Discover <span style={{ color: 'var(--primary)' }}>Student</span> Essentials
        </h1>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', fontSize: '1.1rem' }}>
          Buy, sell, and exchange used items safely within your trusted campus community.
        </p>
      </section>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        
        {/* Centralized Search Bar */}
        <form onSubmit={handleSearch} className="flex gap-2 mb-4" style={{ maxWidth: '600px', width: '100%', margin: '0 auto' }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <Search size={20} style={{ position: 'absolute', left: '1.2rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            <input 
              type="text" 
              placeholder="Search textbooks, electronics, furniture..." 
              className="input-field"
              style={{ width: '100%', paddingLeft: '3.5rem', backgroundColor: 'var(--bg-glass)', border: '1px solid var(--border)', fontSize: '1.1rem', borderRadius: 'var(--radius-xl)' }}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </form>

        {/* Top Category Filter */}
        <div style={{ display: 'flex', overflowX: 'auto', gap: '0.75rem', paddingBottom: '0.5rem', marginBottom: '1.5rem', scrollBehavior: 'smooth' }}>
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => { setSelectedCategory(cat); setSearchTerm(''); }}
              style={{
                background: selectedCategory === cat && !searchTerm ? 'var(--primary)' : 'var(--bg-secondary)',
                color: selectedCategory === cat && !searchTerm ? 'white' : 'var(--text-primary)',
                border: `1px solid ${selectedCategory === cat && !searchTerm ? 'var(--primary)' : 'var(--border)'}`,
                padding: '0.4rem 1rem',
                borderRadius: '2rem',
                whiteSpace: 'nowrap',
                flex: '0 0 auto',
                cursor: 'pointer',
                fontWeight: '500',
                fontSize: '0.9rem',
                fontFamily: 'var(--font-family)',
                transition: 'all 0.2s'
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center mt-8">
            <p style={{ color: 'var(--text-secondary)' }}>Loading marketplace...</p>
          </div>
        ) : listings.length === 0 ? (
          <div className="glass-panel text-center" style={{ padding: '4rem 1.5rem', maxWidth: '600px', margin: '0 auto', width: '100%' }}>
            <h3 style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>No listings found</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>We couldn't find any items matching your criteria.</p>
            <button className="btn btn-outline mt-4" onClick={() => { setSelectedCategory('All'); setSearchTerm(''); }}>View Everything</button>
          </div>
        ) : (
          /* Conditional Layout Rendering */
          selectedCategory === 'All' && !searchTerm ? (
            
            // 1. HORIZONTAL GROUPED VIEW (Default Homepage view)
            <div style={{ marginTop: '1rem' }}>
              {CATEGORIES.filter(c => c !== 'All').map(cat => renderCategoryRow(cat))}
            </div>

          ) : (
            
            // 2. DEDICATED GRID VIEW (Used when Search or Category Filter is active)
            <div>
              <div className="flex justify-between items-center mb-6 px-2">
                <h2 style={{ fontSize: '1.5rem', margin: 0 }}>
                  {searchTerm ? `Search Results: "${searchTerm}"` : `${selectedCategory} Essentials`}
                </h2>
                <button onClick={() => { setSelectedCategory('All'); setSearchTerm(''); }} className="btn btn-secondary">
                  Clear Filters
                </button>
              </div>
              
              <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '1rem' }}>
                {listings.map(listing => (
                  <ListingCard key={listing.id} listing={listing} />
                ))}
              </div>
            </div>

          )
        )}
      </div>
    </div>
  );
};

export default Home;
