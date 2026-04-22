import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

function DownloadCtasection() {
  const containerVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: 'easeOut',
        staggerChildren: 0.18,
      },
    },
  };

  const childVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: 'easeOut' },
    },
  };

  const badgeHover = {
    scale: 1.07,
    y: -4,
    transition: { type: 'spring', stiffness: 320, damping: 18 },
  };

  const badgeTap = {
    scale: 0.96,
    transition: { type: 'spring', stiffness: 400, damping: 20 },
  };

  return (
    <section className="my-10 px-2 flex justify-center">
      <motion.div
        className="w-full max-w-sm rounded-[20px] bg-white/20 backdrop-blur-xl border border-white/40 shadow-2xl p-8 flex flex-col items-center gap-7"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
      >
        <motion.div variants={childVariants} className="flex flex-col items-center gap-2">
          <div className="w-12 h-12 rounded-[14px] bg-[#1866B3]/15 flex items-center justify-center mb-1 shadow-sm">
            <Icons.ShoppingBag size={26} className="text-[#1866B3]" strokeWidth={2} />
          </div>
          <h2 className="text-2xl font-bold text-center text-[#1866B3] font-jakarta leading-tight tracking-tight">
            Download Barangay<br />Buy &amp; Sell + Services
          </h2>
          <p className="text-sm text-[#1866B3]/70 font-jakarta text-center font-medium">
            Your hyperlocal marketplace in Dasmariñas, Cavite
          </p>
        </motion.div>

        <motion.div variants={childVariants} className="flex flex-col items-center gap-4 w-full">
          <motion.button
            whileHover={badgeHover}
            whileTap={badgeTap}
            className="w-[200px] h-[62px] rounded-[14px] bg-black flex items-center justify-center gap-3 shadow-lg cursor-pointer border border-white/10 relative overflow-hidden group"
            aria-label="Download on the App Store"
          >
            <div className="absolute inset-0 rounded-[14px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[#1866B3]/20 blur-sm" />
            <Icons.Apple size={28} className="text-white flex-shrink-0" strokeWidth={1.5} />
            <div className="flex flex-col items-start">
              <span className="text-white/70 text-[9px] font-jakarta font-medium tracking-widest uppercase leading-none">Download on the</span>
              <span className="text-white text-[17px] font-jakarta font-bold leading-tight">App Store</span>
            </div>
          </motion.button>

          <motion.button
            whileHover={badgeHover}
            whileTap={badgeTap}
            className="w-[200px] h-[62px] rounded-[14px] bg-white/90 border border-[#1866B3]/20 flex items-center justify-center gap-3 shadow-lg cursor-pointer relative overflow-hidden group"
            aria-label="Get it on Google Play"
          >
            <div className="absolute inset-0 rounded-[14px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[#FFD600]/20 blur-sm" />
            <div className="flex items-center gap-0.5 flex-shrink-0">
              <div className="w-3 h-3 rounded-full bg-[#FF5151]" />
              <div className="w-3 h-3 rounded-full bg-[#FFD600] -ml-1" />
              <div className="w-3 h-3 rounded-full bg-[#1866B3] -ml-1" />
              <div className="w-3 h-3 rounded-full bg-[#34A853] -ml-1" />
            </div>
            <div className="flex flex-col items-start">
              <span className="text-slate-500 text-[9px] font-jakarta font-medium tracking-widest uppercase leading-none">Get it on</span>
              <span className="text-slate-900 text-[17px] font-jakarta font-bold leading-tight">Google Play</span>
            </div>
          </motion.button>
        </motion.div>

        <motion.div variants={childVariants} className="flex flex-col items-center gap-1">
          <div className="flex items-center gap-1.5">
            <Icons.Clock size={13} className="text-[#1866B3]/60" strokeWidth={2} />
            <p className="text-sm italic text-[#1866B3]/70 font-jakarta text-center">
              Coming soon to iOS &amp; Android!
            </p>
          </div>
          <div className="flex gap-1 mt-1">
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className="w-1.5 h-1.5 rounded-full bg-[#1866B3]/30"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{
                  duration: 1.4,
                  repeat: Infinity,
                  delay: i * 0.22,
                  ease: 'easeInOut',
                }}
              />
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default DownloadCtasection;
