import React, { useState } from 'react'
import { colors, radius, typography, spacing, shadows, gradientText } from '../tokens'

const workshops = [
  {
    tag: 'CV & ATS',
    title: 'Resume Building Workshop',
    desc: 'Master the art of ATS-friendly resumes and get noticed by top tech recruiters.',
    date: 'Sat, 29 Mar',
    time: '10:00 AM IST',
    isLive: true,
    accent: colors.primary
  },
  {
    tag: 'REACT',
    title: 'Modern Frontend Mastery',
    desc: 'Deep dive into React 19 features and building scalable component architectures.',
    date: 'Sun, 30 Mar',
    time: '11:00 AM IST',
    isLive: false,
    accent: '#818CF8'
  },
  {
    tag: 'CAREER',
    title: 'Tech Career Navigator',
    desc: 'Plan your 90-day roadmap to landing a high-paying software engineering role.',
    date: 'Tue, 1 Apr',
    time: '6:00 PM IST',
    isLive: false,
    accent: '#EA580C'
  }
]

export default function Workshops() {
  const [isMobile, setIsMobile] = useState(false)

  React.useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1024)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  return (
    <section id="workshops" style={{
      background: colors.bgLight,
      width: '100%',
      padding: isMobile ? '40px 0' : '60px 0',
      position: 'relative',
      overflow: 'hidden',
      scrollMarginTop: '100px'
    }}>
      <div style={{ maxWidth: 1440, margin: '0 auto', padding: isMobile ? '0 24px' : `0 ${spacing.containerH}px` }}>

        {/* Header Section */}
        <div style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', justifyContent: 'space-between', alignItems: isMobile ? 'center' : 'flex-end', gap: 32, marginBottom: 40 }}>
          <div style={{ textAlign: isMobile ? 'center' : 'left' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <span style={{ ...typography.badge, ...gradientText('to right') }}>Learning Events</span>
              <div style={{ width: 40, height: 2, background: colors.primaryGrad, borderRadius: 2 }} />
            </div>
            <h2 style={{
              fontFamily: typography.fontSora, fontWeight: 800,
              fontSize: isMobile ? 32 : 54, lineHeight: '1.1',
              color: colors.textDark, margin: 0, letterSpacing: '-0.03em'
            }}>
              Join the live <br /> <span style={gradientText('to right')}>conversation.</span>
            </h2>
          </div>

          <p style={{
            fontSize: 18, color: colors.textMuted, maxWidth: 400,
            textAlign: isMobile ? 'center' : 'right', marginBottom: 10
          }}>
            Interactive sessions with industry leaders to give you the edge in today's competitive market.
          </p>
        </div>

        {/* Grid Layout */}
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: 32 }}>
          {workshops.map((w, i) => (
            <div key={i} className="card-interactive" style={{
              background: '#fff', borderRadius: 32, padding: 28,
              border: '1px solid rgba(0,0,0,0.05)', boxShadow: shadows.light,
              position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column'
            }}>
              {/* Badge & Meta */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                <div style={{
                  padding: '6px 12px', background: `${w.accent}10`, borderRadius: 10,
                  fontSize: 11, fontWeight: 800, color: w.accent, letterSpacing: 1
                }}>{w.tag}</div>

                {w.isLive && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    {/* Live Waveform (Variation 1 Themed) */}
                    <div style={{ display: 'flex', gap: 3, height: 14, alignItems: 'flex-end' }}>
                      {[0.4, 0.8, 0.5, 0.9, 0.6].map((h, j) => (
                        <div key={j} style={{
                          width: 2.5, height: '100%', background: colors.success,
                          borderRadius: 2, transform: `scaleY(${h})`,
                          animation: `waveform 1s ease-in-out ${j * 0.1}s infinite alternate`
                        }} />
                      ))}
                    </div>
                    <span style={{ fontSize: 10, fontWeight: 900, color: colors.success, letterSpacing: 1 }}>LIVE</span>
                  </div>
                )}
              </div>

              {/* Title & Desc */}
              <h3 style={{ fontSize: 24, fontWeight: 800, color: colors.textDark, marginBottom: 12, letterSpacing: '-0.02em', lineHeight: 1.3 }}>{w.title}</h3>

              <div style={{ display: 'flex', gap: 16, marginBottom: 16 }}>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: 9, fontWeight: 800, color: colors.textLight, letterSpacing: 0.5 }}>STATUS</span>
                  <span style={{ fontSize: 11, fontWeight: 800, color: w.isLive ? colors.success : colors.textMuted }}>{w.isLive ? 'ACTIVE' : 'UPCOMING'}</span>
                </div>
                <div style={{ width: 1, height: 24, background: '#F1F5F9' }} />
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: 9, fontWeight: 800, color: colors.textLight, letterSpacing: 0.5 }}>DURATION</span>
                  <span style={{ fontSize: 11, fontWeight: 800, color: colors.textDark }}>90 MINS</span>
                </div>
              </div>

              <p style={{ fontSize: 14, lineHeight: 1.5, color: colors.textMuted, marginBottom: 28, flex: 1 }}>{w.desc}</p>

              {/* Date & Action */}
              <div style={{ borderTop: `1px solid ${colors.border}`, paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                {w.isLive ? (
                  <div style={{
                    padding: '8px 16px', background: colors.primaryGrad, borderRadius: 10,
                    display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer',
                    boxShadow: shadows.blue
                  }} className="hover-scale">
                    <span style={{ fontSize: 12, fontWeight: 800, color: '#fff' }}>Reserve Slot</span>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14m-7-7 7 7-7 7" />
                    </svg>
                  </div>
                ) : (
                  <div style={{
                    padding: '8px 16px', background: colors.bgLight, borderRadius: 10,
                    display: 'flex', alignItems: 'center', gap: 8, border: '1px solid #F1F5F9'
                  }}>
                    <span style={{ fontSize: 11, fontWeight: 800, color: colors.textMuted }}>Coming Soon</span>
                  </div>
                )}

                <div style={{ textAlign: 'right' }}>
                  <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: colors.textDark }}>{w.date}</p>
                  <p style={{ margin: 0, fontSize: 10, color: colors.textMuted, fontWeight: 600 }}>{w.time}</p>
                </div>
              </div>

              {/* Decorative Accent */}
              <div style={{ position: 'absolute', bottom: -10, left: -10, width: 60, height: 60, background: w.accent, opacity: 0.05, filter: 'blur(30px)', borderRadius: '50%' }} />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.5); opacity: 0.5; }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes waveform {
          from { transform: scaleY(0.4); }
          to { transform: scaleY(1.2); }
        }
      `}</style>
    </section>
  )
}

