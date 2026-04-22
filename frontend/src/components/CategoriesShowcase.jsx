import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const CATEGORIES = [
  {
    id: 'food',
    label: 'Food & Produce',
    icon: 'Wheat',
    border: 'border-[#FF5151]',
    glow: 'shadow-[0_0_18px_2px_rgba(255,81,81,0.22)]',
    hoverGlow: 'hover:shadow-[0_0_28px_6px_rgba(255,81,81,0.38)]',
    iconColor: 'text-[#FF5151]',
    bg: 'from-[#FF5151]/10 to-[#FF5151]/5',
  },
  {
    id: 'tools',
    label: 'Tools & Hardware',
    icon: 'Wrench',
    border: 'border-[#1866B3]',
    glow: 'shadow-[0_0_18px_2px_rgba(24,102,179,0.22)]',
    hoverGlow: 'hover:shadow-[0_0_28px_6px_rgba(24,102,179,0.38)]',
    iconColor: 'text-[#1866B3]',
    bg: 'from-[#1866B3]/10 to-[#1866B3]/5',
  },
  {
    id: 'food-services',
    label: 'Food Services',
    icon: 'ChefHat',
    border: 'border-[#FFD600]',
    glow: 'shadow-[0_0_18px_2px_rgba(255,214,0,0.22)]',
    hoverGlow: 'hover:shadow-[0_0_28px_6px_rgba(255,214,0,0.38)]',
    iconColor: 'text-[#b89a00]',
    bg: 'from-[#FFD600]/10 to-[#FFD600]/5',
  },
  {
    id: 'marketplace',
    label: 'Buy & Sell',
    icon: 'ShoppingCart',
    border: 'border-[#FF5151]',
    glow: 'shadow-[0_0_18px_2px_rgba(255,81,81,0.22)]',
    hoverGlow: 'hover:shadow-[0_0_28px_6px_rgba(255,81,81,0.38)]',
    iconColor: 'text-[#FF5151]',
    bg: 'from-[#FF5151]/10 to-[#FF5151]/5',
  },
  {
    id: 'education',
    label: 'Books & Learning',
    icon: 'BookOpen',
    border: 'border-[#1866B3]',
    glow: 'shadow-[0_0_18px_2px_rgba(24,102,179,0.22)]',
    hoverGlow: 'hover:shadow-[0_0_28px_6px_rgba(24,102,179,0.38)]',
    iconColor: 'text-[#1866B3]',
    bg: 'from-[#1866B3]/10 to-[#1866B3]/5',
  },
  {
    id: 'jobs',
    label: 'Jobs & Work',
    icon: 'BadgeCheck',
    border: 'border-[#FFD600]',
    glow: 'shadow-[0_0_18px_2px_rgba(255,214,0,0.22)]',
    hoverGlow: 'hover:shadow-[0_0_28px_6px_rgba(255,214,0,0.38)]',
    iconColor: 'text-[#b89a00]',
    bg: 'from-[#FFD600]/10 to-[#FFD600]/5',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28, scale: 0.93 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45, ease: 'easeOut' },
  },
};

function CategoryCard({ category }) {
  const IconComponent = Icons[category.icon] || Icons.HelpCircle;

  return (
    <motion.button
      variants={cardVariants}
      whileHover={{ scale: 1.06, y: -4 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 320, damping: 22 }}
      aria-label={category.label}
      className={[
        'flex flex-col items-center justify-center gap-3',
        'rounded-[20px] p-5',
        'bg-gradient-to-br backdrop-blur-md',
        category.bg,
        'bg-white/30',
        'border-2',
        category.border,
        category.glow,
        category.hoverGlow,
        'cursor-pointer select-none',
        'transition-shadow duration-300',
        'w-full',
      ].join(' ')}
    >
      <span
        className={[
          'flex items-center justify-center',
          'w-[60px] h-[60px] rounded-2xl',
          'bg-white/60 backdrop-blur-sm',
          'shadow-sm',
        ].join(' ')}
      >
        <IconComponent
          className={category.iconColor}
          size={28}
          strokeWidth={1.9}
          aria-hidden="true"
        />
      </span>
      <span className="font-jakarta text-[13px] font-semibold text-slate-800 leading-tight text-center tracking-tight">
        {category.label}
      </span>
    </motion.button>
  );
}

function CategoriesShowcase() {
  return (
    <section className="mt-6 w-full px-2">
      <div className="mb-4 px-1">
        <h2 className="font-jakarta text-[17px] font-bold text-slate-800 tracking-tight leading-snug">
          Browse Categories
        </h2>
        <p className="font-jakarta text-[12.5px] text-slate-500 mt-0.5">
          Everything your barangay needs
        </p>
      </div>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="grid grid-cols-2 gap-3"
      >
        {CATEGORIES.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </motion.div>
    </section>
  );
}

export default CategoriesShowcase;
