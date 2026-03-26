import React, { useState, useEffect } from 'react'
import { colors, radius, typography, spacing, shadows, gradientText } from '../tokens'

function Countdown() {
  const [t, setT] = useState({ d: 2, h: 14, m: 38, s: 55 })
  useEffect(() => {
    const id = setInterval(() => setT(p => {
      let { d, h, m, s } = p
      s--; if (s < 0) { s = 59; m-- }
      if (m < 0) { m = 59; h-- }
      if (h < 0) { h = 23; d-- }
      return d < 0 ? p : { d, h, m, s }
    }), 1000)
    return () => clearInterval(id)
  }, [])
  const p = n => String(n).padStart(2, '0')
  return (
    <div style={{ display: 'flex', gap: 12 }}>
      {[
        { l: 'days', v: p(t.d) },
        { l: 'hrs', v: p(t.h) },
        { l: 'mins', v: p(t.m) },
        { l: 'secs', v: p(t.s) }
      ].map((v, i) => (
        <div key={i} style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 22, fontWeight: 900, color: colors.textDark, letterSpacing: '-0.02em', minWidth: 32 }}>{v.v}</div>
          <div style={{ fontSize: 9, fontWeight: 800, color: colors.textLight, textTransform: 'uppercase', letterSpacing: 0.5 }}>{v.l}</div>
        </div>
      ))}
    </div>
  )
}

