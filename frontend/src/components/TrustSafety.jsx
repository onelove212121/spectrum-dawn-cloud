import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const trustItems = [
  {
    id: 'verified',
    icon: 'Handshake',
    title: 'Barangay-Verified Sellers',
    description: 'Every seller is vetted and confirmed by local barangay officials.',
  },
  {
    id: 'payments',
    icon: 'ShieldCheck',
    title: 'Secure Payments',
    description: 'End-to-end encrypted transactions protect every purchase you make.',
  },
  {
    id: 'moderation',
    icon: 'Users',
    title: 'Community-First Moderation',
    description: 'Trained local moderators keep the marketplace safe and fair.',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    },
  },
};

const sectionVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};

export default function TrustSafety() {
  return (
    <motion.section
      className="relative w-full overflow-hidden py-10 px-4"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={sectionVariants}
    >
      <div
        className="absolute inset-0 -z-10"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#1866B3]/90 via-[#1044A0]/80 to-[#0a2d6e]/95" />
        <div className="absolute top-0 left-1/4 w-72 h-72 rounded-full bg-[#FFD600]/10 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-56 h-56 rounded-full bg-[#FF5151]/10 blur-2xl" />
        <div className="absolute top-1/2 left-0 w-40 h-40 rounded-full bg-white/5 blur-2xl" />
      </div>

      <div className="mx-auto w-full max-w-sm">
        <motion.div
          className="mb-6 flex flex-col items-center gap-2 text-center"
          variants={itemVariants}
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-[#FFD600]/20 border border-[#FFD600]/30 px-4 py-1.5">
            <Icons.ShieldCheck size={14} className="text-[#FFD600]" />
            <span className="font-jakarta text-xs font-semibold tracking-widest uppercase text-[#FFD600]">
              Trust & Safety
            </span>
          </span>
          <h2 className="font-jakarta text-2xl font-bold leading-tight text-white mt-1">
            Built for Your
            <span className="text-[#FFD600]"> Community</span>
          </h2>
          <p className="font-jakarta text-sm text-white/60 leading-relaxed max-w-xs">
            Shop and sell with confidence in Dasmariñas, Cavite.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 gap-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {trustItems.map((item) => {
            const IconComponent = Icons[item.icon] || Icons.HelpCircle;
            return (
              <motion.div
                key={item.id}
                variants={itemVariants}
                whileHover={{ scale: 1.02, transition: { duration: 0.2, ease: 'easeOut' } }}
                className="relative rounded-[20px] border border-white/20 bg-white/10 backdrop-blur-md p-5 shadow-xl overflow-hidden"
              >
                <div className="absolute inset-0 rounded-[20px] bg-gradient-to-br from-white/10 to-transparent pointer-events-none" aria-hidden="true" />

                <div className="flex items-start gap-4">
                  <div className="shrink-0 flex items-center justify-center w-11 h-11 rounded-[12px] bg-[#FFD600]/20 border border-[#FFD600]/30 shadow-md">
                    <IconComponent size={22} className="text-[#FFD600]" strokeWidth={2} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-jakarta text-sm font-bold text-white leading-snug">
                        {item.title}
                      </h3>
                      <span className="shrink-0 flex items-center justify-center w-4 h-4 rounded-full bg-[#1866B3] border border-white/20">
                        <Icons.Check size={10} className="text-white" strokeWidth={3} />
                      </span>
                    </div>
                    <p className="font-jakarta text-xs text-white/60 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="mt-5 flex items-center justify-center gap-3"
        >
          <div className="h-px flex-1 bg-white/15" />
          <span className="font-jakarta text-xs text-white/40 tracking-wide">
            Trusted by Dasmarineños
          </span>
          <div className="h-px flex-1 bg-white/15" />
        </motion.div>
      </div>
    </motion.section>
  );
}
