import React, { useState } from 'react'
import { spacing, colors, radius, typography, gradientText } from '../tokens'

import founderImg from '../assets/images/Rectangle 4182.png'

export default function About() {
  const [isMobile, setIsMobile] = useState(false)

  React.useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1024)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  return (
    <section id="about" style={{
      background: colors.primaryGrad,
      width: '100%',
      padding: isMobile ? '40px 0' : '80px 0',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div style={{ maxWidth: 1440, margin: '0 auto', padding: isMobile ? '0 24px' : `0 ${spacing.containerH}px` }}>
        <div style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', gap: 60, alignItems: 'center' }}>

          {/* Text Content */}
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
              <span style={{ fontSize: 13, fontWeight: 800, color: 'rgba(255,255,255,0.7)', letterSpacing: 1.5, textTransform: 'uppercase' }}>Our Story</span>
              <div style={{ width: 40, height: 2, background: 'rgba(255,255,255,0.3)', borderRadius: 2 }} />
            </div>

            <h2 style={{
              fontFamily: typography.fontSora, fontWeight: 800,
              fontSize: isMobile ? 32 : 54, lineHeight: '1.1',
              color: '#fff', margin: '0 0 32px 0', letterSpacing: '-0.03em'
            }}>
              Building the future of <br /> learning together.
            </h2>

            <p style={{
              fontSize: 18, lineHeight: '1.6', color: 'rgba(255,255,255,0.85)',
              marginBottom: 48, maxWidth: 540
            }}>
              We believe that education should be as dynamic as the technology it teaches. Our mission is to dismantle the barriers between traditional learning and career success.
            </p>

            {/* Mission/Vision Group */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {/* Mission: Soft Glass Inner Glow */}
              <div className="hover-lift" style={{
                background: 'rgba(255,255,255,0.95)',
                padding: '24px 32px', borderRadius: 24,
                boxShadow: '0 20px 40px -10px rgba(0,0,0,0.12), inset 0 0 15px rgba(255,255,255,0.8)',
                border: '1.5px solid rgba(255,255,255,0.4)',
                backdropFilter: 'blur(8px)'
              }}>
                <h5 style={{ margin: '0 0 8px 0', fontSize: 11, fontWeight: 800, color: colors.primary, letterSpacing: 1.5 }}>OUR MISSION</h5>
                <p style={{ margin: 0, fontSize: 15, color: colors.textDark, fontWeight: 600, lineHeight: '1.6' }}>To bridge the talent gap by providing industry-vetted technical education.</p>
              </div>

              {/* Vision: Soft Glass Inner Glow (Purple Themed) */}
              <div className="hover-lift" style={{
                background: 'rgba(255,255,255,0.95)',
                padding: '24px 32px', borderRadius: 24,
                boxShadow: '0 20px 40px -10px rgba(0,0,0,0.12), inset 0 0 15px rgba(255,255,255,0.8)',
                border: '1.5px solid rgba(255,255,255,0.4)',
                backdropFilter: 'blur(8px)'
              }}>
                <h5 style={{ margin: '0 0 8px 0', fontSize: 11, fontWeight: 800, color: colors.primary, letterSpacing: 1.5 }}>OUR VISION</h5>
                <p style={{ margin: 0, fontSize: 15, color: colors.textDark, fontWeight: 600, lineHeight: '1.6' }}>To create a world where your career is limited only by your ambition, not your access.</p>
              </div>
            </div>
          </div>

          {/* Founder Feature Redesign */}
          <div style={{ flex: 1, display: 'flex', justifyContent: 'center', position: 'relative' }}>
            {/* Radiant Glow Background */}
            <div style={{
              position: 'absolute', top: '10%', left: '10%', right: '10%', bottom: '10%',
              background: `linear-gradient(135deg, ${colors.primary}, ${colors.primaryDark || '#1e40af'})`,
              filter: 'blur(100px)', opacity: 0.25, borderRadius: '50%', zIndex: 0
            }} />

            <div style={{ position: 'relative', width: isMobile ? '100%' : 440, height: isMobile ? 400 : 560, zIndex: 1 }}>
              {/* Main Image Container */}
              <div style={{
                position: 'absolute', inset: 0, background: '#1e293b',
                borderRadius: 48, border: '8px solid rgba(255,255,255,0.15)',
                boxShadow: '0 50px 100px -20px rgba(0,0,0,0.4)', overflow: 'hidden', zIndex: 1
              }}>
                <img
                  src={founderImg}
                  alt="Founder"
                  style={{
                    width: '100%', height: '100%', objectFit: 'cover',
                    transition: 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)'
                  }}
                  className="founder-zoom"
                />
                {/* Overlay Shade */}
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.4) 0%, transparent 40%)' }} />
              </div>

              {/* Floating Title Card (Refined & Compact) */}
              <div style={{
                position: 'absolute', bottom: -20, left: '50%', transform: 'translateX(-50%)',
                width: '75%', background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(20px)',
                padding: '20px 24px', borderRadius: 24, border: '1.5px solid rgba(255,255,255,0.6)',
                boxShadow: '0 25px 50px -12px rgba(0,0,0,0.18)', zIndex: 2
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h4 style={{ margin: 0, fontFamily: 'Sora, sans-serif', fontSize: 18, fontWeight: 800, color: colors.textDark, letterSpacing: '-0.01em' }}>Sai Krishna Mantravadi</h4>
                    <p style={{ margin: '2px 0 0', fontSize: 11, fontWeight: 800, color: colors.primary, textTransform: 'uppercase', letterSpacing: 0.8 }}>Founder, Frontlines Media</p>
                  </div>
                  <div style={{ width: 36, height: 36, background: 'rgba(10, 102, 194, 0.08)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="#0A66C2"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" /></svg>
                  </div>
                </div>
                <div style={{ height: 1, background: 'rgba(0,0,0,0.05)', margin: '12px 0' }} />
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ display: 'inline-flex', width: 5, height: 5, background: colors.success || '#10b981', borderRadius: '50%' }} />
                  <span style={{ fontSize: 10, fontWeight: 750, color: colors.textMuted, opacity: 0.8 }}>Empowering 1 Million+ Students</span>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

