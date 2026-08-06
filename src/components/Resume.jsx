// import React from 'react';
// import { motion } from 'framer-motion';
// import { useInView } from 'react-intersection-observer';
// import { FaFileDownload } from 'react-icons/fa';
// import TimelineCard from './TimelineCard';

// const Resume = () => {
//   const { ref, inView } = useInView({
//     triggerOnce: true,
//     threshold: 0.1
//   });

//   const experienceData = [
//     {
//       date: 'Jan 2026 - Present',
//       title: 'Lead AI/ML Developer',
//       organization: 'ShvetVarni Technologies, Indore, India',
//       details: [
//         'Leading the development of scalable Healthcare Research AI platforms powered by Generative AI, RAG architectures, and LLMs.',
//         'Built end-to-end AI SaaS solutions using FastAPI, React, OpenAI models, PostgreSQL, and vector databases. Designed intelligent document ingestion pipelines, semantic search systems, and multimodal AI workflows for extracting insights from research papers.',
//         'Focused on scalable cloud deployment, API development, and high-performance AI applications.'
//       ]
//     },
//     {
//       date: 'Apr 2025 - Nov 2025',
//       title: 'AI/ML Developer',
//       organization: 'Steve’s AI Lab, Indore, India',
//       details: [
//         'Developed multilingual AI Agent systems for healthcare customer support using LangGraph, LangChain, and Large Language Models (LLMs).',
//         'Built production-grade RAG pipelines with Pinecone, contextual retrieval systems, and multi-agent workflows including intent routing, lead capture, and human escalation',
//         'Improved system scalability and performance using Redis caching, asynchronous processing, monitoring, and AI evaluation frameworks like DeepEval and RAGAS.'
//       ]
//     },
//     {
//       date: 'Jan 2024 - Mar 2025',
//       title: 'Junior AI/ML Developer',
//       organization: 'Nexwen, Bhopal, India',
//       details: [
//         'Built machine learning solutions for vehicle insurance claim prediction using Python, Scikit-learn, FastAPI, and AWS. Developed end-to-end ML pipelines, performed large-scale data analysis, and deployed production-ready APIs on cloud infrastructure.',
//         'Automated CI/CD workflows using Docker and GitHub Actions while improving model accuracy and deployment efficiency'
//       ]
//     },
//     {
//       date: 'Apr 2022 - Oct 2023',
//       title: 'Content Moderator',
//       organization: 'TaskUs India Private Limited, Indore, India',
//       details: [
//         'Managed content moderation operations for Meta projects by reviewing and analyzing user-generated content across digital platforms.',
//         'Ensured compliance with platform policies, maintained high-quality review standards, and contributed to improving platform safety and moderation workflows.'
//       ]
//     }
//   ];

//   const educationData = [
//     {
//       date: '2022-2024',
//       title: 'Master of Computer Applications (MCA)',
//       organization: 'Shri Vaishnav Vidyapeeth Vishwavidyalaya, Indore',
//       grade: 'Grade: First Class Distinction (CGPA: 7.3)'
//     },
//     {
//       date: '2016-2019',
//       title: 'Bachelor of Science (B.Sc.)',
//       organization: 'Maharaja Ranjit Singh College of Professional Sciences, Indore',
//       grade: 'Grade: First Class Distinction (CGPA: 6.2)'
//     },
//     {
//       date: '2014-2016',
//       title: 'Higher Secondary School (12th)',
//       organization: 'Government Boys Higher Secondary School, Nagda',
//       grade: 'Grade: First Class Distinction (CGPA: 8.0)'
//     },
//     {
//       date: '2012-2013',
//       title: 'Secondary School (10th)',
//       organization: 'Government Boys Higher Secondary School, Nagda',
//       grade: 'Grade: First Class Distinction (CGPA: 8.9)'
//     }
//   ];

//   return (
//     <section id="resume" className="py-24 bg-black relative" ref={ref}>
//       <div className="max-w-6xl mx-auto px-6 relative z-10">

//         {/* Header */}
//         <div className="text-center mb-12">
//           <span className="text-primary font-bold text-xs tracking-[4px] uppercase block mb-2">
//             Resume
//           </span>
//           <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
//             Work Experience & Education
//           </h2>
//           <div className="w-16 h-1 bg-primary mx-auto mt-4 rounded-full" />
//           <a
//             href="https://drive.google.com/file/d/1_h3ilvjoikotIKRckqZZPq1lq0_llMUa/view?usp=sharing"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="inline-flex items-center gap-2 bg-primary hover:bg-primary/95 text-black font-bold text-sm uppercase py-3 px-8 rounded-full mt-6 transition-all duration-300 transform hover:-translate-y-1"
//           >
//             <FaFileDownload className="text-sm" />
//             Download Resume
//           </a>
//         </div>

