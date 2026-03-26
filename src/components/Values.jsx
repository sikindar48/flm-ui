import React, { useState, useEffect, useRef } from 'react'
import { colors, shadows, typography, gradientText } from '../tokens'

const valueNodes = [
  { id: 'mastery', x: '15%', y: '20%', title: 'Structured Learning Path', icon: '🛣️', color: colors.primary, desc: 'Follow a clear roadmap designed by industry engineers. No random tutorials, no confusion.' },
  { id: 'engine', x: '75%', y: '25%', title: 'Real-World Projects', icon: '💻', color: '#8B5CF6', desc: 'Work on practical assignments and industry-style projects that help you build a strong portfolio.' },
  { id: 'mentor', x: '25%', y: '70%', title: 'Expert Mentorship', icon: '👥', color: '#10B981', desc: 'Learn directly from experienced engineers through live sessions, code reviews, and guidance.' },
  { id: 'career', x: '80%', y: '75%', title: 'Placement Support', icon: '💼', color: '#F59E0B', desc: 'Prepare with resume reviews, mock interviews, and referrals to hiring partners.' }
]


// VARIATION 1: THE PERSPECTIVE LENS SCANNER (Enhanced Technical V4)
const VariationFourLensScanner = ({ isMobile }) => {
  const [activeNode, setActiveNode] = useState(0)

  // Premium SaaS Edge Icons (Consistent sizing & aesthetic)
  const lensMockups = [
    // Stage 1: Structured Learning (Book/Learning)
    (color) => (
      <div style={{ width: 24, height: 24, borderRadius: 6, background: `${color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>
      </div>
    ),
    // Stage 2: Real-World Projects (Code)
    (color) => (
      <div style={{ width: 24, height: 24, borderRadius: 6, background: `${color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
      </div>
    ),
    // Stage 3: Mentorship (Users)
    (color) => (
      <div style={{ width: 24, height: 24, borderRadius: 6, background: `${color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
      </div>
    ),
    // Stage 4: Placement Support (Briefcase)
    (color) => (
      <div style={{ width: 24, height: 24, borderRadius: 6, background: `${color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>
      </div>
    )
  ]

  return (
    <div style={{
      background: '#fff',
      padding: '0 0 60px 0',
      position: 'relative',
      overflow: 'hidden',
      borderRadius: '40px',
      minHeight: '720px',
      border: '1px solid #F1F5F9'
    }}>
      {/* Background Technical Grid (Fine Line) */}
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(59,130,246,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.03) 1px, transparent 1px)', backgroundSize: '100px 100px', opacity: 0.8 }} />

      {/* JOURNEY BLUEPRINT (Centered Header) */}
      <div style={{ padding: '60px 0 16px', textAlign: 'center', zIndex: 100, position: 'relative' }}>
        <div style={{ display: 'inline-flex', padding: '6px 14px', background: `${colors.primary}05`, borderRadius: 100, marginBottom: 12 }}>
          <span style={{ ...typography.badge, ...gradientText('to right') }}>WHAT MAKES FRONTLINES DIFFERENT</span>
        </div>
        <h2 style={{ ...typography.h2, color: colors.textDark, margin: '0 0 12px 0' }}>A structured path from <span style={gradientText('to right')}>learning to placement.</span></h2>
        <p style={{ ...typography.body, color: colors.textMuted, maxWidth: 500, margin: '0 auto' }}>More than just content. A complete system designed to build real-world skills and accelerate your placement.</p>
      </div>

      <div style={{ maxWidth: 1200, margin: '0 auto', height: '560px', position: 'relative' }}>
        {/* THE BLUEPRINT PATH (Perfectly Straight Horizontal Line) */}
        <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
          <line x1="0" y1="50%" x2="100%" y2="50%" stroke={colors.primary} strokeWidth="2" strokeDasharray="8 8" style={{ opacity: 0.3, animation: 'dash-flow 10s linear infinite' }} />
        </svg>

        {/* JOURNEY CARDS (Perfectly Aligned to Center Line) */}
        {[
          { x: '12.5%', position: 'top', title: 'Structured Learning Path', desc: 'Industry-designed roadmaps with no confusion.' },
          { x: '37.5%', position: 'bottom', title: 'Real-World Projects', desc: 'Practical assignments for building strong portfolios.' },
          { x: '62.5%', position: 'top', title: 'Expert Mentorship', desc: 'Live sessions and guidance from experienced engineers.' },
          { x: '87.5%', position: 'bottom', title: 'Placement Support', desc: 'Resume reviews, mock interviews, and hiring referrals.' }
        ].map((node, i) => {
          const isTop = node.position === 'top'
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: node.x,
                top: isTop ? 'auto' : 'calc(50% + 60px)',
                bottom: isTop ? 'calc(50% + 60px)' : 'auto',
                transform: 'translateX(-50%)',
                zIndex: 10,
                width: '260px'
              }}
            >
              {/* The Path Anchor (The Dot exactly on the 50% line) */}
              <div style={{
                position: 'absolute',
                [isTop ? 'top' : 'bottom']: 'calc(100% + 60px)',
                left: '50%',
                width: 14, height: 14,
                background: '#fff',
                border: `3px solid ${colors.primary}`,
                borderRadius: '50%',
                transform: `translate(-50%, ${isTop ? '-50%' : '50%'})`,
                boxShadow: `0 0 20px ${colors.primary}60`,
                zIndex: 5
              }} />

              {/* Vertical Laser Connector (Solid Visible Line) */}
              <div style={{
                position: 'absolute',
                [isTop ? 'top' : 'bottom']: '100%',
                left: '50%',
                width: 2,
                height: '60px',
                background: colors.primary,
                transform: 'translateX(-50%)',
                opacity: 0.4
              }} />

              {/* Static Reveal Card */}
              <div style={{
                background: 'rgba(255,255,255,0.95)',
                backdropFilter: 'blur(30px)',
                border: '1px solid #F1F5F9',
                borderRadius: 20,
                padding: 24,
                boxShadow: '0 20px 40px rgba(0,0,0,0.03)',
                position: 'relative',
                transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                cursor: 'default'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                  <span style={{ fontSize: 12, fontWeight: 900, color: colors.primary, letterSpacing: 1 }}>STAGE 0{i + 1}</span>
                  {lensMockups[i](colors.primary)}
                </div>
                <h3 style={{ color: colors.textDark, fontSize: 16, fontWeight: 900, marginBottom: 8 }}>{node.title}</h3>
                <p style={{ color: colors.textMuted, fontSize: 13, lineHeight: 1.5, fontWeight: 500, margin: 0 }}>{node.desc}</p>
              </div>
            </div>
          )
        })}
      </div>

      <style>{`
        @keyframes dash-flow { to { stroke-dashoffset: -120; } }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  )
}

// RENDERING PRIMARY VALUE SHOWCASES
export default function Values() {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1024)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  return (
    <section id="values" style={{ scrollMarginTop: '100px' }}>
      <div style={{ padding: '0 24px', display: 'flex', flexDirection: 'column', gap: '24px', background: '#FDFDFF' }}>
        <VariationFourLensScanner isMobile={isMobile} />
      </div>
    </section>
  )
}
