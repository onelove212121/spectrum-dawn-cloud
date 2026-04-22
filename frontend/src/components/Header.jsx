import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-3 pb-2">
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="max-w-screen-xl mx-auto flex items-center justify-between px-5 py-3 rounded-[20px] bg-white/70 backdrop-blur-[20px] border border-white/60 shadow-lg shadow-black/5"
      >
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center w-8 h-8 rounded-[10px] bg-[#1866B3] shadow-md shadow-[#1866B3]/30">
            <Icons.ShoppingBag className="w-4 h-4 text-white" strokeWidth={2.5} />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-jakarta font-bold text-[#1866B3] text-sm tracking-tight leading-none">
              Barangay Buy &amp; Sell
            </span>
            <span className="font-jakarta font-medium text-[#1866B3]/60 text-[10px] tracking-wide leading-none mt-0.5">
              + Services
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="hidden sm:flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#FFD600] text-[#1a1200] font-jakarta font-bold text-sm shadow-md shadow-[#FFD600]/40 hover:shadow-lg hover:shadow-[#FFD600]/50 transition-shadow duration-200"
            aria-label="Get Started with Barangay Buy and Sell"
          >
            <Icons.Zap className="w-3.5 h-3.5" strokeWidth={2.5} />
            Get Started
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.93 }}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex sm:hidden items-center justify-center w-9 h-9 rounded-[10px] bg-white/80 border border-white/60 shadow-sm text-[#1866B3]"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            <AnimatePresence mode="wait" initial={false}>
              {menuOpen ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                >
                  <Icons.X className="w-4.5 h-4.5" strokeWidth={2.5} />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                >
                  <Icons.Menu className="w-4.5 h-4.5" strokeWidth={2.5} />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </motion.div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -8, scaleY: 0.95 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={{ opacity: 0, y: -8, scaleY: 0.95 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            style={{ transformOrigin: 'top' }}
            className="sm:hidden max-w-screen-xl mx-auto mt-2 rounded-[20px] bg-white/75 backdrop-blur-[20px] border border-white/60 shadow-lg shadow-black/5 overflow-hidden"
          >
            <div className="px-5 py-4 flex flex-col gap-3">
              <p className="font-jakarta text-xs font-semibold text-[#1866B3]/50 uppercase tracking-widest">
                Dasmariñas, Cavite
              </p>
              <div className="flex flex-col gap-1">
                {[
                  { icon: 'ShoppingCart', label: 'Buy & Sell' },
                  { icon: 'Briefcase', label: 'Local Services' },
                  { icon: 'MapPin', label: 'Jobs Near You' },
                ].map(({ icon, label }) => {
                  const IconComp = Icons[icon] || Icons.HelpCircle;
                  return (
                    <motion.button
                      key={label}
                      whileTap={{ scale: 0.97 }}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-[12px] text-[#1866B3] font-jakarta font-semibold text-sm hover:bg-[#1866B3]/8 transition-colors duration-150 text-left"
                      aria-label={label}
                      onClick={() => setMenuOpen(false)}
                    >
                      <IconComp className="w-4 h-4 text-[#1866B3]/70" strokeWidth={2} />
                      {label}
                    </motion.button>
                  );
                })}
              </div>
              <div className="pt-1 border-t border-[#1866B3]/10">
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#FFD600] text-[#1a1200] font-jakarta font-bold text-sm shadow-md shadow-[#FFD600]/40"
                  aria-label="Get Started with Barangay Buy and Sell"
                >
                  <Icons.Zap className="w-4 h-4" strokeWidth={2.5} />
                  Get Started
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}