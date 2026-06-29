import React from 'react';
import { Typewriter } from 'react-simple-typewriter';
import { FaChevronDown } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden pt-12 md:pt-20"
    >
      {/* Visual background enhancements: Grid pattern & radial glow */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293710_1px,transparent_1px),linear-gradient(to_bottom,#1f293710_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      <div className="absolute top-1/4 right-1/4 w-[350px] h-[350px] bg-primary/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Right side background image overlay (with fallback styling) */}
      <div
        className="absolute right-0 top-0 bottom-0 w-full md:w-[45%] opacity-20 md:opacity-80 bg-cover bg-center pointer-events-none hidden md:block"
        style={{
          backgroundImage: `url('/images/bgg_1.webp')`,
          maskImage: 'linear-gradient(to left, rgba(0,0,0,1) 60%, rgba(0,0,0,0))',
          WebkitMaskImage: 'linear-gradient(to left, rgba(0,0,0,1) 60%, rgba(0,0,0,0))'
        }}
      >
        {/* If the image fails to load, this gradient provides a stunning modern abstract look */}
        <div className="w-full h-full bg-gradient-to-tr from-black via-zinc-950 to-amber-950/20" />
      </div>

      <div className="max-w-6xl mx-auto px-6 w-full grid grid-cols-1 md:grid-cols-12 gap-8 z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="col-span-1 md:col-span-7 flex flex-col justify-center text-left"
        >
          <span className="text-primary font-bold text-sm tracking-[4px] uppercase mb-4 block">
            Hello!
          </span>
          <h1 className="text-4xl sm:text-6xl font-black text-white leading-tight mb-4">
            I'm <span className="text-primary">Subhash Prajapat</span>
          </h1>

          <h2 className="text-xl sm:text-3xl font-medium text-white/90 mb-8 min-h-[40px]">
            <span>An expert in </span>
            <span className="text-primary font-bold border-b border-primary/30">
              <Typewriter
                words={['AI & Machine Learning', 'AI Automation', 'Agentic AI Systems', 'RAG Applications', 'Full Stack Development']}
                loop={0} // Infinite
                cursor
                cursorStyle="|"
                typeSpeed={80}
                deleteSpeed={55}
                delaySpeed={1800}
              />
            </span>
          </h2>

          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <a
              href="https://drive.google.com/file/d/1BZjmkOOurXa3BazThwx5mMI1S1UBShMr/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-center bg-primary hover:bg-primary/95 text-black font-semibold text-xs tracking-wider uppercase py-4 px-8 rounded-full transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-primary/20"
            >
              Download CV
            </a>
            <a
              href="#projects"
              className="inline-block text-center border border-white/20 hover:border-primary text-white hover:text-primary font-semibold text-xs tracking-wider uppercase py-4 px-8 rounded-full transition-all duration-300 transform hover:-translate-y-1"
            >
              My Projects
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator with button */}
      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 flex flex-col items-center space-y-2">
        <span className="text-[10px] text-white/50 tracking-[3px] uppercase">
          Scroll Down
        </span>
        <button
          onClick={() => {
            const el = document.getElementById('about');
            if (el) {
              const offset = 80;
              const bodyRect = document.body.getBoundingClientRect().top;
              const elementRect = el.getBoundingClientRect().top;
              const elementPosition = elementRect - bodyRect;
              const offsetPosition = elementPosition - offset;
              window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
            }
          }}
          className="text-primary hover:text-primary/80 transition-colors"
          aria-label="Scroll to About section"
        >
          <FaChevronDown className="animate-bounce text-2xl" />
        </button>
      </div>
    </section>
  );
};

export default Hero;
