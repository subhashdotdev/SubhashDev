// // src/components/TimelineCard.jsx
// import React from 'react';
// import { motion } from 'framer-motion';
// import { FaBriefcase, FaGraduationCap } from 'react-icons/fa';

// /**
//  * Reusable card for timeline items (experience & education).
//  * Props:
//  *  - date: string
//  *  - title: string
//  *  - organization: string
//  *  - details?: string[] (for experience)
//  *  - grade?: string (for education)
//  *  - type: 'experience' | 'education'
//  */
// const TimelineCard = ({ date, title, organization, details, grade, type }) => {
//   const Icon = type === 'experience' ? FaBriefcase : FaGraduationCap;
//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 10 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true, amount: 0.2 }}
//       transition={{ duration: 0.5, ease: 'easeOut' }}
//       className="bg-zinc-950/60 border border-white/5 p-6 rounded-xl hover:border-primary/20 transition-all duration-300 transform hover:-translate-y-1 shadow-lg"
//     >
//       <span className="inline-block text-primary text-xs font-semibold tracking-wider uppercase mb-2">
//         {date}
//       </span>
//       <h4 className="text-md sm:text-lg font-bold text-white mb-1 flex items-center gap-2 group-hover:text-primary transition-colors">
//         <Icon className="text-primary" />
//         {title}
//       </h4>
//       <p className="text-xs text-white/50 mb-3">{organization}</p>
//       {type === 'experience' && details && (
//         <ul className="list-disc list-inside text-white/70 text-xs sm:text-sm space-y-1 pl-1">
//           {details.map((d, i) => (
//             <li key={i} className="leading-relaxed">
//               {d}
//             </li>
//           ))}
//         </ul>
//       )}
//       {type === 'education' && grade && (
//         <p className="text-white/80 font-medium text-xs sm:text-sm">{grade}</p>
//       )}
//     </motion.div>
//   );
// };

// export default TimelineCard;


////////// OLD Design  ////////// 

import React from 'react';
import { motion } from 'framer-motion';
import { FaBriefcase, FaGraduationCap } from 'react-icons/fa';

const TimelineCard = ({
  date,
  title,
  organization,
  details,
  grade,
  type,
}) => {
  const Icon =
    type === 'experience' ? FaBriefcase : FaGraduationCap;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="
        group
        relative
        bg-[#111111]
        border border-zinc-800
        hover:border-primary/40
        rounded-sm
        p-5 sm:p-6
        transition-all
        duration-300
        hover:-translate-y-2
        hover:shadow-2xl
        h-full
        overflow-hidden
      "
    >
      {/* Top Glow */}
      <div className="absolute inset-x-0 top-0 h-[2px] bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

      {/* Date */}
      <span className="inline-block text-primary text-sm font-extrabold mb-3">
        {date}
      </span>

      {/* Title */}
      <h3 className="flex items-start gap-3 text-lg sm:text-xl font-bold text-white leading-snug mb-3">
        <Icon className="text-primary mt-1 shrink-0" />
        <span className="group-hover:text-primary transition-colors duration-300">
          {title}
        </span>
      </h3>

      {/* Organization */}
      <p className="text-[11px] sm:text-xs uppercase tracking-[2px] text-zinc-500 mb-5 leading-relaxed">
        {organization}
      </p>

      {/* Experience Content */}
      {type === 'experience' && details && (
        <ul className="space-y-3">
          {details.map((item, index) => (
            <li
              key={index}
              className="flex items-start text-sm text-zinc-300 leading-relaxed"
            >
              <span className="text-primary mr-2 mt-[2px]">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}

      {/* Education Content */}
      {type === 'education' && grade && (
        <p className="text-sm text-zinc-300 leading-relaxed">
          {grade}
        </p>
      )}
    </motion.div>
  );
};

export default TimelineCard;
