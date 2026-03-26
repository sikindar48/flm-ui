import React, { useState } from 'react'
import { spacing, colors, radius, shadows, typography, gradientText } from '../tokens'

const faqsData = [
  { q: 'How much do the courses cost?', a: 'Our cohorts are priced between ₹4,999 – ₹24,999. We offer flexible EMI options and merit-based scholarships for qualifying builders.' },
  { q: 'What is the commitment required?', a: 'Expect 6-8 hours per week of high-velocity learning. This includes live builds, project sprints, and peer-to-peer code reviews.' },
  { q: 'Do you provide verified placements?', a: 'Yes. Our Career Pipeline includes direct referrals to FAANG, resume surgery, and mock interviews with senior industry engineers.' },
  { q: 'What if I miss a live session?', a: 'Every session is recorded in 4K and uploaded to your dashboard within 2 hours. 24/7 mentor bots are also available for catch-up.' },
  { q: 'How is Frontlines different from YouTube?', a: 'Frontlines is structured, verified, and outcome-driven. You get a direct roadmap, real-world enterprise projects, and a network of peers and mentors from top tech companies.' },
]

export default function FAQ() {
  const [open, setOpen] = useState(0)
  const [isMobile, setIsMobile] = useState(false)

  React.useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1024)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  return (
    <section id="faq" style={{ 
      background: colors.bgWhite, 
      width: '100%', 
      padding: isMobile ? '40px 0' : '80px 0', 
      position: 'relative',
      overflow: 'hidden',
      borderTop: `1px solid ${colors.border}`,
      scrollMarginTop: '100px'
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: `0 ${spacing.containerH}px` }}>
        
        {/* Header Section: Reduced Scale */}
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
           <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <span style={{ ...typography.badge, ...gradientText('to right') }}>Resources & FAQ</span>
              <div style={{ width: 30, height: 2, background: colors.primaryGrad, borderRadius: 2 }} />
           </div>
           <h2 style={{
              fontFamily: typography.fontSora, fontWeight: 800, 
              fontSize: isMobile ? 32 : 48, lineHeight: '1.2',
              color: colors.textDark, margin: '0 0 16px 0', letterSpacing: '-0.03em'
           }}>
             Got questions? <span style={gradientText('to right')}>Answers here.</span>
           </h2>
           <p style={{ fontSize: 17, color: colors.textMuted, maxWidth: 540, margin: '0 auto', lineHeight: 1.6 }}>
             Everything you need to know about our high-fidelity tech cohorts and career pipeline.
           </p>
        </div>

        {/* Narrative Reveal Grid: More Compact */}
        <div style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', gap: 40 }}>
            
            {/* Left Nav: Sequential Questions */}
            <div style={{ flex: 1.2, display: 'flex', flexDirection: 'column', gap: 8 }}>
               {faqsData.map((faq, i) => (
                 <div 
                   key={i}
                   onClick={() => setOpen(i)}
                   className="card-interactive"
                   style={{
                     padding: '16px 24px',
                     borderRadius: 16,
                     background: open === i ? '#fff' : 'rgba(0,0,0,0.02)',
                     border: `1px solid ${open === i ? colors.primary : 'transparent'}`,
                     boxShadow: open === i ? shadows.light : 'none',
                     display: 'flex', alignItems: 'center', gap: 16,
                     cursor: 'pointer', transition: 'all 0.2s ease'
                   }}
                 >
                    <span style={{ 
                       fontSize: 13, fontWeight: 900, color: open === i ? colors.primary : colors.textLight,
                       width: 28, height: 28, borderRadius: 8, background: open === i ? `${colors.primary}08` : 'transparent',
                       display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>{String(i + 1).padStart(2, '0')}</span>
                    <h4 style={{ 
                       fontSize: 16, fontWeight: 700, color: colors.textDark, 
                       margin: 0, letterSpacing: '-0.01em', opacity: open === i ? 1 : 0.8 
                    }}>{faq.q}</h4>
                 </div>
               ))}
            </div>

            {/* Right: Active Narrative Content (Dashboard) */}
            <div style={{ flex: 1.8 }}>
               <div style={{ 
                 background: '#fff', 
                 padding: isMobile ? 28 : 48, 
                 borderRadius: 32, 
                 border: '1px solid rgba(0,0,0,0.03)',
                 boxShadow: '0 25px 50px -12px rgba(0,0,0,0.06)',
                 position: 'relative', overflow: 'hidden', minHeight: isMobile ? 240 : 320,
                 display: 'flex', flexDirection: 'column', justifyContent: 'center'
               }}>
                  <div key={open} className="fadeInUp">
                     <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
                        <span style={{ width: 30, height: 2, background: colors.primaryGrad, borderRadius: 1 }} />
                        <span style={{ fontSize: 12, fontWeight: 800, color: colors.primary, textTransform: 'uppercase', letterSpacing: 1 }}>Insight</span>
                     </div>
                     <h3 style={{ fontSize: isMobile ? 24 : 32, fontWeight: 800, color: colors.textDark, marginBottom: 16, letterSpacing: '-0.02em', lineHeight: 1.2 }}>{faqsData[open].q}</h3>
                     <p style={{ fontSize: isMobile ? 16 : 18, color: colors.textMuted, lineHeight: 1.6, margin: 0, fontWeight: 500 }}>
                        {faqsData[open].a}
                     </p>
                  </div>
               </div>
            </div>

         </div>
      </div>
      
      <style>{`
        .fadeInUp { animation: fadeInUp 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  )
}
