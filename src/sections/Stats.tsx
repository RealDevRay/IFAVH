import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, Building2, Globe } from 'lucide-react';

const stats = [
  {
    icon: Building2,
    value: 500,
    suffix: '+',
    label: 'Startups Supported',
    description: 'Companies nurtured through our programs',
  },
  {
    icon: TrendingUp,
    value: 50,
    prefix: '$',
    suffix: 'M+',
    label: 'Funding Raised',
    description: 'Capital secured by our members',
  },
  {
    icon: Users,
    value: 100,
    suffix: '+',
    label: 'Expert Mentors',
    description: 'Industry leaders in our network',
  },
  {
    icon: Globe,
    value: 25,
    suffix: '+',
    label: 'Countries Reached',
    description: 'Global presence and impact',
  },
];

function AnimatedCounter({ 
  end, 
  prefix = '', 
  suffix = '', 
  duration = 2 
}: { 
  end: number; 
  prefix?: string; 
  suffix?: string; 
  duration?: number;
}) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };
    requestAnimationFrame(step);
  }, [isVisible, end, duration]);

  return (
    <div ref={ref} className="text-5xl sm:text-6xl font-bold text-white">
      {prefix}{count}{suffix}
    </div>
  );
}

export default function Stats() {
  return (
    <section className="py-20 relative overflow-hidden gradient-navy">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-teal rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 bg-white/10 rounded-full text-orange text-sm font-medium mb-4">
            Our Impact
          </span>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white mb-4">
            Numbers That Speak
          </h2>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            Our track record demonstrates our commitment to entrepreneurial success
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center group"
            >
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-orange/50 transition-all duration-300 hover:bg-white/15">
                <div className="w-14 h-14 bg-orange/20 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <stat.icon className="w-7 h-7 text-orange" />
                </div>
                <AnimatedCounter 
                  end={stat.value} 
                  prefix={stat.prefix} 
                  suffix={stat.suffix} 
                />
                <div className="text-lg font-semibold text-white mt-3 mb-1">
                  {stat.label}
                </div>
                <p className="text-sm text-white/60">
                  {stat.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
