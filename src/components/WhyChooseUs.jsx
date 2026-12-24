import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Shield, Award, Headphones, Wrench, Zap, Users, Clock, ThumbsUp } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { value: 500, suffix: '+', label: 'Happy Customers' },
  { value: 10, suffix: '+', label: 'Years Experience' },
  { value: 1000, suffix: '+', label: 'Installations Done' },
  { value: 98, suffix: '%', label: 'Customer Satisfaction' },
];

const FEATURES = [
  { icon: Award, title: 'Quality Products', desc: 'Genuine Luminous products with manufacturer warranty.' },
  { icon: Wrench, title: 'Expert Installation', desc: 'Certified technicians for professional installation.' },
  { icon: Shield, title: 'Reliable Service', desc: 'Trusted service with years of industry experience.' },
  { icon: Headphones, title: '24/7 Support', desc: 'Round-the-clock customer support for all queries.' },
  { icon: Zap, title: 'Fast Response', desc: 'Quick doorstep service within 24 hours.' },
  { icon: Users, title: 'Experienced Team', desc: 'Skilled technicians trained on Luminous products.' },
  { icon: Clock, title: 'Timely Service', desc: 'On-time service delivery, every time.' },
  { icon: ThumbsUp, title: 'After-Sales Support', desc: 'Dedicated support even after purchase.' },
];

function Counter({ value, suffix }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const triggered = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top 80%',
      onEnter: () => {
        if (triggered.current) return;
        triggered.current = true;
        gsap.to({ val: 0 }, {
          val: value,
          duration: 2,
          ease: 'power2.out',
          onUpdate: function () { setCount(Math.round(this.targets()[0].val)); },
        });
      },
    });
    return () => trigger.kill();
  }, [value]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function WhyChooseUs() {
  return (
    <section className="py-20" style={{ background: 'linear-gradient(135deg, #F4F7FA 0%, #EBF0F8 100%)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-[#80BC41] font-semibold text-sm uppercase tracking-wider">Why Choose Us</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#102343] mt-2 mb-4">
            Your Trusted <span className="gradient-text">Power Partner</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">We deliver quality, reliability and exceptional service for all your power backup needs.</p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center bg-white rounded-2xl p-6 card-shadow"
            >
              <div className="text-4xl font-extrabold text-[#17479E] mb-1">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-gray-500 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl p-5 card-shadow group"
            >
              <div className="w-12 h-12 rounded-xl mb-4 flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                style={{ background: 'linear-gradient(135deg, #17479E, #006B43)' }}>
                <f.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-bold text-[#102343] mb-2">{f.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
