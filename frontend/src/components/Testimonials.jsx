import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';

const generateTestimonials = () => [
  {
    id: faker.string.uuid(),
    name: 'Maria Santos',
    role: 'Local Seller',
    avatar: 'https://placehold.co/150x150/dbeafe/1866B3?text=MS',
    quote: 'Nakabenta na ako ng maraming produkto dito! Ang dali at mabilis pa ang transactions. Highly recommended sa lahat ng naghahanap ng buyers dito sa Dasmariñas.',
    location: 'Dasmariñas, Cavite',
    rating: 5,
  },
  {
    id: faker.string.uuid(),
    name: 'Juan dela Cruz',
    role: 'Freelance Worker',
    avatar: 'https://placehold.co/150x150/fee2e2/FF5151?text=JC',
    quote: 'Nakahanap ako ng trabaho sa loob lang ng isang araw! Ang ganda ng platform na ito para sa mga naghahanap ng livelihood opportunities sa ating komunidad.',
    location: 'Paliparan, Dasmariñas',
    rating: 5,
  },
  {
    id: faker.string.uuid(),
    name: 'Ana Reyes',
    role: 'Regular Buyer',
    avatar: 'https://placehold.co/150x150/fef9c3/92400e?text=AR',
    quote: 'Mas mura at mas sariwa ang mga produkto kumpara sa malalaking mall. Suportahan natin ang ating mga kababayan dito sa Dasmariñas!',
    location: 'Zone 1, Dasmariñas',
    rating: 5,
  },
  {
    id: faker.string.uuid(),
    name: 'Carlo Mendoza',
    role: 'Service Provider',
    avatar: 'https://placehold.co/150x150/dcfce7/166534?text=CM',
    quote: 'Ang aking home repair services ay napalago ko dahil sa app na ito. Maraming salamat sa platform na nagbibigay ng pagkakataon sa aming mga lokal na negosyante.',
    location: 'Burol, Dasmariñas',
    rating: 5,
  },
];

const TESTIMONIALS = generateTestimonials();

const slideVariants = {
  enter: (direction) => ({
    x: direction > 0 ? 60 : -60,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction) => ({
    x: direction < 0 ? 60 : -60,
    opacity: 0,
  }),
};

function StarRating({ count }) {
  return (
    <div className="flex items-center gap-0.5 mb-3">
      {Array.from({ length: count }).map((_, i) => (
        <Icons.Star
          key={i}
          size={14}
          className="fill-amber-400 text-amber-400"
        />
      ))}
    </div>
  );
}

function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  const total = TESTIMONIALS.length;

  const goTo = useCallback(
    (index) => {
      const newDir = index > current ? 1 : -1;
      setDirection(newDir);
      setCurrent((index + total) % total);
    },
    [current, total]
  );

  const goNext = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % total);
  }, [total]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(goNext, 4200);
    return () => clearInterval(timer);
  }, [goNext, isPaused]);

  const testimonial = TESTIMONIALS[current];

  return (
    <section className="mt-8 px-2 py-5">
      <div className="max-w-[400px] mx-auto">
        <div className="flex items-center gap-2 mb-4 px-1">
          <div className="w-1 h-5 rounded-full bg-[#1866B3]" />
          <span className="text-xs font-bold uppercase tracking-widest text-[#1866B3] font-jakarta">
            Community Stories
          </span>
        </div>

        <h2 className="text-xl font-bold text-slate-800 font-jakarta px-1 mb-5 leading-snug">
          Trusted by our
          <span className="text-[#1866B3]"> Dasmariñas </span>
          community
        </h2>

        <div
          className="relative rounded-[20px] overflow-hidden"
          style={{}}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/70 via-blue-50/60 to-blue-100/50 backdrop-blur-xl rounded-[20px] border border-white/60 shadow-2xl shadow-blue-200/40" />

          <div className="absolute top-0 right-0 w-28 h-28 rounded-full bg-[#1866B3]/8 blur-2xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-20 h-20 rounded-full bg-[#FFD600]/10 blur-2xl pointer-events-none" />

          <div className="relative z-10 p-6 min-h-[220px] flex flex-col justify-between">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={testimonial.id}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.38, ease: 'easeInOut' }}
                className="flex flex-col gap-4"
              >
                <div className="flex items-center gap-3">
                  <div className="relative shrink-0">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-md"
                      onError={(e) => {
                        e.currentTarget.src =
                          'https://placehold.co/150x150/e2e8f0/64748b?text=User';
                      }}
                    />
                    <span className="absolute -bottom-0.5 -right-0.5 text-xs leading-none">
                      🇵🇭
                    </span>
                  </div>

                  <div className="min-w-0">
                    <p className="font-bold text-[#1866B3] text-sm font-jakarta leading-tight truncate">
                      {testimonial.name}
                    </p>
                    <p className="text-xs text-slate-500 font-jakarta truncate">
                      {testimonial.role}
                    </p>
                    <div className="flex items-center gap-1 mt-0.5">
                      <Icons.MapPin size={10} className="text-[#FF5151] shrink-0" />
                      <span className="text-[10px] text-slate-400 font-jakarta truncate">
                        {testimonial.location}
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <StarRating count={testimonial.rating} />
                  <Icons.Quote size={16} className="text-[#1866B3]/30 mb-1" />
                  <p className="text-sm italic text-slate-600 font-jakarta leading-relaxed line-clamp-3">
                    {testimonial.quote}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="relative z-10 flex items-center justify-between px-6 pb-5">
            <button
              onClick={() => goTo(current - 1)}
              aria-label="Previous testimonial"
              className="w-8 h-8 rounded-full bg-white/70 border border-white/80 shadow-sm flex items-center justify-center text-[#1866B3] hover:bg-[#1866B3] hover:text-white transition-all duration-200 active:scale-95"
            >
              <Icons.ChevronLeft size={16} />
            </button>

            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`transition-all duration-300 rounded-full ${
                    i === current
                      ? 'w-6 h-2 bg-[#1866B3]'
                      : 'w-2 h-2 bg-slate-300 hover:bg-[#1866B3]/50'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={() => goTo(current + 1)}
              aria-label="Next testimonial"
              className="w-8 h-8 rounded-full bg-white/70 border border-white/80 shadow-sm flex items-center justify-center text-[#1866B3] hover:bg-[#1866B3] hover:text-white transition-all duration-200 active:scale-95"
            >
              <Icons.ChevronRight size={16} />
            </button>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-center gap-1.5 px-1">
          <Icons.ShieldCheck size={13} className="text-emerald-500 shrink-0" />
          <span className="text-[11px] text-slate-400 font-jakarta">
            Verified community members from Dasmariñas, Cavite
          </span>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
