import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: 'UserPlus',
    title: 'Create Your Account',
    description: 'Sign up free and set your barangay in Dasmariñas, Cavite.',
  },
  {
    number: '02',
    icon: 'Store',
    title: 'List or Browse',
    description: "Post items, services, or jobs \u2014 or discover what's nearby.",
  },
  {
    number: '03',
    icon: 'Handshake',
    title: 'Connect & Transact',
    description: 'Chat, agree on a deal, and trade safely within your community.',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const cardVariants = {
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

export default function HowItWorks() {
  return (
    <section className="mt-6 w-full px-4 py-10 md:px-8 md:py-14">
      <motion.div
        className="mx-auto max-w-screen-xl"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={containerVariants}
      >
        <motion.div
          className="mb-10 text-center"
          variants={cardVariants}
        >
          <span className="inline-block rounded-full bg-white/20 backdrop-blur-sm border border-white/30 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#1866B3] shadow-sm mb-3">
            How It Works
          </span>
          <h2 className="font-jakarta text-2xl font-bold text-slate-800 md:text-3xl leading-tight">
            Buy, Sell &amp; Connect in{' '}
            <span className="bg-gradient-to-r from-[#1866B3] to-[#FFD600] bg-clip-text text-transparent">
              3 Easy Steps
            </span>
          </h2>
          <p className="mt-2 text-sm text-slate-500 font-jakarta max-w-md mx-auto">
            Your hyperlocal marketplace for Dasmariñas, Cavite — simple, safe, and community-first.
          </p>
        </motion.div>

        <div className="relative flex flex-col gap-5 md:flex-row md:gap-6 md:items-stretch">
          <div className="hidden md:block absolute top-[88px] left-[calc(16.67%-12px)] right-[calc(16.67%-12px)] h-[2px] z-0">
            <div className="w-full h-full bg-gradient-to-r from-[#FFD600]/30 via-[#1866B3]/30 to-[#FFD600]/30 rounded-full" />
          </div>

          {steps.map((step, index) => {
            const IconComp = Icons[step.icon] || Icons.HelpCircle;
            return (
              <motion.div
                key={step.number}
                className="relative z-10 flex-1"
                variants={cardVariants}
              >
                <div className="group relative h-full rounded-[20px] bg-white/30 backdrop-blur-md border border-white/50 shadow-lg shadow-slate-200/60 p-6 md:p-8 flex flex-col items-center text-center transition-all duration-300 hover:bg-white/45 hover:shadow-xl hover:shadow-[#1866B3]/10 hover:-translate-y-1">
                  <div className="absolute inset-0 rounded-[20px] bg-gradient-to-br from-white/40 via-transparent to-white/10 pointer-events-none" />

                  <div className="relative mb-4 flex flex-col items-center gap-3">
                    <span
                      className="font-jakarta text-5xl font-extrabold leading-none select-none"
                      style={{}}
                    >
                      <span
                        className={[
                          'bg-clip-text text-transparent',
                          index === 0
                            ? 'bg-gradient-to-br from-[#1866B3] to-[#FFD600]'
                            : index === 1
                            ? 'bg-gradient-to-br from-[#FF5151] to-[#FFD600]'
                            : 'bg-gradient-to-br from-[#FFD600] to-[#1866B3]',
                        ].join(' ')}
                      >
                        {step.number}
                      </span>
                    </span>

                    <div
                      className={[
                        'flex h-10 w-10 items-center justify-center rounded-full border-2 shadow-md transition-transform duration-300 group-hover:scale-110',
                        index === 0
                          ? 'border-[#1866B3]/30 bg-[#1866B3]/10'
                          : index === 1
                          ? 'border-[#FF5151]/30 bg-[#FF5151]/10'
                          : 'border-[#FFD600]/40 bg-[#FFD600]/15',
                      ].join(' ')}
                    >
                      <IconComp
                        size={18}
                        className={[
                          index === 0
                            ? 'text-[#1866B3]'
                            : index === 1
                            ? 'text-[#FF5151]'
                            : 'text-[#B8960A]',
                        ].join(' ')}
                        strokeWidth={2}
                      />
                    </div>
                  </div>

                  <h3 className="font-jakarta text-base font-semibold text-[#1866B3] mb-1.5 leading-snug">
                    {step.title}
                  </h3>
                  <p className="font-jakarta text-sm text-slate-500 leading-relaxed">
                    {step.description}
                  </p>

                  {index < steps.length - 1 && (
                    <div className="md:hidden mt-5 flex flex-col items-center gap-1">
                      <div className="w-px h-3 bg-gradient-to-b from-[#1866B3]/40 to-[#FFD600]/40 rounded-full" />
                      <div className="w-1.5 h-1.5 rounded-full bg-[#FFD600]/60" />
                      <div className="w-px h-3 bg-gradient-to-b from-[#FFD600]/40 to-[#1866B3]/40 rounded-full" />
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}