
import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  FaGithub,
  FaExternalLinkAlt,
  FaPlay
} from 'react-icons/fa';

const Projects = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const projects = [
    {

      title: 'Healthcare Research AI Platform',
      description:
        'Developed an ML binary classification system to predict client churn, identify attrition risk factors, and recommend proactive retention strategies.',
      image: '/images/Home.jpg',
      fallbackColor:
        'from-blue-950/20 via-zinc-950 to-black',
      tags: [
        'FastAPI',
        'LangChain',
        'PostgreSQL',
        'Python',
        'Generative AI',
        'RAG System',
        'GCP'
      ],
      github:
        'https://github.com/subhashdotdev/HealthCare-Research-Backend.git',
      demo:
        'https://www.loom.com/share/d950aad4cdaa4afd9503beffab8d5fd7',
    },
    {
      title: 'Real Time Music News Article RAG Application',
      description:
        'Real-time application that searches recent news articles using AI and provides concise answers with source citations, leveraging AI agents for retrieval and summarization.',
      image: '/images/proj_1.jpg',
      fallbackColor:
        'from-amber-950/20 via-zinc-950 to-black',
      tags: ['Generative AI', 'RAG System', 'LangChain', 'Graph DataBase', 'VectorDB', 'Python', 'GCP'],
      github:
        'https://github.com/subhashdotdev/Music-News-Rag-Chatbot.git',
      demo:
        'https://www.loom.com/share/10e3b2a0e0a542529e282566ad371423',
    },
    {
      title: 'Vehicle Insurance Risk Assessment using ML Models',
      description:
        'Developed an ML binary classification system to predict insurance risk, identifying key factors and recommending personalized mitigation strategies.',
      image: '/images/proj_5.jpg',
      fallbackColor:
        'from-green-950/20 via-zinc-950 to-black',
      tags: ['Machine Learning', 'Python', 'Scikit-Learn', 'Random Forest', 'AWS', 'MongoDB'],
      github:
        'https://github.com/subhashdotdev/Vehicle-Insurance-Prediction-Model.git',
      demo:
        'htps://www.youtu9WgXcQ',
    },
    {
      title: 'Multilanguage Medical Clinic Support Chatbot',
      description:
        'Developed an ML binary classification system to predict insurance risk, identifying key factors and recommending personalized mitigation strategies.',
      image: '/images/MultiLangauge_Clinic_Support.png',
      fallbackColor:
        'from-yellow-950/20 via-zinc-950 to-black',
      tags: ['Generative AI', 'RAG System', 'LangChain', 'Python', 'GCP'],
      github:
        'https://github.com/subhashdotdev/Multilanguage_Medical_Clinic_Support_Chatbot.git',
      demo:
        'https://www.loom.com/share/c4ec7f3a1e82494aa169d0c8a96fe720',
    },
    {
      title: 'HomeCare Support Agentic System',
      description:
        'Develop a Multi-Agent AI system to support homecare patients by continuously monitoring vitals, detecting anomalies, and automatically coordinating emergency responses through voice-based interactions.',
      image: '/images/HomeCare_Support.jpg',
      fallbackColor:
        'from-green-950/20 via-zinc-950 to-black',
      tags: ['Generative AI', 'Multi-Agent AI', 'LangChain', 'LangGraph', 'PostgreSQL', 'Python', 'VectorDB'],
      github:
        'https://github.com/subhashdotdev/HomeCare_Support_Agentic_System.git',
      demo:
        'https://www.loom.com/share/731e1602a59f47ca9063027e291cc6e6',
    },
  ];

  return (
    <section
      id="projects"
      className="relative py-24 bg-black/90 overflow-hidden"
      ref={ref}
    >
      <div className="relative z-10 max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-14">
          <span className="text-primary font-bold text-xs tracking-[4px] uppercase block mb-2">
            Projects
          </span>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            My Portfolio Projects
          </h2>

          <p className="text-sm text-white/50 max-w-2xl mx-auto mt-4 leading-relaxed">
            A showcase of scalable AI/ML solutions,
            Generative AI applications, RAG systems,
            and intelligent AI agents built to solve
            real-world business challenges.
          </p>

          <div className="w-16 h-1 bg-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: idx * 0.12,
              }}
              whileHover={{ y: -6 }}
              className="
                group
                bg-white/5
                border
                border-white/10
                rounded-2xl
                overflow-hidden
                hover:border-primary/30
                transition-all
                duration-300
                flex
                flex-col
                h-full
                backdrop-blur-sm
              "
            >

              {/* Image Section */}
              <div className="h-48 relative overflow-hidden bg-zinc-950">

                {/* Gradient Overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-tr ${project.fallbackColor} opacity-80 z-0`}
                />

                {/* Project Image */}
                <img
                  src={project.image}
                  alt={project.title}
                  className="
                    absolute
                    inset-0
                    w-full
                    h-full
                    object-cover
                    opacity-60
                    group-hover:scale-110
                    transition-transform
                    duration-700
                  "
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />

                {/* Tags */}
                <div className="absolute bottom-4 left-4 z-20 flex flex-wrap gap-2">
                  {project.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="
                        bg-black/85
                        border
                        border-white/10
                        text-primary
                        text-[10px]
                        font-semibold
                        tracking-wider
                        px-2.5
                        py-1
                        rounded-md
                      "
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-grow">

                {/* Title + Description */}
                <div className="flex-grow">
                  <h3 className="
                    text-lg
                    font-bold
                    text-white
                    group-hover:text-primary
                    transition-colors
                    duration-300
                    mb-3
                  ">
                    {project.title}
                  </h3>

                  <p className="
                    text-white/70
                    text-sm
                    leading-relaxed
                  ">
                    {project.description}
                  </p>
                </div>

                {/* Buttons */}
                <div className="
                  pt-5
                  mt-5
                  border-t
                  border-white/5
                  flex
                  flex-wrap
                  gap-3
                ">

                  {/* GitHub Button */}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      inline-flex
                      items-center
                      gap-2
                      text-xs
                      font-semibold
                      text-white/80
                      hover:text-primary
                      transition-all
                      duration-300
                      py-2.5
                      px-4
                      rounded-lg
                      bg-zinc-900
                      border
                      border-white/5
                      hover:border-primary/30
                      hover:-translate-y-1
                    "
                  >
                    <FaGithub className="text-sm" />
                    GitHub
                  </a>

                  {/* Demo Video Button */}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        inline-flex
                        items-center
                        gap-2
                        text-xs
                        font-semibold
                        text-black
                        bg-primary
                        hover:bg-primary/90
                        transition-all
                        duration-300
                        py-2.5
                        px-4
                        rounded-lg
                        hover:-translate-y-1
                      "
                    >
                      <FaPlay className="text-sm" />
                      View Demo Video
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="
            text-center
            mt-20
            max-w-4xl
            mx-auto
            bg-gradient-to-r
            from-zinc-950
            via-zinc-900
            to-zinc-950
            border
            border-white/5
            rounded-2xl
            p-8
            shadow-xl
          "
        >
          <h3 className="text-xl font-bold text-white mb-3">
            Want to see more work?
          </h3>

          <p className="
            text-white/60
            text-sm
            mb-6
            leading-relaxed
          ">
            I design and deploy scalable RAG pipelines,
            AI agents, LLM-powered applications,
            and cloud-based AI systems focused on
            real-world performance and business impact.
          </p>

          <a
            href="https://github.com/subhashdotdev"
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex
              items-center
              gap-2
              bg-primary
              hover:bg-primary/95
              text-black
              font-bold
              text-xs
              tracking-wider
              uppercase
              py-3.5
              px-8
              rounded-full
              transition-all
              duration-300
              hover:-translate-y-1
            "
          >
            <FaGithub className="text-sm" />
            Explore GitHub Profile
          </a>
        </motion.div>

      </div>
    </section>
  );
};

export default Projects;

