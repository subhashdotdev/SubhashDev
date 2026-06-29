// src/components/SkillBadge.jsx
import React from 'react';
import { motion } from 'framer-motion';

/**
 * Circular skill badge with radial progress.
 * Props:
 *  - name: skill name (string)
 *  - level: proficiency percentage (0‑100)
 *  - color?: optional tailwind color class for the progress (e.g., 'primary')
 */
const SkillBadge = ({ name, level, color = 'primary' }) => {
  // Ensure level stays within 0‑100
  const clamped = Math.max(0, Math.min(100, level));

  // No visual progress arc – only a sleek border and centered skill name
  // The level is kept for accessibility (tooltip) but not displayed as an arc.


  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="relative flex items-center justify-center w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-yellow-400/70 border-[0.5px] border-white/10 backdrop-blur-sm"
    >
      {/* No radial overlay – clean glass‑morphed circle */}
      {/* Inner circle – holds the skill name */}
      <div className="relative z-20 w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-zinc-900/80 flex items-center justify-center overflow-hidden">
        <span className="text-xs sm:text-sm font-medium text-white text-center leading-none" title={`${clamped}%`}>{name}</span>
      </div>
    </motion.div>
  );
};

export default SkillBadge;
