import React, { useState, useRef } from 'react'
import { spacing, colors, radius, shadows, typography, gradientText } from '../tokens'

import courseImg from '../assets/images/Rectangle.png'

const courses = [
  { title: 'Full-Stack Web Development Bootcamp', tag: 'Web Development', duration: '12 Weeks', lessons: '42 Lessons', live: true, price: '₹24,999' },
  { title: 'Advanced React & System Design', tag: 'Frontend', duration: '8 Weeks', lessons: '36 Lessons', live: true, price: '₹14,999' },
  { title: 'Backend Engineering with Node.js', tag: 'Backend', duration: '10 Weeks', lessons: '38 Lessons', live: false, price: '₹18,999' },
  { title: 'Mobile App Architecture (Flutter)', tag: 'Mobile', duration: '12 Weeks', lessons: '44 Lessons', live: true, price: '₹19,999' },
  { title: 'Cloud Infrastructure & DevOps', tag: 'Cloud', duration: '10 Weeks', lessons: '40 Lessons', live: true, price: '₹21,999' },
  { title: 'UI/UX Design Mastery', tag: 'Design', duration: '6 Weeks', lessons: '30 Lessons', live: false, price: '₹12,999' },
]

function CourseCard({ course }) {
  return (
    <div
      className="card-interactive"
      style={{
        width: 320, display: 'flex',
        flexDirection: 'column',
        height: '100%', flexShrink: 0,
        background: colors.bgWhite,
        borderRadius: 32,
        boxShadow: '0 20px 40px -10px rgba(0,0,0,0.06)',
        border: '1px solid rgba(0,0,0,0.05)',
        overflow: 'hidden',
        position: 'relative',
        scrollSnapAlign: 'start'
      }}
    >
      {/* Live Badge */}
      {course.live && (
        <div style={{
          position: 'absolute', top: 16, right: 16, zIndex: 10,
          background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(8px)',
          padding: '6px 14px', borderRadius: 20, display: 'flex', alignItems: 'center', gap: 8,
          boxShadow: shadows.light
        }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: colors.success, animation: 'pulse 1.5s infinite' }} />
          <span style={{ fontSize: 10, fontWeight: 800, color: colors.textDark, letterSpacing: 0.5 }}>LIVE COHORT</span>
        </div>
      )}

      {/* Image */}
      <div style={{ height: 180, position: 'relative', overflow: 'hidden' }}>
        <img src={courseImg} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 60, background: 'linear-gradient(to top, rgba(0,0,0,0.2), transparent)' }} />
      </div>

      <div style={{ padding: 28, display: 'flex', flexDirection: 'column', flex: 1 }}>
        <span style={{
          fontSize: 11, fontWeight: 700, color: colors.primary,
          textTransform: 'uppercase', letterSpacing: 1.2, marginBottom: 12
        }}>{course.tag}</span>

        <h3 style={{
          fontFamily: typography.fontSora, fontWeight: 800, fontSize: 18,
          lineHeight: '1.4', color: colors.textDark, marginBottom: 20, minHeight: 50
        }}>
          {course.title}
        </h3>

        <div style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
          {[course.duration, course.lessons].map(label => (
            <div key={label} style={{
              padding: '6px 12px', background: colors.bgLight, borderRadius: 10,
              display: 'flex', alignItems: 'center', gap: 6
            }}>
              <span style={{ fontSize: 13, color: colors.textMuted }}>{label}</span>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid #F1F5F9', paddingTop: 20 }}>
          <span style={{ fontSize: 20, fontWeight: 800, color: colors.textDark }}>{course.price}</span>
          <button className="hover-scale" style={{
            background: colors.primaryGrad, color: '#fff', border: 'none',
            padding: '10px 20px', borderRadius: 12, fontWeight: 700, fontSize: 14,
             cursor: 'pointer'
          }}>Join Now</button>
        </div>
      </div>
    </div>
  )
}

export default function Courses() {
  const [isMobile, setIsMobile] = useState(false)
  const scrollRef = useRef(null)

  React.useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1024)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  const scroll = (dir) => {
    if (!scrollRef.current) return
    const { scrollLeft, clientWidth } = scrollRef.current
    const offset = dir === 'right' ? clientWidth : -clientWidth
    scrollRef.current.scrollTo({ left: scrollLeft + offset, behavior: 'smooth' })
  }

  return (
    <section id="courses" style={{
      background: colors.bgWhite,
      padding: isMobile ? '40px 0' : '60px 0',
      position: 'relative'
    }}>
      <div style={{
        maxWidth: 1440,
        margin: '0 auto',
        paddingLeft: isMobile ? 24 : spacing.containerH,
        paddingRight: isMobile ? 24 : spacing.containerH
      }}>
        {/* Header with Navigation */}
        <div style={{ marginBottom: 40, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 24 }}>
           <div style={{ textAlign: isMobile ? 'center' : 'left', flex: 1 }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: isMobile ? 'center' : 'flex-start',
              gap: 12,
              marginBottom: 12
            }}>
              <span style={{ ...typography.badge, ...gradientText('to right') }}>TOP PROGRAMS</span>
              <div style={{ width: 40, height: 2, background: colors.primaryGrad, borderRadius: 2 }} />
            </div>
            <h2 style={{
              fontFamily: typography.fontSora,
              fontSize: isMobile ? 32 : 54,
              fontWeight: 800,
              lineHeight: '1.2',
              color: colors.textDark,
              margin: 0,
              letterSpacing: '-0.03em'
            }}>
              Master the Future. <br /> <span style={gradientText('to right')}>Built by Industry.</span>
            </h2>
          </div>

          {!isMobile && (
            <div style={{ display: 'flex', gap: 12, marginBottom: 8 }}>
               <button onClick={() => scroll('left')} className="hover-scale" style={{ 
                width: 56, height: 56, borderRadius: '50%', border: `1.5px solid ${colors.border}`, 
                background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' 
              }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={colors.textDark} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5m7-7-7 7 7 7"/></svg>
              </button>
              <button onClick={() => scroll('right')} className="hover-scale" style={{ 
                width: 56, height: 56, borderRadius: '50%', border: 'none', 
                background: colors.primaryGrad, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
                boxShadow: shadows.blue
              }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14m-7-7 7 7-7 7"/></svg>
              </button>
            </div>
          )}
        </div>

        {/* Horizontal Scroll Layout */}
        <div 
          ref={scrollRef}
          style={{
            display: 'flex',
            gap: 32,
            overflowX: 'auto',
            paddingBottom: 40,
            margin: '0 -24px',
            paddingLeft: 24,
            paddingRight: 24,
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            scrollSnapType: 'x mandatory'
          }}
        >
          {courses.map((c, i) => <CourseCard key={i} course={c} />)}
        </div>
      </div>

      <style>{`
        ::-webkit-scrollbar { display: none; }
        @keyframes pulse {
          0% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.5); opacity: 0.5; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </section>
  )
}