export default function Hackathons() {
  const [isMobile, setIsMobile] = useState(false)
  
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1024)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  return (
    <section id="hackathons" style={{ 
      background: '#F8FAFC', 
      width: '100%', 
      padding: isMobile ? '40px 0' : '60px 0', 
      position: 'relative', 
      overflow: 'hidden',
      borderTop: `1px solid rgba(0,0,0,0.05)`,
      scrollMarginTop: '100px'
    }}>
      <div style={{ maxWidth: 1440, margin: '0 auto', padding: isMobile ? '0 24px' : `0 ${spacing.containerH}px` }}>
        
        {/* Header Section: Minimalist */}
        <div style={{ marginBottom: 40 }}>
           <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                <span style={{ ...typography.badge, ...gradientText('to right') }}>Professional Arena</span>
              <div style={{ width: 30, height: 1.5, background: 'rgba(0,0,0,0.1)', borderRadius: 2 }} />
           </div>
           <h2 style={{
              fontFamily: typography.fontSora, fontWeight: 700, 
              fontSize: isMobile ? 32 : 40, lineHeight: '1.2',
              color: colors.textDark, margin: 0, letterSpacing: '-0.02em'
           }}>
             Build at scale. <span style={gradientText('to right')}>Compete with intent.</span>
           </h2>
        </div>

        {/* Pro-Arena Dashboard Grid: More Compact */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: isMobile ? '1fr' : 'repeat(12, 1fr)', 
          gap: 24,
          alignItems: 'start'
        }}>
           
           {/* LEFT: Core Challenge Dashboard */}
           <div style={{
              gridColumn: isMobile ? 'auto' : 'span 8',
              background: '#fff', borderRadius: 24, padding: isMobile ? 24 : 40,
              border: '1px solid rgba(0,0,0,0.05)', 
              boxShadow: '0 20px 40px -10px rgba(0,0,0,0.04)',
              position: 'relative', overflow: 'hidden'
           }}>
              {/* Contextual Banner */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32, borderBottom: '1px solid #F1F5F9', paddingBottom: 24 }}>
                 <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 8, height: 8, background: '#EA580C', borderRadius: '50%', animation: 'pulse 1.5s infinite shadow-glow' }} />
                    <span style={{ fontSize: 11, fontWeight: 800, color: '#EA580C', textTransform: 'uppercase', letterSpacing: 1 }}>Live Competition</span>
                 </div>
                 <Countdown />
              </div>
              
              <div style={{ marginBottom: 40 }}>
                 <h3 style={{ fontSize: isMobile ? 24 : 32, fontWeight: 700, color: colors.textDark, marginBottom: 16, letterSpacing: '-0.02em', lineHeight: 1.2 }}>
                    Java Full-Stack <br /> 48h Engineering Sprint
                 </h3>
                 <p style={{ fontSize: 16, color: colors.textMuted, maxWidth: 600, lineHeight: 1.6, fontWeight: 500 }}>
                    Architect a scalable microservices cluster and deploy using modern CI/CD patterns to win direct referrals from our unicorn hiring partners.
                 </p>
              </div>

              {/* Functional Action Bar */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 32, alignItems: 'center', background: '#F8FAFC', borderRadius: 20, padding: '20px 28px' }}>
                 {[
                   { label: 'POOL PRIZE', val: '₹50,000' },
                   { label: 'INVITES', val: 'OPEN' },
                   { label: 'MODE', val: 'REMOTE' },
                 ].map(s => (
                   <div key={s.label}>
                     <p style={{ margin: '0 0 2px 0', fontSize: 9, fontWeight: 800, color: colors.textLight, textTransform: 'uppercase', letterSpacing: 0.8 }}>{s.label}</p>
                     <p style={{ margin: 0, fontSize: 16, fontWeight: 700, color: colors.textDark }}>{s.val}</p>
                   </div>
                 ))}
                 <button className="hover-scale" style={{
                   marginLeft: isMobile ? '0' : 'auto', padding: '14px 32px', borderRadius: 12,
                   background: colors.primaryGrad, color: '#fff', border: 'none', fontWeight: 800, fontSize: 13,
                   cursor: 'pointer', boxShadow: shadows.blue, letterSpacing: 1, textTransform: 'uppercase'
                 }}>JOIN TOURNAMENT</button>
              </div>
           </div>

           {/* RIGHT: Live Data & Advantage Columns */}
           <div style={{ gridColumn: isMobile ? 'auto' : 'span 4', display: 'flex', flexDirection: 'column', gap: 24 }}>
              
              {/* Leaderboard Card: Dashboard Style */}
              <div style={{ background: '#fff', borderRadius: 24, padding: 24, border: '1px solid rgba(0,0,0,0.05)', boxShadow: '0 15px 30px -8px rgba(0,0,0,0.03)' }}>
                 <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                    <h4 style={{ fontSize: 12, fontWeight: 800, color: colors.textDark, textTransform: 'uppercase', letterSpacing: 1 }}>Active Rankings</h4>
                    <span style={{ fontSize: 10, fontWeight: 800, color: colors.primary }}>LIVE</span>
                 </div>
                 <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {[
                      { r: '01', n: 'Arjun S.', p: '2,840', up: true },
                      { r: '02', n: 'Priya V.', p: '2,610', up: true },
                      { r: '03', n: 'Ravi T.', p: '2,450', up: false },
                    ].map(u => (
                      <div key={u.r} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 14px', borderRadius: 12, background: '#F8FAFC' }}>
                         <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                            <span style={{ fontSize: 11, fontWeight: 800, color: colors.textDark }}>{u.r}</span>
                            <span style={{ fontSize: 13, fontWeight: 600, color: colors.textDark }}>{u.n}</span>
                         </div>
                         <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                            <span style={{ fontSize: 11, fontWeight: 700, color: colors.textMuted }}>{u.p}</span>
                            <span style={{ fontSize: 7 }}>{u.up ? '▲' : '▼'}</span>
                         </div>
                      </div>
                    ))}
                 </div>
              </div>

              {/* Benefit Card: Feature Style */}
              <div style={{ background: colors.primaryGrad, borderRadius: 24, padding: 28, color: '#fff' }}>
                 <div style={{ width: 40, height: 40, borderRadius: 12, background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, marginBottom: 16 }}>🏆</div>
                 <h4 style={{ fontSize: 18, fontWeight: 800, margin: '0 0 10px 0', letterSpacing: '-0.01em' }}>Career Accelerator</h4>
                 <p style={{ fontSize: 13, lineHeight: 1.5, margin: 0, fontWeight: 500, opacity: 0.9 }}>
                    Top performers bypass screening for direct interviews with our unicorn hiring partners.
                 </p>
              </div>

           </div>

        </div>
      </div>
      
      <style>{`
        @keyframes shadow-glow {
          0% { box-shadow: 0 0 0 0 rgba(234,89,12,0.4); }
          70% { box-shadow: 0 0 0 10px rgba(234,89,12,0); }
          100% { box-shadow: 0 0 0 0 rgba(234,89,12,0); }
        }
      `}</style>
    </section>
  )
}
