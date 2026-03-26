import React, { useState } from 'react'
import { colors, radius, typography, spacing, gradientText, shadows } from '../tokens'

import avatar1 from '../assets/images/Rectangle 4187.png'
import avatar2 from '../assets/images/Rectangle 4187-1.png'
import avatar3 from '../assets/images/Rectangle 4187-2.png'
import avatar4 from '../assets/images/Rectangle 4187-3.png'

const testimonials = [
  { img: avatar2, name: 'Adhithya Raju', role: 'SDE @ Wipro', quote: 'The structured curriculum made all the difference. Career-defining role in 12 weeks.', hike: '60% Hike' },
  { img: avatar3, name: 'Sruthi Mahima', role: 'Frontend @ Amazon', quote: 'Dream role secured in 90 days. Unmatched support.', hike: 'Hired' },
  { img: avatar1, name: 'Siddharth Rao', role: 'Dev @ Google', quote: 'Best investment. Mentorship that actually stays with you.', hike: 'Top Tier' },
  { img: avatar4, name: 'Laya Lakshmi', role: 'Backend @ MS', quote: 'Projects built here are the highlight of my portfolio.', hike: '40% Growth' },
  { img: avatar2, name: 'Rahul K.', role: 'Fullstack Dev', quote: 'From non-tech to a developer role. This path works.', hike: 'Success' },
  { img: avatar1, name: 'Amit S.', role: 'Product Spec', quote: 'Excellent curriculum and real-time project experience.', hike: 'Placed' },
]

export default function Testimonials() {
  const [isMobile, setIsMobile] = useState(false)
  
  React.useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1024)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  const Row = ({ reverse = false, list }) => (
    <div style={{
      display: 'flex',
      width: 'max-content',
      animation: `${reverse ? 'marqueeRev' : 'marquee'} 40s linear infinite`,
      gap: 24,
      padding: '12px 0'
    }}>
      {[...list, ...list].map((t, i) => (
        <div key={i} className="card-interactive" style={{
          width: 380, background: '#fff', borderRadius: 24, padding: 32,
          border: '1px solid rgba(0,0,0,0.05)', boxShadow: shadows.light,
          display: 'flex', flexDirection: 'column', gap: 16
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <img src={t.img} alt="" style={{ width: 44, height: 44, borderRadius: 12, objectFit: 'cover' }} />
              <div>
                <h5 style={{ margin: 0, fontSize: 15, fontWeight: 800 }}>{t.name}</h5>
                <p style={{ margin: 0, fontSize: 11, color: colors.textMuted, fontWeight: 600 }}>{t.role}</p>
              </div>
            </div>
            <div style={{ 
              padding: '4px 10px', background: `${colors.primary}10`, borderRadius: 8,
              fontSize: 10, fontWeight: 800, color: colors.primary
            }}>{t.hike}</div>
          </div>
          <p style={{ fontSize: 14, lineHeight: 1.6, color: colors.textDark, margin: 0, fontWeight: 500 }}>
            “{t.quote}”
          </p>
          <div style={{ display: 'flex', gap: 2 }}>
            {'★★★★★'.split('').map((s, j) => <span key={j} style={{ color: '#FBC814', fontSize: 14 }}>{s}</span>)}
          </div>
        </div>
      ))}
    </div>
  )

  return (
    <section id="testimonials" style={{ 
      background: colors.bgLight, 
      padding: isMobile ? '40px 0' : '60px 0',
      position: 'relative',
      overflow: 'hidden',
      scrollMarginTop: '100px'
    }}>
      <div style={{ maxWidth: 1440, margin: '0 auto', padding: '0 24px', textAlign: 'center', marginBottom: 40 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 12 }}>
          <span style={{ ...typography.badge, ...gradientText('to right') }}>Success Feed</span>
          <div style={{ width: 40, height: 2, background: colors.primaryGrad, borderRadius: 2 }} />
        </div>
        <h2 style={{ 
          fontFamily: typography.fontSora, fontSize: isMobile ? 32 : 54, fontWeight: 800, 
          color: colors.textDark, margin: 0, letterSpacing: '-0.03em' 
        }}>
          Real stories, <span style={gradientText('to right')}>high velocity.</span>
        </h2>
      </div>

      {/* Infinite Marquee Container */}
      <div style={{ position: 'relative' }}>
         {/* Fade Edges */}
        <div style={{ 
          position: 'absolute', top: 0, left: 0, bottom: 0, width: 200, 
          background: `linear-gradient(to right, ${colors.bgLight}, transparent)`, zIndex: 2, pointerEvents: 'none' 
        }} />
        <div style={{ 
          position: 'absolute', top: 0, right: 0, bottom: 0, width: 200, 
          background: `linear-gradient(to left, ${colors.bgLight}, transparent)`, zIndex: 2, pointerEvents: 'none' 
        }} />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <Row list={testimonials} />
          <Row reverse list={testimonials} />
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(calc(-380px * ${testimonials.length} - 24px * ${testimonials.length})); }
        }
        @keyframes marqueeRev {
          0% { transform: translateX(calc(-380px * ${testimonials.length} - 24px * ${testimonials.length})); }
          100% { transform: translateX(0); }
        }
      `}</style>
    </section>
  )
}
