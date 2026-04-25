import React from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Shield, GraduationCap } from 'lucide-react';

const Profile = () => {
  const { user } = useAuth();
  
  if (!user) return null;

  return (
    <div className="container flex justify-center mt-8">
      <div className="glass-panel" style={{ width: '100%', maxWidth: '600px', padding: '2.5rem' }}>
        <div className="flex items-center gap-4 mb-6" style={{ borderBottom: '1px solid var(--border)', paddingBottom: '1.5rem' }}>
          <div style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', fontWeight: 'bold' }}>
            {user.name.charAt(0)}
          </div>
          <div>
            <h2 style={{ marginBottom: '0.2rem' }}>{user.name}</h2>
            <div className="flex items-center gap-2 text-secondary" style={{ fontSize: '0.9rem' }}>
              <User size={14} /> Student Account
            </div>
          </div>
        </div>

        <div className="grid" style={{ gap: '1.5rem' }}>
          <div>
            <label className="text-secondary" style={{ fontSize: '0.85rem' }}>University Email</label>
            <div style={{ fontSize: '1.1rem', fontWeight: '500' }}>{user.email}</div>
          </div>
          
          <div>
            <label className="text-secondary" style={{ fontSize: '0.85rem' }}>University</label>
            <div className="flex items-center gap-2" style={{ fontSize: '1.1rem', fontWeight: '500' }}>
              <GraduationCap size={18} className="text-primary" /> {user.universityName}
            </div>
          </div>

          <div>
            <label className="text-secondary" style={{ fontSize: '0.85rem' }}>Account Status</label>
            <div className="flex items-center gap-2 mt-1">
              {user.verificationStatus === 'verified' ? (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', color: 'var(--success)', backgroundColor: 'rgba(50,255,100,0.1)', padding: '0.3rem 0.8rem', borderRadius: '2rem', fontSize: '0.9rem', fontWeight: 'bold' }}>
                  <Shield size={16} /> Verified Student
                </span>
              ) : (
                <span className="text-secondary">Pending Verification</span>
              )}
            </div>
          </div>
        </div>

        <div className="mt-8">
          <button className="btn btn-outline" style={{ width: '100%' }}>
            Edit Profile
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
