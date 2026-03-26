import React, { useState } from 'react'
import { spacing, colors, radius, shadows, typography, gradientText } from '../tokens'

import linkedin from '../assets/icons/Linkedin.svg'
import youtube from '../assets/icons/Youtube.svg'
import mail from '../assets/icons/Mail.svg'
import whatsapp from '../assets/icons/ic_baseline-whatsapp.svg'
import logoBlue from '../assets/icons/Logo-Blue.svg'
import logoPurple from '../assets/icons/Logo-Purple.svg'
import logoYellow from '../assets/icons/Logo-Yellow.svg'
import { useTheme } from '../ThemeProvider'

const FooterHeader = ({ label }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
    <div style={{ width: 6, height: 6, borderRadius: '50%', background: colors.primary, boxShadow: `0 0 10px ${colors.primary}` }} />
    <h4 style={{ ...typography.mini, color: '#fff', margin: 0 }}>{label}</h4>
  </div>
)

const FooterLink = ({ label }) => (
  <p
    style={{
      fontSize: 14, color: 'rgba(255,255,255,0.4)', marginBottom: 12, cursor: 'pointer',
      transition: 'all 0.3s ease', fontWeight: 500, display: 'flex', alignItems: 'center', gap: 8
    }}
    className="footer-link-glow"
  >
    <span style={{ width: 4, height: 4, borderRadius: '50%', background: 'rgba(255,255,255,0.1)', transition: '0.3s' }} className="link-dot" />
    {label}
  </p>
)

export default function Footer() {
  const { theme } = useTheme()
  const [isMobile, setIsMobile] = useState(false)

  const getLogo = () => {
    switch (theme) {
      case 'purple': return logoPurple;
      case 'rose': return logoPurple;
      case 'alternate': return logoYellow;
      default: return logoBlue;
    }
  }

  React.useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1024)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  return (
    <footer style={{
      background: '#05050A',
      padding: isMobile ? '60px 24px 40px 24px' : '100px 0 60px 0',
      position: 'relative',
      overflow: 'hidden',
      borderTop: `2px solid ${colors.primary}20`
    }}>
      {/* Narrative Ambient Glow */}
      <div style={{ position: 'absolute', top: -150, left: '50%', transform: 'translateX(-50%)', width: '80%', height: 300, background: `radial-gradient(ellipse at center, ${colors.primary}15 0%, transparent 70%)`, filter: 'blur(100px)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: 1440, margin: '0 auto', padding: `0 ${spacing.containerH}px`, position: 'relative', zIndex: 1 }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : 'repeat(12, 1fr)',
          gap: isMobile ? 40 : 60,
          marginBottom: 60
        }}>

          {/* Brand Terminal */}
          <div style={{ gridArea: isMobile ? 'auto' : '1 / 1 / 1 / 5' }}>
            <img src={getLogo()} alt="Frontlines" style={{ height: 36, marginBottom: 24 }} />
            <p style={{
              ...typography.bodySm, color: 'rgba(255,255,255,0.5)',
              maxWidth: 340, marginBottom: 32
            }}>
              Bridging the gap between classroom theory and industry-grade engineering mastery. Master the tech that matters.
            </p>
            <div style={{ display: 'flex', gap: 12 }}>
              {[
                { src: linkedin, color: '#0A66C2' },
                { src: youtube, color: '#FF0000' },
                { src: mail, color: colors.primary },
                { src: whatsapp, color: '#25D366' }
              ].map((s, i) => (
                <div key={i} className="social-pill-glow" style={{
                  width: 40, height: 40, background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
                  transition: '0.3s'
                }}>
                  <img src={s.src} alt="" style={{ width: 16, height: 16, filter: 'brightness(0) invert(1)', opacity: 0.4 }} />
                </div>
              ))}
            </div>
          </div>

          {/* Links Grid: High-Fidelity Modules */}
          <div style={{
            gridArea: isMobile ? 'auto' : '1 / 5 / 1 / 13',
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)',
            gap: 24
          }}>
            {[
              { tag: 'Programs', links: ['Full-Stack Web', 'React Mastery', 'Node.js Backend', 'Mobile App'] },
              { tag: 'Events', links: ['Holi Offers', 'Workshops', 'Hackathons', 'Discord Hub'] },
              { tag: 'Company', links: ['About Stories', 'Scholarships', 'Mentors', 'Referrals'] }
            ].map((col, idx) => (
              <div key={idx} style={{
                background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.04)',
                borderRadius: 24, padding: '24px 32px'
              }}>
                <FooterHeader label={col.tag} />
                {col.links.map(l => <FooterLink key={l} label={l} />)}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Horizontal Bar: Premium Neon Accent */}
        <div style={{
          borderTop: `1px solid rgba(255,255,255,0.06)`, paddingTop: 40,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center'
        }}>
          <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
            <p style={{ ...typography.mini, color: 'rgba(255,255,255,0.2)' }}>© 2026 FRONTLINES EDUTECH.</p>
            <div style={{ height: 16, width: 1, background: 'rgba(255,255,255,0.05)' }} />
          </div>
          <div style={{ display: 'flex', gap: 32 }}>
            <p style={{ ...typography.mini, ...gradientText('to right'), fontWeight: 900 }}>Registered in India</p>
          </div>
        </div>
      </div>

      <style>{`
        .footer-link-glow:hover { color: ${colors.primary} !important; text-shadow: 0 0 10px ${colors.primary}40; transform: translateX(4px); }
        .footer-link-glow:hover .link-dot { background: ${colors.primary} !important; box-shadow: 0 0 8px ${colors.primary}; }
        .social-pill-glow:hover { background: ${colors.primary}10 !important; border-color: ${colors.primary}40 !important; }
        .social-pill-glow:hover img { opacity: 1 !important; transform: scale(1.1); }
      `}</style>
    </footer>
  )
}
