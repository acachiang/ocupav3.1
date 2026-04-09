import { Instagram, Facebook, Twitter, Music } from 'lucide-react'
import { FOOTER_LINKS, SOCIAL_LINKS, SITE_META } from '@/lib/constants'

const SOCIAL_ICONS: Record<string, React.ReactNode> = {
  Instagram:   <Instagram size={18} />,
  Facebook:    <Facebook size={18} />,
  'X (Twitter)': <Twitter size={18} />,
  TikTok:      <Music size={18} />,
}

export default function Footer() {
  return (
    <footer
      id="contacto"
      className="bg-brand-black text-white rounded-t-[2.5rem] mt-0 overflow-hidden"
    >
      {/* Top band */}
      <div className="h-1 w-full bg-brand-red" />

      <div className="max-w-7xl mx-auto px-5 md:px-8 py-16 md:py-20">

        {/* Brand row */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-12 mb-16">

          {/* Left: Brand */}
          <div className="max-w-xs">
            <span
              className="text-3xl font-black text-white tracking-tighter block mb-4"
              style={{ letterSpacing: '-0.04em' }}
            >
              OC<span className="text-brand-red">U</span>PA
            </span>
            <p className="text-brand-gray-400 text-sm leading-relaxed mb-6">
              Mejores ciudadanos, mejores gobiernos. Organización ciudadana activa en Mexicali, B.C.
            </p>
            {/* System status */}
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
              </span>
              <span className="text-xs text-brand-gray-400 font-medium tracking-wide">
                Sistema operativo
              </span>
            </div>
          </div>

          {/* Right: Link columns */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
            {Object.entries(FOOTER_LINKS).map(([category, links]) => (
              <div key={category}>
                <h4 className="text-xs font-bold text-brand-gray-500 tracking-widest uppercase mb-4">
                  {category}
                </h4>
                <ul className="flex flex-col gap-2.5">
                  {links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        className="text-sm text-brand-gray-400 hover:text-white transition-colors duration-200"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-brand-gray-800 mb-8" />

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">

          {/* Social */}
          <div className="flex items-center gap-3">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.platform}
                href={social.href}
                aria-label={social.platform}
                className="
                  w-9 h-9 rounded-full border border-brand-gray-700
                  flex items-center justify-center text-brand-gray-400
                  hover:border-brand-red hover:text-brand-red
                  transition-all duration-200
                "
              >
                {SOCIAL_ICONS[social.platform]}
              </a>
            ))}
          </div>

          {/* Legal */}
          <div className="flex items-center gap-4 text-xs text-brand-gray-500">
            <a href="#privacidad" className="hover:text-brand-gray-300 transition-colors">
              Aviso de Privacidad
            </a>
            <span>·</span>
            <a href="#terminos" className="hover:text-brand-gray-300 transition-colors">
              Términos y Condiciones
            </a>
          </div>

          {/* Copyright */}
          <p className="text-xs text-brand-gray-600">
            © {new Date().getFullYear()} {SITE_META.brand}. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
