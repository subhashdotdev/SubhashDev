import React from 'react';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaCode } from 'react-icons/fa';

const CountUpComponent = typeof CountUp === 'function' ? CountUp : CountUp.default;

const Counter = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2
  });

  const stats = [
    {
      label: 'Achievements & Milestones',
      value: 4,
      icon: <FaGraduationCap className="text-2xl text-primary" />
    },
    {
      label: 'Projects Completed',
      value: 10,
      icon: <FaCode className="text-2xl text-primary" />
    }
  ];

  return (
    <section
      ref={ref}
      className="py-16 md:py-24 bg-black/90 border-y border-white/5 relative overflow-hidden"
    >
      {/* Background visual highlight – responsive */}
      <div className="absolute inset-0 bg-primary/5 rounded-full blur-[150px] sm:blur-[200px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center justify-center">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: idx * 0.12 }}
              whileHover={{ scale: 1.03 }}
              className="flex flex-col items-center text-center p-6 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm hover:border-primary/30 transition-all duration-300"
            >
              {/* Stat Icon */}
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                {stat.icon}
              </div>

              {/* Stat Number */}
              <div className="text-4xl sm:text-5xl font-black text-white mb-2 flex items-center gap-1">
                {inView ? (
                  <CountUpComponent start={0} end={stat.value} duration={3} />
                ) : (
                  '0'
                )}
                <span className="text-primary">+</span>
              </div>

              {/* Stat Label */}
              <span className="text-xs text-white/50 tracking-wider uppercase font-semibold">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Counter;
