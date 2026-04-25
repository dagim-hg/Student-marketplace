import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, X } from 'lucide-react';
import { createListing } from '../services/mockApi';
import { useAuth } from '../context/AuthContext';

const CreateListing = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    category: 'Textbooks',
    condition: 'Good',
    campusLocation: ''
  });
  
  const [imageURL, setImageURL] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const newListing = {
        ...formData,
        price: parseFloat(formData.price),
        ownerId: user.id,
        sellerName: user.name,
        sellerPhone: user.phone || 'Not provided',
        sellerTelegram: user.telegramUsername || 'Not provided',
        images: [imageURL || 'https://via.placeholder.com/400x300?text=No+Image']
      };
      
      const created = await createListing(newListing);
      navigate(`/listing/${created.id}`);
    } catch (err) {
      alert('Failed to create listing');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container" style={{ maxWidth: '800px' }}>
      <h2 style={{ marginBottom: '1.5rem' }}>Sell an Item</h2>
      
      <div className="glass-panel" style={{ padding: '2rem' }}>
        <form onSubmit={handleSubmit} className="grid" style={{ gap: '1.5rem' }}>
          
          <div className="input-group">
            <label className="input-label" htmlFor="title">Listing Title</label>
            <input 
              id="title" 
              type="text" 
              className="input-field" 
              placeholder="e.g. Calculus Textbook 8th Ed"
              value={formData.title}
              onChange={handleChange}
              required 
            />
          </div>

          <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="input-group">
              <label className="input-label" htmlFor="price">Price ($)</label>
              <input 
                id="price" 
                type="number" 
                step="0.01"
                min="0"
                className="input-field" 
                placeholder="0.00"
                value={formData.price}
                onChange={handleChange}
                required 
              />
            </div>
            
            <div className="input-group">
              <label className="input-label" htmlFor="category">Category</label>
              <select 
                id="category" 
                className="input-field"
                value={formData.category}
                onChange={handleChange}
              >
                <option value="Textbooks & Study Materials">Textbooks & Study Materials</option>
                <option value="Electronics">Electronics</option>
                <option value="Furniture">Furniture</option>
                <option value="Bags & Accessories">Bags & Accessories</option>
                <option value="Clothing">Clothing</option>
                <option value="Dorm & Living Essentials">Dorm & Living Essentials</option>
                <option value="Stationery & Supplies">Stationery & Supplies</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="input-group">
              <label className="input-label" htmlFor="condition">Condition</label>
              <select 
                id="condition" 
                className="input-field"
                value={formData.condition}
                onChange={handleChange}
              >
                <option value="New">New</option>
                <option value="Like New">Like New</option>
                <option value="Good">Good</option>
                <option value="Fair">Fair</option>
                <option value="Poor">Poor</option>
              </select>
            </div>
            
            <div className="input-group">
              <label className="input-label" htmlFor="campusLocation">Campus Location (For Meetup)</label>
              <input 
                id="campusLocation" 
                type="text" 
                className="input-field" 
                placeholder="e.g. Main Library, North Dorms"
                value={formData.campusLocation}
                onChange={handleChange}
                required 
              />
            </div>
          </div>

          <div className="input-group">
            <label className="input-label" htmlFor="description">Description</label>
            <textarea 
              id="description" 
              className="input-field" 
              rows="4" 
              placeholder="Provide details about the item..."
              value={formData.description}
              onChange={handleChange}
              required
              style={{ resize: 'vertical' }}
            ></textarea>
          </div>

          <div className="input-group">
            <label className="input-label">Image URL (Mock Upload)</label>
            <div className="flex gap-2">
              <input 
                type="url" 
                className="input-field" 
                style={{ flex: 1 }}
                placeholder="https://images.unsplash.com/..."
                value={imageURL}
                onChange={(e) => setImageURL(e.target.value)}
              />
              {imageURL && (
                <button type="button" className="btn btn-secondary" onClick={() => setImageURL('')}>
                  <X size={18} />
                </button>
              )}
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              Note: Since this is purely frontend, paste a valid image URL to simulate an uploaded photo.
            </p>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem' }}>
            <button type="button" className="btn btn-secondary" onClick={() => navigate('/')}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
              {isSubmitting ? 'Posting...' : 'Post Listing'}
            </button>
          </div>
          
        </form>
      </div>
    </div>
  );
};

export default CreateListing;
