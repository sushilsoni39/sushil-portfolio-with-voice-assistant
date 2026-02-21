/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Code2, 
  Briefcase, 
  GraduationCap, 
  ChevronRight, 
  Terminal,
  MessageSquare,
  Cpu,
  Database,
  Cloud,
  Layers,
  Phone
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import VoiceAgent from './components/VoiceAgent';

// --- Data ---
const EXPERIENCE = [
  {
    title: "Senior Member of Technical Staff",
    company: "Oracle",
    period: "Sept 2024 - Present",
    project: "OCUA (Oracle Communication Unified Assurance)",
    tech: ["JAVA", "Helidon MP", "Gradle", "Kafka", "Pulsar", "Docker", "Kubernetes"],
    responsibilities: [
      "Taking ownership of microservices.",
      "Requirement gathering, Analysis, Designing, Development, Testing of projects.",
      "Handling CSAT, CPU releases and bugs.",
      "Mentoring Interns and Juniors."
    ]
  },
  {
    title: "Member of Technical Staff",
    company: "Oracle",
    period: "Sept 2022 - Sept 2024",
    project: "OCUA",
    tech: ["JAVA", "Helidon MP", "Gradle", "Kafka", "Pulsar", "Docker", "Kubernetes"],
    responsibilities: [
      "Analyzing and Designing the flow for new features.",
      "Writing unit tests using Junit5 framework.",
      "Deploying image in the Kubernetes pod and testing in VMs."
    ]
  },
  {
    title: "Associate Staff Engineer",
    company: "Oracle",
    period: "Sept 2020 - Sept 2022",
    project: "DX4C (Digital Experience For Communication)",
    tech: ["JAVA", "SpringBoot", "Gradle", "Kafka", "Helidon", "CI/CD", "Docker"],
    responsibilities: [
      "Implementing features in spring-boot/Helidon using Kafka message queues.",
      "Writing unit tests using Spock framework.",
      "Configuring CI/CD pipelines."
    ]
  }
];

const SKILLS = [
  { category: "Languages", items: ["Java", "C++", "Python", "Go", "SQL"], icon: <Code2 className="w-4 h-4" /> },
  { category: "Frameworks", items: ["Spring Boot", "Helidon MP", "Hibernate", "JUnit5", "Spock"], icon: <Layers className="w-4 h-4" /> },
  { category: "Infrastructure", items: ["Docker", "Kubernetes", "AWS", "GCP", "Jenkins", "GitLab"], icon: <Cloud className="w-4 h-4" /> },
  { category: "Data/Messaging", items: ["Kafka", "Pulsar", "PostgreSQL", "Redis", "MongoDB"], icon: <Database className="w-4 h-4" /> }
];