//         {/* Timeline Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-stretch">

//           {/* Column 1: Experience */}
//           <motion.div
//             initial={{ opacity: 0, x: -30 }}
//             animate={inView ? { opacity: 1, x: 0 } : {}}
//             transition={{ duration: 0.6 }}
//             className="flex flex-col h-full space-y-8"
//           >
//             <h3 className="text-xl sm:text-2xl font-bold text-white mb-6 border-b border-white/5 pb-2 flex items-center gap-3">
//               <span className="w-3 h-3 bg-primary rounded-full animate-ping" />
//               Work Experience
//             </h3>

//             <div className="border-l border-primary/20 pl-6 ml-2 flex flex-col flex-1 space-y-6 relative overflow-y-auto">
//               {experienceData.map((item, idx) => (
//                 <TimelineCard
//                   key={idx}
//                   date={item.date}
//                   title={item.title}
//                   organization={item.organization}
//                   details={item.details}
//                   type="experience"
//                 />
//               ))}

//               {/* Card content */}
//               <div className="bg-zinc-950/60 border border-white/5 p-6 rounded-xl hover:border-primary/20 transition-all duration-300 transform hover:-translate-y-1">
//                 <span className="inline-block text-primary text-xs font-semibold tracking-wider uppercase mb-2">
//                   {item.date}
//                 </span>
//                 <h4 className="text-md sm:text-lg font-bold text-white mb-1 group-hover:text-primary transition-colors">
//                   {item.title}
//                 </h4>
//                 <p className="text-xs text-white/50 mb-4">{item.organization}</p>
//                 <ul className="list-disc list-inside text-white/70 text-xs sm:text-sm space-y-1 pl-1">
//                   {item.details.map((detail, dIdx) => (
//                     <li key={dIdx} className="leading-relaxed">
//                       {detail}
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             </div>
//               ))}
//         </div>
//       </motion.div>

//       {/* Column 2: Education */}
//       <motion.div
//         initial={{ opacity: 0, x: 30 }}
//         animate={inView ? { opacity: 1, x: 0 } : {}}
//         transition={{ duration: 0.6, delay: 0.2 }}
//         className="flex flex-col h-full space-y-8"
//       >
//         <h3 className="text-xl sm:text-2xl font-bold text-white mb-6 border-b border-white/5 pb-2 flex items-center gap-3">
//           <span className="w-3 h-3 bg-primary rounded-full animate-ping" />
//           Education
//         </h3>

//         <div className="border-l border-primary/20 pl-6 ml-2 flex flex-col flex-1 space-y-6 relative overflow-y-auto">
//           {educationData.map((item, idx) => (
//             <TimelineCard
//               key={idx}
//               date={item.date}
//               title={item.title}
//               organization={item.organization}
//               grade={item.grade}
//               type="education"
//             />
//           ))}

//           {/* Card content */}
//           <div className="bg-zinc-950/60 border border-white/5 p-6 rounded-xl hover:border-primary/20 transition-all duration-300 transform hover:-translate-y-1">
//             <span className="inline-block text-primary text-xs font-semibold tracking-wider uppercase mb-2">
//               {item.date}
//             </span>
//             <h4 className="text-md sm:text-lg font-bold text-white mb-1 group-hover:text-primary transition-colors">
//               {item.title}
//             </h4>
//             <p className="text-xs text-white/50 mb-3">{item.organization}</p>
//             <p className="text-white/80 font-medium text-xs sm:text-sm">
//               {item.grade}
//             </p>
//           </div>
//         </div>
//               ))}
//       </div>
//     </motion.div>

//         </div >
//       </div >
//     </section >
//   );
// };

// export default Resume;


//////////////// OLD modern designe///////

////////// This is current new designe ///////////////
import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaFileDownload } from 'react-icons/fa';
import TimelineCard from './TimelineCard';

