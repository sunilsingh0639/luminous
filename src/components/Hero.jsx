import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ArrowRight, Zap, Sun, Battery } from 'lucide-react';

const PARTICLES = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  delay: Math.random() * 8,
  duration: 6 + Math.random() * 6,
  size: 2 + Math.random() * 4,
}));

export default function Hero() {
  const lightningRef = useRef(null);

  useEffect(() => {
    if (!lightningRef.current) return;
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 3 });
    tl.to(lightningRef.current, { opacity: 1, duration: 0.1 })
      .to(lightningRef.current, { opacity: 0, duration: 0.1 })
      .to(lightningRef.current, { opacity: 0.8, duration: 0.1 })
      .to(lightningRef.current, { opacity: 0, duration: 0.2 });
    return () => tl.kill();
  }, []);

  const textVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.15, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } }),
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden" style={{ background: 'linear-gradient(135deg, #102343 0%, #17479E 50%, #006B43 100%)' }}>
      {/* Animated particles */}
      {PARTICLES.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full bg-[#80BC41] opacity-60 pointer-events-none"
          style={{
            left: p.left,
            bottom: '-10px',
            width: p.size,
            height: p.size,
            animation: `particle-float ${p.duration}s ${p.delay}s linear infinite`,
          }}
        />
      ))}

      {/* Background shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #80BC41, transparent)' }}
          animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="absolute -bottom-32 -left-32 w-80 h-80 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #17479E, transparent)' }}
          animate={{ scale: [1.2, 1, 1.2] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* Energy wave lines */}
        <svg className="absolute inset-0 w-full h-full opacity-10" preserveAspectRatio="none">
          <motion.path
            d="M0,200 Q200,100 400,200 T800,200 T1200,200 T1600,200"
            stroke="#80BC41" strokeWidth="2" fill="none"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          />
          <motion.path
            d="M0,300 Q200,200 400,300 T800,300 T1200,300 T1600,300"
            stroke="#17479E" strokeWidth="2" fill="none"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear', delay: 1 }}
          />
        </svg>
      </div>

      {/* Lightning flash overlay */}
      <div ref={lightningRef} className="absolute inset-0 bg-white opacity-0 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left: Text */}
        <div>
          <motion.div custom={0} variants={textVariants} initial="hidden" animate="visible"
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6"
          >
            <Zap className="w-4 h-4 text-[#80BC41]" />
            <span className="text-white text-sm font-medium">Authorized Luminous Dealer & Service Center</span>
          </motion.div>

          <motion.h1 custom={1} variants={textVariants} initial="hidden" animate="visible"
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-4"
          >
            Power Your Home.{' '}
            <span className="text-[#80BC41]">Power Your Future.</span>
          </motion.h1>

          <motion.p custom={2} variants={textVariants} initial="hidden" animate="visible"
            className="text-white/80 text-lg mb-8 leading-relaxed max-w-lg"
          >
            Reliable inverter, battery and solar power solutions for your home, office and business.
          </motion.p>

          <motion.div custom={3} variants={textVariants} initial="hidden" animate="visible"
            className="flex flex-wrap gap-3"
          >
            <Link to="/products" className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white shimmer-btn hover:scale-105 transition-transform shadow-lg">
              Explore Products <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/services" className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white bg-white/10 backdrop-blur-sm border border-white/30 hover:bg-white/20 transition-all">
              Book a Service
            </Link>
            <Link to="/contact" className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold bg-[#80BC41] text-white hover:bg-[#6aa832] transition-all shadow-lg">
              Get a Free Quote
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div custom={4} variants={textVariants} initial="hidden" animate="visible"
            className="mt-10 grid grid-cols-3 gap-4"
          >
            {[['500+', 'Happy Customers'], ['10+', 'Years Experience'], ['24/7', 'Support']].map(([num, label]) => (
              <div key={label} className="text-center">
                <div className="text-2xl font-bold text-[#80BC41]">{num}</div>
                <div className="text-white/70 text-xs">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: Product showcase */}
        <div className="relative flex items-center justify-center">
          {/* Glow */}
          <div className="absolute inset-0 rounded-full opacity-20 blur-3xl" style={{ background: 'radial-gradient(circle, #80BC41 0%, #17479E 50%, transparent 70%)' }} />

          {/* Central product image */}
          <motion.div
            className="relative z-10 float-anim"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-3xl glass flex items-center justify-center p-6 shadow-2xl">
              <img
                src="https://www.luminousindia.com/media/catalog/product/z/e/zelio_1100_1.png"
                alt="Luminous Inverter"
                className="w-full h-full object-contain drop-shadow-2xl"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.parentElement.innerHTML = '<div class="flex flex-col items-center gap-3"><div class="text-8xl">⚡</div><p class="text-white font-bold text-lg">Luminous Inverter</p></div>';
                }}
              />
            </div>
          </motion.div>

          {/* Floating badges */}
          <motion.div
            className="absolute top-4 left-4 glass rounded-2xl p-3 float-anim-delay"
            initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 }}
          >
            <Battery className="w-6 h-6 text-[#80BC41] mb-1" />
            <p className="text-white text-xs font-semibold">Long Backup</p>
          </motion.div>

          <motion.div
            className="absolute bottom-4 right-4 glass rounded-2xl p-3 float-anim-delay2"
            initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1 }}
          >
            <Sun className="w-6 h-6 text-yellow-400 mb-1" />
            <p className="text-white text-xs font-semibold">Solar Ready</p>
          </motion.div>

          <motion.div
            className="absolute top-1/2 -right-4 glass rounded-2xl p-3 float-anim"
            initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.2 }}
          >
            <Zap className="w-6 h-6 text-[#80BC41] mb-1" />
            <p className="text-white text-xs font-semibold">Pure Sine Wave</p>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-white/60 rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}
