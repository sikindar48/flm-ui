import React, { useState } from 'react'
import { spacing, colors, radius, shadows, typography, gradientText } from '../tokens'
import MagicRings from './MagicRings'
import { useTheme } from '../ThemeProvider'

export default function Hero() {
  const [isMobile, setIsMobile] = useState(false)
  const { showMagicRings } = useTheme()

  React.useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1024)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  return (
    <section id="home" style={{
      marginTop: isMobile ? 40 : 60,
      position: 'relative',
      width: '100%',
      minHeight: isMobile ? '70vh' : 'calc(100vh - 120px)', 
      overflow: 'hidden',
      background: '#fff',
      padding: isMobile ? '40px 0 0 0' : '80px 0 20px 0' 
    }}>
      {/* Magic Rings Background Atmosphere */}
      {showMagicRings && (
        <div style={{ position: 'absolute', inset: 0, zIndex: 0, opacity: 0.6 }}>
          <MagicRings
            color={colors.primary}
            colorTwo={colors.primaryDark}
            ringCount={isMobile ? 4 : 8}
            speed={0.8}
            attenuation={12}
            lineThickness={1.5}
            baseRadius={isMobile ? 0.3 : 0.4}
            radiusStep={0.08}
            scaleRate={0.12}
            noiseAmount={0.05}
            followMouse={true}
            mouseInfluence={0.15}
            hoverScale={1.1}
            parallax={0.04}
          />
        </div>
      )}

      {/* Dynamic Background Atmosphere (Subtle overlay) */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none' }}>
        <div style={{
          position: 'absolute', top: -100, right: -100, width: 700, height: 700,
          background: `radial-gradient(circle, ${colors.primary}10 0%, transparent 60%)`,
          filter: 'blur(100px)',
        }} />

        {/* Subtle Grid Pattern */}
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.02,
          backgroundImage: `linear-gradient(${colors.textLight} 1px, transparent 1px), linear-gradient(90deg, ${colors.textLight} 1px, transparent 1px)`,
          backgroundSize: '80px 80px'
        }} />
      </div>

      <div style={{
        position: 'relative',
        zIndex: 10,
        maxWidth: 1440,
        margin: '0 auto',
        padding: isMobile ? '0 24px' : `0 ${spacing.containerH}px`,
        textAlign: 'center'
      }}>

        {/* Animated Eyebrow */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 10,
          background: colors.bgLight, border: '1px solid rgba(0,0,0,0.05)',
          borderRadius: 50, padding: '8px 20px', marginBottom: 32,
          animation: 'float 4s ease-in-out infinite'
        }}>
          <span style={{ width: 8, height: 8, background: colors.primary, borderRadius: '50%', boxShadow: shadows.blue }} />
          <span style={{ fontSize: 12, fontWeight: 800, color: colors.textDark, letterSpacing: 1, textTransform: 'uppercase' }}>
            Batch 2026 Now Enrolling
          </span>
        </div>

        {/* Hero Title */}
        <h1 style={{
          ...typography.display,
          fontFamily: typography.fontSora,
          fontSize: isMobile ? 48 : typography.display.fontSize,
          lineHeight: isMobile ? '56px' : typography.display.lineHeight,
          color: colors.textDark, margin: '0 auto',
          maxWidth: 1000
        }}>
          Your Fast Track to <br />
          <span style={{ ...gradientText('to right'), position: 'relative' }}>
            Industry Mastery.
          </span>
        </h1>

        <p style={{
          fontSize: isMobile ? 18 : 22, lineHeight: 1.6,
          color: colors.textMuted, marginTop: 32,
          maxWidth: 680, marginInline: 'auto'
        }}>
          Skip the random tutorials. Join structured cohorts designed by engineers from top tech companies to get you hired.
        </p>

        {/* Universal Search / CTA Center */}
        <div style={{
          marginTop: 40, // Reduced from 64
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 20 // Reduced from 24
        }}>
          <div style={{
            width: isMobile ? '100%' : 640, height: 72, background: '#fff', borderRadius: 24,
            border: '1.5px solid rgba(0,0,0,0.08)', display: 'flex',
            alignItems: 'center', padding: '0 24px', gap: 16,
            boxShadow: '0 30px 60px -15px rgba(0,0,0,0.08)',
            position: 'relative'
          }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={colors.primary} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
            </svg>
            <input
              placeholder="What do you want to learn today?"
              style={{
                border: 'none', outline: 'none', flex: 1, fontSize: 18,
                fontWeight: 600, color: colors.textDark, background: 'transparent'
              }}
            />
            {!isMobile && (
              <button style={{
                height: 48, padding: '0 24px', background: colors.primaryGrad,
                borderRadius: 14, color: '#fff', fontWeight: 800, fontSize: 14,
                border: 'none', cursor: 'pointer', boxShadow: shadows.blue
              }}>Search Mastery</button>
            )}
          </div>

          <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: colors.textMuted }}>Trusted by</span>
              <div style={{ display: 'flex', gap: 4 }}>
                {[1, 2, 3].map(i => <div key={i} style={{ width: 24, height: 24, borderRadius: '50%', background: colors.primary20, border: '2px solid #fff' }} />)}
              </div>
              <span style={{ fontSize: 13, fontWeight: 800, color: colors.textDark }}>12k+ Global Students</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
