import React from 'react';
import { motion } from 'framer-motion';
import SkillBadge from './SkillBadge';
import { useInView } from 'react-intersection-observer';

const About = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const skills = [
    { name: 'Python', level: 95 },
    { name: 'JavaScript', level: 85 },
    { name: 'SQL', level: 90 },
    { name: 'FastAPI', level: 85 },
    { name: 'React.js', level: 88 },
    { name: 'Tailwind CSS', level: 82 },
    { name: 'PostgreSQL', level: 80 },
    { name: 'MongoDB', level: 83 },
    { name: 'Redis', level: 85 },
    { name: 'AI Agents', level: 85 },
    { name: 'AI Automation', level: 90 },
    { name: 'RAG', level: 85 },
    { name: 'LLMs', level: 88 },
    { name: 'Machine Learning', level: 82 },
    { name: 'Deep Learning', level: 80 },
    { name: 'Docker', level: 70 },
    { name: 'Kubernetes', level: 65 },
    { name: 'CI/CD', level: 60 },
  ];

  const profileDetails = [
    { label: 'Profile', value: 'Lead AI/ML Engineer' },
    { label: 'Domain', value: 'Healthcare, Finance, Real Estate & Digital Marketing' },
    { label: 'Education', value: 'Master of Computer Applications (MCA)' },
    { label: 'Language', value: 'English, Hindi' },
    { label: 'BI Tools', value: 'Microsoft Power BI, Excel' },
    { label: 'Other Skills', value: 'Git & Github, Linux, Github Actions, AWS, GCP, Slack, Notion, JIRA' },
    { label: 'Interest', value: 'Explore New Technologies, Traveling, Coding' }
  ];

  return (
    <section id="about" className="py-16 sm:py-24 bg-zinc-950/80 relative" ref={ref}>
      <div className="absolute inset-0 bg-[radial-gradient(#1e1e1e_1px,transparent_1px)] [background-size:20px_20px] opacity-25 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Left Column: Photo Card & Skills */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 bg-black/40 border border-white/5 p-8 rounded-2xl backdrop-blur-sm"
          >
            <div className="flex flex-col sm:flex-row gap-6 mb-8 items-center sm:items-start">
              {/* Profile Image with modern glowing border */}
              <div className="w-40 h-40 sm:w-32 sm:h-32 rounded-xl overflow-hidden border-2 border-primary/30 shrink-0 relative group shadow-lg mt-2">
                <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-300" />
                <img
                  src="/images/Subhash_PortFoliyoImg.jpeg"
                  alt="Subhash Prajapat"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=300&q=80';
                  }}
                />
              </div>

              {/* Core Info */}
              <div className="text-center sm:text-left space-y-2">
                <h3 className="text-xl font-bold text-white">Subhash Prajapat</h3>
                <p className="text-xs text-white/50 tracking-wider uppercase">Lead AI/ML Engineer</p>
                <div className="text-sm space-y-1 text-white/70">
                  <p><span className="font-semibold text-primary">Age:</span> 27</p>
                  <p className="leading-tight"><span className="font-semibold text-primary">Address:</span> Indore,Madhya Pradesh, India</p>
                </div>
              </div>
            </div>

            {/* Skills Panel */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
              {skills.map((skill, idx) => (
                <SkillBadge key={idx} name={skill.name} level={skill.level} />
              ))}
            </div>
          </motion.div>

          {/* Right Column: Bio & Metadata List */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7 space-y-8"
          >
            {/* Title */}
            <div>
              <span className="text-primary font-bold text-xs tracking-[4px] uppercase block mb-2">
                About Me
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
                Transforming AI Innovation into Real-World Impact
              </h2>
            </div>

            {/* Bio Paragraphs */}
            <div className="text-white/70 text-sm sm:text-base leading-relaxed space-y-4">
              <p>
                I am a passionate AI/ML Engineer specializing in building scalable, production-grade AI systems using Generative AI, Large Language Models (LLMs), RAG architectures, and AI Agents. I focus on designing intelligent solutions that solve real-world challenges and create measurable business impact.
              </p>

              <p>
                My experience spans end-to-end AI development — from data pipelines and semantic search to model integration, API development, cloud deployment, and performance optimization. I have worked on building healthcare research SaaS platforms, multilingual AI agents, and intelligent chatbot systems using technologies such as FastAPI, LangChain, LangGraph, vector databases, AWS, and GCP.
              </p>
              <p>
                I am passionate about exploring emerging AI technologies and creating reliable, scalable, and high-performance applications that bridge innovation with practical business needs.
              </p>
            </div>

            {/* Structured details list */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-white/5 pt-6">
              {profileDetails.map((detail, index) => (
                <div key={index} className="flex flex-col text-sm border-b border-white/5 pb-2">
                  <span className="text-primary font-semibold text-xs tracking-wider uppercase mb-1">
                    {detail.label}
                  </span>
                  <span className="text-white/80 font-medium">
                    {detail.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Link buttons */}
            <div className="pt-4 flex items-center gap-4">
              <span className="text-xs text-white/50 uppercase tracking-[2px]">Find me on:</span>
              <a
                href="https://www.linkedin.com/in/subhash-prajapat-420481218"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#0077b5] text-white hover:bg-[#0077b5]/90 font-semibold text-xs tracking-wider uppercase py-3 px-6 rounded-full transition-all duration-300 transform hover:-translate-y-1 shadow-md"
              >
                LinkedIn
              </a>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