export default function App() {
  const [isVoiceAgentOpen, setIsVoiceAgentOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-zinc-300 font-sans selection:bg-emerald-500/30">
      {/* Background Atmosphere */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-emerald-900/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-900/10 blur-[120px] rounded-full" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-black/50 backdrop-blur-md border-b border-zinc-900">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-emerald-500 flex items-center justify-center text-black font-bold">S</div>
            <span className="font-mono text-sm tracking-tighter text-white">SUSHIL.DEV</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-xs font-mono uppercase tracking-widest">
            <a href="#about" className="hover:text-emerald-400 transition-colors">About</a>
            <a href="#experience" className="hover:text-emerald-400 transition-colors">Experience</a>
            <a href="#skills" className="hover:text-emerald-400 transition-colors">Skills</a>
            <a href="#contact" className="hover:text-emerald-400 transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      <main className="relative z-10 max-w-6xl mx-auto px-6 pt-32 pb-24">
        {/* Hero Section */}
        <section id="about" className="mb-32">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-mono uppercase tracking-widest mb-6">
              <Terminal className="w-3 h-3" /> Senior Software Engineer @ Oracle
            </div>
            <h1 className="text-6xl md:text-8xl font-bold text-white mb-8 tracking-tighter">
              SUSHIL <span className="text-zinc-600">KUMAR</span>
            </h1>
            <p className="text-xl text-zinc-400 leading-relaxed mb-10">
              Senior Software Engineer with 5+ years in Java backend and microservices. 
              Specializing in designing and deploying high-performance distributed systems 
              using Spring Boot, Helidon, Kafka, and Kubernetes.
            </p>
            <div className="flex flex-wrap gap-4">
              <a 
                href="https://linkedin.com/in/sushil-kumar-b4b32676/" 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-white text-black rounded-full font-medium hover:bg-emerald-400 transition-all"
              >
                <Linkedin className="w-4 h-4" /> LinkedIn
              </a>
              <a 
                href="https://github.com/sushilsoni39" 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-zinc-900 border border-zinc-800 rounded-full font-medium hover:border-zinc-600 transition-all"
              >
                <Github className="w-4 h-4" /> GitHub
              </a>
            </div>
          </motion.div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="mb-32">
          <div className="flex items-center gap-4 mb-12">
            <Briefcase className="w-6 h-6 text-emerald-400" />
            <h2 className="text-3xl font-bold text-white tracking-tight">Professional Experience</h2>
            <div className="flex-1 h-px bg-zinc-900" />
          </div>

          <div className="space-y-12">
            {EXPERIENCE.map((exp, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative pl-8 border-l border-zinc-900"
              >
                <div className="absolute left-[-5px] top-0 w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white">{exp.title}</h3>
                    <p className="text-emerald-400 font-mono text-sm">{exp.company} &bull; {exp.project}</p>
                  </div>
                  <span className="text-xs font-mono text-zinc-500 mt-2 md:mt-0">{exp.period}</span>
                </div>
                <ul className="space-y-2 mb-6">
                  {exp.responsibilities.map((res, rIdx) => (
                    <li key={rIdx} className="flex items-start gap-2 text-sm text-zinc-400">
                      <ChevronRight className="w-4 h-4 text-emerald-500/50 mt-0.5 flex-shrink-0" />
                      {res}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  {exp.tech.map((t, tIdx) => (
                    <span key={tIdx} className="px-2 py-1 rounded bg-zinc-900 border border-zinc-800 text-[10px] font-mono text-zinc-500 uppercase">
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="mb-32">
          <div className="flex items-center gap-4 mb-12">
            <Cpu className="w-6 h-6 text-emerald-400" />
            <h2 className="text-3xl font-bold text-white tracking-tight">Technical Arsenal</h2>
            <div className="flex-1 h-px bg-zinc-900" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SKILLS.map((skill, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -5 }}
                className="p-6 rounded-2xl bg-zinc-900/30 border border-zinc-800/50 backdrop-blur-sm"
              >
                <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-4">
                  {skill.icon}
                </div>
                <h3 className="font-bold text-white mb-4">{skill.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item, iIdx) => (
                    <span key={iIdx} className="text-xs text-zinc-500 font-mono">{item}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="mb-32">
          <div className="flex items-center gap-4 mb-12">
            <GraduationCap className="w-6 h-6 text-emerald-400" />
            <h2 className="text-3xl font-bold text-white tracking-tight">Education</h2>
            <div className="flex-1 h-px bg-zinc-900" />
          </div>

          <div className="p-8 rounded-2xl bg-zinc-900/30 border border-zinc-800/50 flex flex-col md:flex-row md:items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-white">Bachelor of Engineering</h3>
              <p className="text-zinc-400">JSS Science & Technology University, Mysore</p>
              <p className="text-emerald-400 font-mono text-sm mt-1">Computer Science & Engineering</p>
            </div>
            <div className="mt-4 md:mt-0 text-right">
              <span className="text-2xl font-bold text-white">8.93</span>
              <p className="text-xs font-mono text-zinc-500 uppercase tracking-widest">CGPA</p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="mb-12">
          <div className="p-12 rounded-3xl bg-emerald-500 text-black flex flex-col items-center text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tighter">Ready to build something great?</h2>
            <p className="text-black/70 text-lg mb-10 max-w-xl">
              I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a 
                href="mailto:sushilsoni39@gmail.com" 
                className="px-8 py-4 bg-black text-white rounded-full font-bold hover:scale-105 transition-transform flex items-center gap-2"
              >
                <Mail className="w-5 h-5" /> Say Hello
              </a>
              <a 
                href="tel:+919631713085" 
                className="px-8 py-4 bg-zinc-900 text-white rounded-full font-bold hover:scale-105 transition-transform flex items-center gap-2"
              >
                <Phone className="w-5 h-5" /> +91 9631713085
              </a>
              <button 
                onClick={() => setIsVoiceAgentOpen(true)}
                className="px-8 py-4 bg-white text-black rounded-full font-bold hover:scale-105 transition-transform flex items-center gap-2"
              >
                <MessageSquare className="w-5 h-5" /> Talk to my AI
              </button>
            </div>
          </div>
        </section>

        <footer className="pt-12 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-zinc-600 text-xs font-mono uppercase tracking-widest">
            &copy; {new Date().getFullYear()} Sushil Kumar &bull; Hyderabad, India
          </p>
          <div className="flex gap-6 text-zinc-500">
            <a href="https://github.com/sushilsoni39" className="hover:text-white transition-colors"><Github className="w-4 h-4" /></a>
            <a href="https://linkedin.com/in/sushil-kumar-b4b32676/" className="hover:text-white transition-colors"><Linkedin className="w-4 h-4" /></a>
          </div>
        </footer>
      </main>

      {/* Floating Voice Agent Toggle */}
      <AnimatePresence>
        {!isVoiceAgentOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setIsVoiceAgentOpen(true)}
            className="fixed bottom-6 right-6 w-14 h-14 bg-emerald-500 text-black rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-transform z-40"
          >
            <MessageSquare className="w-6 h-6" />
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-white rounded-full flex items-center justify-center">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            </div>
          </motion.button>
        )}
      </AnimatePresence>

      <VoiceAgent 
        isOpen={isVoiceAgentOpen} 
        onClose={() => setIsVoiceAgentOpen(false)} 
      />
    </div>
  );
}
