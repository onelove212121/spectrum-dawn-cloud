import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const NAV_LINKS = [
  { label: 'Privacy', to: '/privacy' },
  { label: 'Terms', to: '/terms' },
  { label: 'Help', to: '/help' },
];

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="fixed bottom-0 left-0 right-0 z-10 w-full"
    >
      <div
        className="relative w-full bg-white/10 backdrop-blur-md border-t shadow-lg"
        style={undefined}
      >
        <div
          className="absolute top-0 left-0 right-0 h-px"
          aria-hidden="true"
          style={undefined}
        >
          <div className="w-full h-full bg-gradient-to-r from-[#1866B3] via-[#FFD600] to-[#FF5151] opacity-70" />
        </div>

        <div className="mx-auto max-w-screen-xl px-4 py-2 flex flex-row items-center justify-between gap-2">
          <Link
            to="/"
            className="flex items-center gap-1 flex-shrink-0"
            aria-label="Barangay BnS Home"
          >
            <span className="font-jakarta text-[11px] font-bold tracking-tight text-[#1866B3] leading-none">
              Barangay
            </span>
            <span className="font-jakarta text-[11px] font-bold tracking-tight text-[#FF5151] leading-none">
              BnS
            </span>
          </Link>

          <nav
            className="flex flex-row items-center gap-3"
            aria-label="Footer navigation"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="font-jakarta text-[11px] font-medium text-white/60 hover:text-white transition-colors duration-200 leading-none"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <p
            className="font-jakarta text-[11px] text-white/40 leading-none flex-shrink-0"
            aria-label="Copyright"
          >
            &copy; Barangay BnS 2024
          </p>
        </div>
      </div>
    </motion.footer>
  );
}
