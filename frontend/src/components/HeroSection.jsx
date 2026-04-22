import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { useState } from 'react';

const FilipinoBgMotif = () => (
  <svg
    aria-hidden="true"
    className="absolute inset-0 w-full h-full pointer-events-none select-none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <pattern id="weave" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
        <rect x="0" y="0" width="40" height="40" fill="none" />
        <path d="M0 20 L20 0 L40 20 L20 40 Z" fill="none" stroke="#FFD600" strokeWidth="0.8" opacity="0.18" />
        <path d="M10 10 L30 10 L30 30 L10 30 Z" fill="none" stroke="#1866B3" strokeWidth="0.6" opacity="0.12" />
        <circle cx="20" cy="20" r="3" fill="#FF5151" opacity="0.10" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#weave)" />
    <ellipse cx="15%" cy="20%" rx="60" ry="40" fill="#FFD600" opacity="0.07" />
    <ellipse cx="85%" cy="75%" rx="80" ry="50" fill="#1866B3" opacity="0.08" />
    <ellipse cx="80%" cy="15%" rx="50" ry="35" fill="#FF5151" opacity="0.07" />
    <ellipse cx="10%" cy="80%" rx="55" ry="38" fill="#FFD600" opacity="0.06" />
  </svg>
);

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.1,
      duration: 0.4,
      ease: 'easeOut',
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: 'easeOut' },
  },
};

const badgeVariants = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.45, ease: 'easeOut' },
  },
};

