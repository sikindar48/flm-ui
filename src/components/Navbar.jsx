import React, { useState, useEffect } from 'react'
import { spacing, colors, radius, shadows, typography, gradientText } from '../tokens'
import { useTheme } from '../ThemeProvider'

import logoBlue from '../assets/icons/Logo-Blue.svg'
import logoPurple from '../assets/icons/Logo-Purple.svg'
import logoYellow from '../assets/icons/Logo-Yellow.svg'

const NavLink = ({ label, active, href = "#" }) => {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <a
      href={href}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        position: 'relative',
        fontFamily: typography.fontOnest,
        fontWeight: 700,
        fontSize: 14,
        color: active ? colors.primary : (isHovered ? colors.primary : colors.textDark),
        textDecoration: 'none',
        transition: 'all 0.3s ease',
        padding: '8px 4px'
      }}
    >
      {label}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: '50%',
        transform: 'translateX(-50%)',
        width: (active || isHovered) ? '100%' : 0,
        height: 2,
        background: colors.primaryGrad,
        borderRadius: 2,
        transition: 'width 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        opacity: (active || isHovered) ? 1 : 0
      }} />
    </a>
  )
}

export default function Navbar() {
  const { theme, toggleTheme, showMagicRings, toggleMagicRings } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const getLogo = () => {
    switch (theme) {
      case 'purple': return logoPurple;
      case 'rose': return logoPurple;
      case 'alternate': return logoYellow;
      default: return logoBlue;
    }
  }

  useEffect(() => {
    const fn = () => {
      // Use requestAnimationFrame for smoother scroll state management
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 60)
      })
    }
    const check = () => setIsMobile(window.innerWidth < 1024)
    window.addEventListener('scroll', fn, { passive: true })
    window.addEventListener('resize', check)
    check()
    return () => {
      window.removeEventListener('scroll', fn)
      window.removeEventListener('resize', check)
    }
  }, [])

  return (
    <>
      <div style={{
        position: 'fixed',
        top: scrolled ? 12 : 0,
        left: 0, right: 0,
        zIndex: 1000,
        transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
        padding: isMobile ? '0 16px' : `0 ${spacing.containerH}px`,
        pointerEvents: 'none',
        willChange: 'top, transform'
      }}>
        <nav style={{
          margin: '0 auto',
          maxWidth: 1440,
          height: scrolled ? 68 : 96,
          background: scrolled ? 'rgba(255, 255, 255, 0.85)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'blur(0px)',
          WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'blur(0px)',
          borderRadius: scrolled ? 50 : 0,
          border: scrolled ? '1px solid rgba(255, 255, 255, 0.4)' : '1px solid transparent',
          boxShadow: scrolled ? '0 25px 50px -12px rgba(0,0,0,0.1)' : 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: isMobile ? '0 20px' : '0 40px',
          transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
          pointerEvents: 'auto',
          willChange: 'background-color, height, backdrop-filter'
        }}>
          {/* Logo Section */}
          <div style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
            <img src={getLogo()} alt="Frontlines" style={{
              height: scrolled ? 32 : 38,
              transition: 'height 0.3s ease'
            }} />
          </div>

          {/* Desktop Links */}
          {!isMobile && (
            <div style={{
              display: 'flex', gap: 24, alignItems: 'center',
              padding: '6px 20px', background: scrolled ? 'rgba(0,0,0,0.03)' : 'transparent',
              borderRadius: 50, transition: '0.3s'
            }}>
              {[
                { label: 'HOME', id: 'home' },
                { label: 'COURSES', id: 'courses' },
                { label: 'WORKSHOPS', id: 'workshops' },
                { label: 'HACKATHONS', id: 'hackathons' },
              ].map(link => (
                <NavLink key={link.id} label={link.label} href={`#${link.id}`} />
              ))}
              
              {/* EXPLORE MEGA MENU */}
              <div 
                className="explore-trigger"
                style={{ position: 'relative', cursor: 'pointer', padding: '8px 4px' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ 
                    fontFamily: typography.fontOnest, fontWeight: 700, fontSize: 14, 
                    color: colors.textDark, transition: '0.3s' 
                  }}>EXPLORE</span>
                  <svg className="chevron-icon" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={colors.textDark} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ transition: '0.3s' }}>
                    <path d="m6 9 6 6 6-6"/>
                  </svg>
                </div>
                
                {/* VERTICAL DROPDOWN BOX */}
                <div className="mega-menu" style={{
                  position: 'absolute', top: '100%', left: '50%', transform: 'translateX(-50%) translateY(20px)',
                  width: 220, padding: 8, background: 'rgba(255, 255, 255, 0.98)',
                  backdropFilter: 'blur(30px)', border: '1px solid rgba(0,0,0,0.06)', borderRadius: 20,
                  boxShadow: '0 30px 60px -12px rgba(0,0,0,0.12)', opacity: 0, visibility: 'hidden',
                  transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)', zIndex: 1000
                }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {[
                      { 
                        label: 'Success Feed', 
                        icon: <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />, 
                        href: '#testimonials' 
                      },
                      { 
                        label: 'Why Frontlines', 
                        icon: <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />, 
                        href: '#values' 
                      },
                      { 
                        label: 'Knowledge FAQ', 
                        icon: <g><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3m0 4h.01"/></g>, 
                        href: '#faq' 
                      },
                      { 
                        label: 'Our Story', 
                        icon: <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2m8-10a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" />, 
                        href: '#about' 
                      }
                    ].map((item, idx) => (
                      <a key={idx} href={item.href} style={{ 
                        textDecoration: 'none', padding: '12px 16px', borderRadius: 12, transition: '0.2s',
                        display: 'flex', alignItems: 'center', gap: 12
                      }} className="mega-item">
                        <div style={{ 
                           width: 28, height: 28, borderRadius: 8, background: colors.primaryGrad + '08', 
                           display: 'flex', alignItems: 'center', justifyContent: 'center' 
                        }}>
                          <svg className="mega-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(0,0,0,0.3)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ transition: '0.3s' }}>
                            {item.icon}
                          </svg>
                        </div>
                        <span style={{ fontSize: 13, fontWeight: 700, color: colors.textDark }}>{item.label}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Action Group */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {/* MAGIC RINGS TOGGLE */}
            <button 
              onClick={toggleMagicRings} 
              className="hover-scale" 
              title={showMagicRings ? "Disable Background Animation" : "Enable Background Animation"}
              style={{
                width: 44, height: 44, borderRadius: 14, background: '#fff',
                border: `1.5px solid ${showMagicRings ? colors.primary : colors.border}`, 
                display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
                transition: '0.3s'
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill={showMagicRings ? colors.primary : "none"} stroke={showMagicRings ? colors.primary : colors.textDark} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            </button>

            <button onClick={toggleTheme} className="hover-scale" style={{
              width: 44, height: 44, borderRadius: 14, background: '#fff',
              border: `1.5px solid ${colors.border}`, display: 'flex',
              alignItems: 'center', justifyContent: 'center', cursor: 'pointer'
            }}>
              {theme === 'light' ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={colors.textDark} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" /></svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={colors.textDark} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" /></svg>
              )}
            </button>

            {!isMobile && (
              <button
                className="hover-scale"
                style={{
                  padding: '12px 28px',
                  background: colors.primaryGrad,
                  borderRadius: 16,
                  fontFamily: typography.fontOnest, fontWeight: 800,
                  fontSize: 14, color: '#fff',
                  border: 'none',
                  boxShadow: shadows.blue,
                  cursor: 'pointer'
                }}
              >
                JOIN COHORT
              </button>
            )}

            {isMobile && (
              <button onClick={() => setMenuOpen(!menuOpen)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 10 }}>
                <div style={{ width: 24, height: 2, background: colors.textDark, marginBottom: 6, borderRadius: 1 }} />
                <div style={{ width: 18, height: 2, background: colors.textDark, borderRadius: 1 }} />
              </button>
            )}
          </div>
        </nav>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobile && menuOpen && (
        <div style={{
          position: 'fixed', inset: 0, background: '#fff', zIndex: 2000,
          padding: '100px 40px', display: 'flex', flexDirection: 'column', gap: 40
        }}>
          <button onClick={() => setMenuOpen(false)} style={{ position: 'absolute', top: 32, right: 32, background: 'none', border: 'none', fontSize: 24 }}>✕</button>
          {[
            { label: 'HOME', id: 'home' },
            { label: 'COURSES', id: 'courses' },
            { label: 'WORKSHOPS', id: 'workshops' },
            { label: 'HACKATHONS', id: 'hackathons' },
            { label: 'ABOUT', id: 'about' },
          ].map(item => (
            <a key={item.id} onClick={() => setMenuOpen(false)} href={`#${item.id}`} style={{ fontSize: 32, fontWeight: 800, color: colors.textDark, textDecoration: 'none' }}>{item.label}</a>
          ))}
          <button style={{
            marginTop: 'auto', padding: '20px', borderRadius: 20, background: colors.primaryGrad, color: '#fff', fontWeight: 800, border: 'none'
          }}>SIGN UP NOW</button>
        </div>
      )}

      <style>{`
        html { scroll-behavior: smooth; }
        .explore-trigger:hover .mega-menu { 
          opacity: 1 !important; 
          visibility: visible !important; 
          transform: translateX(-50%) translateY(10px) !important; 
        }
        .explore-trigger:hover .chevron-icon { transform: rotate(180deg); color: ${colors.primary}; }
        .explore-trigger:hover .explore-trigger-label { color: ${colors.primary} !important; }
        
        .mega-item:hover { background: rgba(0,0,0,0.02); transform: translateY(-2px); }
        .mega-item:hover span { color: ${colors.primary} !important; }
        .mega-item:hover .mega-icon { stroke: ${colors.primary} !important; }
      `}</style>
    </>
  )
}
