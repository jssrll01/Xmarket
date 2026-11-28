import VipBadge from './VipBadge';
import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Package, Heart, Settings, LogOut, FileText, CreditCard, Download } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';
import { logoutCleanup } from '../lib/secure';

const EXIT_MS = 160; // keep in sync with .um-out in index.css

export default function UserMenu() {
  const nav = useNavigate();
  const { user } = useAuth();
  const [open, setOpen] = useState(false);       // should be open
  const [mounted, setMounted] = useState(false); // in the DOM (stays true while the close animation plays)
  const ref = useRef(null);

  useEffect(() => {
    if (open) { setMounted(true); return undefined; }
    const t = setTimeout(() => setMounted(false), EXIT_MS);
    return () => clearTimeout(t);
  }, [open]);

  // Close on any click, tap, scroll, swipe, wheel, resize or Escape outside the menu
  useEffect(() => {
    if (!open) return undefined;
    const close = () => setOpen(false);
    const outside = (e) => { if (!ref.current || !ref.current.contains(e.target)) close(); };
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    const passive = { capture: true, passive: true };
    document.addEventListener('pointerdown', outside, true);
    document.addEventListener('touchmove', outside, passive);
    document.addEventListener('wheel', outside, passive);
    window.addEventListener('scroll', outside, passive);
    window.addEventListener('resize', close);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', outside, true);
      document.removeEventListener('touchmove', outside, passive);
      document.removeEventListener('wheel', outside, passive);
      window.removeEventListener('scroll', outside, passive);
      window.removeEventListener('resize', close);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const go = (path) => { setOpen(false); nav(path); };

  const signOut = async () => {
    try { await logoutCleanup(); } catch {}
    try { await supabase.auth.signOut(); } catch {}
    setOpen(false);
    nav('/');
  };

  const row = {
    display: 'flex', alignItems: 'center', gap: 12,
    padding: '12px 16px', fontSize: 14, fontWeight: 600,
    color: 'inherit', cursor: 'pointer',
    background: 'none', border: 'none', width: '100%', textAlign: 'left',
  };

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button className="icon-btn" onClick={() => setOpen(o => !o)} aria-label="Account menu" aria-expanded={open}>
        <User size={20} />
      </button>

      {mounted && (
        <div
          className={'um-pop ' + (open ? 'um-in' : 'um-out')}
          style={{
            position: 'absolute', top: 44, right: 0, zIndex: 200,
            width: 240, borderRadius: 14, overflow: 'hidden',
            background: 'var(--card)', border: '1px solid var(--border)',
            boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
          }}
        >
          {user ? (
            <>
              <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)' }}>
                <div style={{ fontSize: 13, fontWeight: 800 }}>
                  {user.user_metadata?.first_name || user.email?.split('@')[0] || 'User'}<VipBadge />
                </div>
                <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>{user.email}</div>
              </div>

              <button style={row} onClick={() => go('/profile')}>
                <User size={16} /> Profile
              </button>
              <button style={row} onClick={() => go('/orders')}>
                <Package size={16} /> Orders
              </button>
                <button style={row} onClick={() => go('/downloads')}>
                  <Download size={16} /> Download Orders
                </button>
              <button style={row} onClick={() => go('/wishlist')}>
                <Heart size={16} /> Wishlist
              </button>
              <button style={row} onClick={() => go('/xcards')}>
                <CreditCard size={16} /> Xcards
              </button>
              <button style={row} onClick={() => go('/my-reports')}>
                <FileText size={16} /> My Reports
              </button>
              <button style={row} onClick={() => go('/settings')}>
                <Settings size={16} /> Settings
              </button>

              <div style={{ borderTop: '1px solid var(--border)' }} />
              <button style={{ ...row, color: '#DC2626' }} onClick={signOut}>
                <LogOut size={16} /> Sign out
              </button>
            </>
          ) : (
            <>
              <button style={row} onClick={() => go('/signin')}>
                <User size={16} /> Sign in
              </button>
              <button style={row} onClick={() => go('/signup')}>
                <User size={16} /> Create account
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