export default function HeroSection() {
  const [downloadTapped, setDownloadTapped] = useState(false);
  const [startedTapped, setStartedTapped] = useState(false);

  const handleDownload = () => {
    setDownloadTapped(true);
    setTimeout(() => setDownloadTapped(false), 1200);
  };

  const handleGetStarted = () => {
    setStartedTapped(true);
    setTimeout(() => setStartedTapped(false), 1200);
  };

  return (
    <section
      aria-label="Hero Section"
      className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#dbeeff] via-[#f0f7ff] to-[#fff7db]" />
      <FilipinoBgMotif />

      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-[-60px] left-[-40px] w-[260px] h-[260px] rounded-full bg-[#1866B3]/10 blur-3xl" />
        <div className="absolute bottom-[-60px] right-[-40px] w-[220px] h-[220px] rounded-full bg-[#FFD600]/18 blur-3xl" />
        <div className="absolute top-[30%] right-[-30px] w-[160px] h-[160px] rounded-full bg-[#FF5151]/10 blur-2xl" />
      </div>

      <div className="relative z-10 w-full flex flex-col items-center justify-center px-4 py-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full max-w-[400px] mx-auto mt-2"
        >
          <motion.div
            variants={itemVariants}
            className="relative rounded-[20px] overflow-hidden"
            style={{}}
          >
            <div className="absolute inset-0 rounded-[20px] bg-white/30 backdrop-blur-xl border border-white/50 shadow-2xl" />
            <div className="absolute inset-0 rounded-[20px] shadow-[0_8px_40px_0_rgba(24,102,179,0.13),0_2px_12px_0_rgba(255,81,81,0.08)]" />

            <div className="relative z-10 flex flex-col items-center text-center px-6 pt-10 pb-9 gap-0">

              <motion.div variants={badgeVariants} className="mb-5">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#1866B3]/10 border border-[#1866B3]/20 text-[#1866B3] text-xs font-semibold tracking-wide font-jakarta">
                  <Icons.MapPin size={13} strokeWidth={2.2} />
                  Dasmariñas, Cavite
                </span>
              </motion.div>

              <motion.div variants={itemVariants} className="mb-3 flex flex-col items-center gap-1">
                <h1 className="font-jakarta font-extrabold text-3xl leading-tight tracking-tight text-[#1866B3]">
                  Barangay
                  <span className="block text-[#0f4a87]">Marketplace</span>
                </h1>
                <div className="flex items-center gap-2 mt-1">
                  <span className="h-[2px] w-8 rounded-full bg-gradient-to-r from-transparent to-[#FFD600]" />
                  <Icons.Star size={12} fill="#FFD600" stroke="#FFD600" strokeWidth={2} />
                  <span className="h-[2px] w-8 rounded-full bg-gradient-to-l from-transparent to-[#FFD600]" />
                </div>
              </motion.div>

              <motion.p
                variants={itemVariants}
                className="font-jakarta text-sm font-medium text-slate-600 leading-relaxed mb-1 max-w-[300px]"
              >
                Buy, sell, and discover{' '}
                <span className="font-bold text-slate-700">local services, jobs,</span>
                {' '}and goods — right in your{' '}
                <span
                  className="relative inline-block font-bold"
                  aria-label="community"
                >
                  <span className="relative z-10 text-slate-800">community</span>
                  <span className="absolute left-0 bottom-0 w-full h-[7px] bg-[#FFD600]/60 rounded-sm -z-0" />
                </span>
                .
              </motion.p>

              <motion.div
                variants={itemVariants}
                className="flex flex-row flex-wrap items-center justify-center gap-2 mt-5 mb-6"
              >
                {[
                  { icon: 'ShoppingBag', label: 'Buy & Sell' },
                  { icon: 'Briefcase', label: 'Jobs' },
                  { icon: 'Wrench', label: 'Services' },
                  { icon: 'Users', label: 'Community' },
                ].map(({ icon, label }) => {
                  const IconComp = Icons[icon] || Icons.HelpCircle;
                  return (
                    <span
                      key={label}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/60 border border-white/70 text-slate-600 text-[11px] font-semibold font-jakarta shadow-sm"
                    >
                      <IconComp size={11} strokeWidth={2.2} className="text-[#1866B3]" />
                      {label}
                    </span>
                  );
                })}
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="w-full flex flex-col gap-3"
              >
                <motion.button
                  aria-label="Download the Barangay Marketplace App"
                  onClick={handleDownload}
                  whileTap={{ scale: 0.96 }}
                  whileHover={{ scale: 1.025 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 22 }}
                  className="w-full flex items-center justify-center gap-2.5 py-4 px-8 rounded-full font-jakarta font-bold text-base text-white shadow-[0_6px_28px_0_rgba(255,81,81,0.38),0_2px_8px_0_rgba(255,81,81,0.18)] bg-gradient-to-r from-[#FF5151] to-[#e03030] border-0 tracking-wide relative overflow-hidden transition-all duration-200"
                >
                  <span className="absolute inset-0 rounded-full bg-white/10 opacity-0 hover:opacity-100 transition-opacity duration-200" />
                  <Icons.Download size={17} strokeWidth={2.5} />
                  {downloadTapped ? 'Opening Store…' : 'Download App'}
                  {downloadTapped && (
                    <motion.span
                      initial={{ opacity: 0, scale: 0.7 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="ml-1"
                    >
                      <Icons.CheckCircle size={16} strokeWidth={2.2} />
                    </motion.span>
                  )}
                </motion.button>

                <motion.button
                  aria-label="Get Started with Barangay Marketplace"
                  onClick={handleGetStarted}
                  whileTap={{ scale: 0.96 }}
                  whileHover={{ scale: 1.018 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 22 }}
                  className="w-full flex items-center justify-center gap-2.5 py-[14px] px-8 rounded-full font-jakarta font-semibold text-base text-[#1866B3] bg-white/50 backdrop-blur-md border-2 border-[#1866B3]/40 shadow-[0_2px_12px_0_rgba(24,102,179,0.10)] hover:bg-white/70 hover:border-[#1866B3]/70 tracking-wide transition-all duration-200"
                >
                  <Icons.ArrowRight size={17} strokeWidth={2.5} />
                  {startedTapped ? 'Welcome!' : 'Get Started'}
                </motion.button>
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="mt-6 flex items-center justify-center gap-3"
              >
                <div className="flex items-center -space-x-2">
                  {['#1866B3', '#FF5151', '#FFD600', '#22c55e'].map((color, i) => (
                    <span
                      key={i}
                      className="w-6 h-6 rounded-full border-2 border-white shadow-sm flex items-center justify-center"
                      style={{ backgroundColor: color }}
                      aria-hidden="true"
                    >
                      <Icons.User size={10} strokeWidth={2.5} color="white" />
                    </span>
                  ))}
                </div>
                <p className="font-jakarta text-[11px] text-slate-500 font-medium">
                  <span className="font-bold text-slate-700">2,400+</span> neighbors already connected
                </p>
              </motion.div>

            </div>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="text-center font-jakarta text-[10.5px] text-slate-400 mt-5 px-2"
          >
            Free to use · Available on iOS & Android · Proudly local
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
