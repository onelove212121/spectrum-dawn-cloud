import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const features = [
  {
    id: 'buy-sell',
    icon: 'ShoppingBag',
    iconColor: '#1866B3',
    iconBg: 'bg-blue-50/80',
    name: 'Buy & Sell',
    desc: 'List items instantly',
  },
  {
    id: 'services',
    icon: 'Wrench',
    iconColor: '#FF5151',
    iconBg: 'bg-red-50/80',
    name: 'Services',
    desc: 'Hire local pros',
  },
  {
    id: 'food',
    icon: 'UtensilsCrossed',
    iconColor: '#FFD600',
    iconBg: 'bg-yellow-50/80',
    name: 'Food Orders',
    desc: 'Order from neighbors',
  },
  {
    id: 'jobs',
    icon: 'Briefcase',
    iconColor: '#1866B3',
    iconBg: 'bg-blue-50/80',
    name: 'Jobs & Gigs',
    desc: 'Find work nearby',
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.45,
      ease: 'easeOut',
    },
  }),
};

function FeatureCard({ feature, index }) {
  const IconComponent = Icons[feature.icon] || Icons.HelpCircle;

  return (
    <motion.div
      custom={index}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      whileHover={{
        y: -6,
        boxShadow:
          '0 20px 48px 0 rgba(24, 102, 179, 0.18), 0 4px 16px 0 rgba(255, 81, 81, 0.08)',
        transition: { duration: 0.22, ease: 'easeOut' },
      }}
      whileTap={{
        scale: 0.96,
        transition: { duration: 0.15, ease: 'easeOut' },
      }}
      className="flex-shrink-0 w-[120px] flex flex-col items-center gap-3 p-4 rounded-[20px] bg-white/30 backdrop-blur-md border border-white/50 shadow-md cursor-pointer select-none"
    >
      <div
        className={`w-12 h-12 rounded-2xl flex items-center justify-center ${feature.iconBg} shadow-sm`}
      >
        <IconComponent
          size={28}
          color={feature.iconColor}
          strokeWidth={1.8}
          aria-hidden="true"
        />
      </div>
      <div className="flex flex-col items-center gap-1 w-full">
        <span className="text-[13px] font-bold text-center leading-tight text-[#1866B3] font-jakarta tracking-tight">
          {feature.name}
        </span>
        <span className="text-[11px] text-center leading-snug text-gray-600 font-jakarta font-medium">
          {feature.desc}
        </span>
      </div>
    </motion.div>
  );
}

function FeaturesOverview() {
  return (
    <section className="mt-6 w-full">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="px-2 mb-3"
      >
        <h2 className="text-[15px] font-bold text-[#1866B3] font-jakarta tracking-tight">
          Everything you need
        </h2>
        <p className="text-[12px] text-gray-500 font-jakarta font-medium mt-0.5">
          Dasmariñas, Cavite — all in one place
        </p>
      </motion.div>

      <div
        className="flex flex-row gap-3 overflow-x-auto px-2 pb-3 scrollbar-hide snap-x snap-mandatory"
        role="list"
        aria-label="App features"
      >
        {features.map((feature, index) => (
          <div
            key={feature.id}
            className="snap-start"
            role="listitem"
          >
            <FeatureCard feature={feature} index={index} />
          </div>
        ))}
      </div>
    </section>
  );
}

export default FeaturesOverview;
