import React, { useState } from 'react'
import { colors, radius, typography, shadows, gradientText } from '../tokens'

export default function AnnouncementBar() {
  const [isMobile, setIsMobile] = useState(false)
  
  React.useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1024)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  return (
    <div style={{
      width: '100%',
      background: '#0D0D1F',
      position: 'relative',
      overflow: 'hidden',
      zIndex: 20,
      borderTop: '1px solid rgba(255,255,255,0.05)',
      borderBottom: '1px solid rgba(255,255,255,0.05)'
    }}>
      {/* Animated Neon Runner */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, width: '100%', height: 2,
        background: `linear-gradient(90deg, transparent 0%, ${colors.primary} 50%, transparent 100%)`,
        opacity: 0.8, animation: 'glowRunner 3s linear infinite'
      }} />

      <div style={{
        maxWidth: 1440,
        margin: '0 auto',
        padding: isMobile ? '16px 24px' : '14px 40px',
        display: 'flex',
        flexDirection: isMobile ? 'column' : 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: isMobile ? 16 : 48
      }}>
        {/* Left Side: Offer Main */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ 
            width: 36, height: 36, borderRadius: '50%', background: 'rgba(255,255,255,0.05)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18
          }}>🎉</div>
          <p style={{ margin: 0, fontSize: 15, fontWeight: 700, color: '#fff', letterSpacing: '-0.01em' }}>
            Limited Offer: <span style={{ color: colors.primary, fontWeight: 900 }}>Use Code</span>
            <span style={{ 
              background: colors.primaryGrad, padding: '4px 12px', borderRadius: 8, 
              margin: '0 8px', color: '#fff', fontWeight: 900, fontSize: 13,
              boxShadow: shadows.blue
            }}>HOLI25</span>
            <span style={{ color: 'rgba(255,255,255,0.7)', fontWeight: 500 }}>for 25% OFF</span>
          </p>
        </div>

        {/* Right Side: Ticker & CTA */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
             <span style={{ width: 6, height: 6, background: '#EF4444', borderRadius: '50%', animation: 'pulse 1.5s infinite' }} />
             <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', letterSpacing: 1 }}>Ends in 48h</p>
          </div>
          
          <button className="hover-scale" style={{
            background: colors.primaryGrad, border: 'none', padding: '10px 24px', borderRadius: 12,
            fontSize: 14, fontWeight: 800, color: '#fff', cursor: 'pointer',
            boxShadow: shadows.blue, animation: 'btnPulse 3s infinite'
          }}>
            CLAIM DISCOUNT →
          </button>
        </div>
      </div>

      <style>{`
        @keyframes glowRunner {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes pulse {
          0% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(1.5); }
          100% { opacity: 1; transform: scale(1); }
        }
        @keyframes btnPulse {
          0% { box-shadow: 0 0 0 0 rgba(34, 211, 238, 0.4); }
          70% { box-shadow: 0 0 0 10px rgba(34, 211, 238, 0); }
          100% { box-shadow: 0 0 0 0 rgba(34, 211, 238, 0); }
        }
      `}</style>
    </div>
  )
}