const Resume = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const experienceData = [
    {
      date: 'Jan 2026 - Present',
      title: 'Lead AI/ML Developer',
      organization: 'ShvetVarni Technologies, Indore, India',
      details: [
        'Leading the development of scalable Healthcare Research AI platforms powered by Generative AI, RAG architectures, and LLMs.',
        'Built end-to-end AI SaaS solutions using FastAPI, React, OpenAI models, PostgreSQL, and vector databases. Designed intelligent document ingestion pipelines, semantic search systems, and multimodal AI workflows for extracting insights from research papers.',
        'Focused on scalable cloud deployment, API development, and high-performance AI applications.'
      ]
    },
    {
      date: 'Apr 2025 - Nov 2025',
      title: 'AI/ML Developer',
      organization: 'Steve’s AI Lab, Indore, India',
      details: [
        'Developed multilingual AI Agent systems for healthcare customer support using LangGraph, LangChain, and Large Language Models (LLMs).',
        'Built production-grade RAG pipelines with Pinecone, contextual retrieval systems, and multi-agent workflows including intent routing, lead capture, and human escalation',
        'Improved system scalability and performance using Redis caching, asynchronous processing, monitoring, and AI evaluation frameworks like DeepEval and RAGAS.'
      ],
    },
    {
      date: 'Jan 2024 - Mar 2025',
      title: 'Junior AI/ML Developer',
      organization: 'Nexwen, Bhopal, India',
      details: [
        'Built machine learning solutions for vehicle insurance claim prediction using Python, Scikit-learn, FastAPI, and AWS. Developed end-to-end ML pipelines, performed large-scale data analysis, and deployed production-ready APIs on cloud infrastructure.',
        'Automated CI/CD workflows using Docker and GitHub Actions while improving model accuracy and deployment efficiency'
      ],
    },
    {
      date: 'Apr 2022 - Oct 2023',
      title: 'Content Moderator',
      organization: 'TaskUs India Private Limited, Indore, India',
      details: [
        'Managed content moderation operations for Meta projects by reviewing and analyzing user-generated content across digital platforms.',
        'Ensured compliance with platform policies, maintained high-quality review standards, and contributed to improving platform safety and moderation workflows.'
      ],
    },
  ];

  const educationData = [
    {
      date: '2022 - 2024',
      title: 'Master of Computer Applications',
      organization:
        'Shri Vaishnav Vidyapeeth Vishwavidyalaya, Indore',
      grade: 'Grade: First Class Distinction (CGPA: 7.3)',
    },
    {
      date: '2016 - 2019',
      title: 'Bachelor of Science',
      organization:
        'Maharaja Ranjit Singh College, Indore',
      grade: 'Grade: First Class Distinction (CGPA: 6.2)',
    },
    {
      date: '2014 - 2016',
      title: 'Higher Secondary School',
      organization:
        'Government Boys Higher Secondary School, Nagda',
      grade: 'Grade: First Class Distinction (CGPA: 8.0)',
    },
    {
      date: '2012 - 2013',
      title: 'Secondary School',
      organization:
        'Government Boys Higher Secondary School, Nagda',
      grade: 'Grade: First Class Distinction (CGPA: 8.9)',
    },
  ];

  return (
    <section
      id="resume"
      ref={ref}
      className="py-20 sm:py-24 bg-black relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-bold text-xs tracking-[5px] uppercase block mb-3">
            Resume
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
            Work Experience & Education
          </h2>

          <div className="w-24 h-[2px] bg-primary mx-auto mt-5" />

          <a
            href="https://drive.google.com/file/d/1svAmsJqxmCzfR2LD9yzZ6-BflFlS6dxS/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex
              items-center
              gap-2
              bg-primary
              hover:bg-primary/90
              text-black
              font-bold
              text-sm
              uppercase
              py-3
              px-7
              rounded-full
              mt-8
              transition-all
              duration-300
              hover:scale-105
            "
          >
            <FaFileDownload className="text-sm" />
            Download Resume
          </a>
        </div>

        {/* Experience Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl sm:text-3xl font-bold text-white">
              Experience
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {experienceData.map((item, idx) => (
              <TimelineCard
                key={idx}
                date={item.date}
                title={item.title}
                organization={item.organization}
                details={item.details}
                type="experience"
              />
            ))}
          </div>
        </motion.div>

        {/* Education Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl sm:text-3xl font-bold text-white">
              Education
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {educationData.map((item, idx) => (
              <TimelineCard
                key={idx}
                date={item.date}
                title={item.title}
                organization={item.organization}
                grade={item.grade}
                type="education"
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Resume;