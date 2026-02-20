/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Brain, 
  Cpu, 
  Database, 
  ExternalLink, 
  Github, 
  Linkedin, 
  Mail, 
  ChevronRight, 
  Terminal,
  Sparkles,
  ArrowRight,
  Menu,
  X
} from 'lucide-react';
import { PROJECTS, SKILLS, EXPERIENCE, TAILORED_SKILLS } from './constants';

const Nav = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-950/80 backdrop-blur-md border-b border-white/10 py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          <div className="w-8 h-8 bg-gradient-to-br from-sky-500 to-indigo-600 rounded-lg flex items-center justify-center">
            <Brain className="w-5 h-5 text-white" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight">DOYEON.KIM</span>
        </motion.div>

        <div className="hidden md:flex items-center gap-8">
          {['About', 'Projects', 'Skills', 'Experience'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className="text-sm font-medium text-slate-400 hover:text-white transition-colors"
            >
              {item}
            </a>
          ))}
          <button className="px-5 py-2 bg-white text-slate-950 rounded-full text-sm font-semibold hover:bg-sky-400 transition-colors">
            Contact Me
          </button>
        </div>

        <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-slate-900 border-b border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {['About', 'Projects', 'Skills', 'Experience'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`}
                  className="text-lg font-medium text-slate-400"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-sky-500/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-indigo-500/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-bold uppercase tracking-widest mb-6">
              <Sparkles className="w-3 h-3" />
              AI Solution Strategist & DT Planner
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-bold leading-[1.1] mb-6">
              Doyeon Kim <br />
              <span className="text-gradient">AI Solution Strategist</span>
            </h1>
            <p className="text-slate-400 text-lg md:text-xl max-w-xl mb-10 leading-relaxed">
              NICE평가정보의 신용 인텔리전스에 AI의 지능을 더합니다. <br />
              비즈니스 요구사항을 AI 기술로 연결하여 실질적인 가치를 창출하는 솔루션을 기획합니다.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#projects" className="px-8 py-4 bg-gradient-to-r from-sky-500 to-indigo-600 text-white rounded-xl font-bold flex items-center gap-2 hover:shadow-lg hover:shadow-sky-500/20 transition-all group">
                View Projects
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#skills" className="px-8 py-4 glass-card text-white font-bold flex items-center gap-2 hover:bg-white/10 transition-all">
                Core Expertise
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative z-10 animate-float">
              <div className="glass-card p-8 border-white/20 relative overflow-hidden">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <div className="ml-auto text-xs font-mono text-slate-500">ai_strategist.py</div>
                </div>
                <div className="font-mono text-sm space-y-2">
                  <p className="text-sky-400">class AISolutionStrategist:</p>
                  <p className="pl-4 text-slate-300">def __init__(self):</p>
                  <p className="pl-8 text-slate-300">self.name = "Doyeon Kim"</p>
                  <p className="pl-8 text-slate-300">self.focus = ["GenAI", "Strategy", "UX"]</p>
                  <p className="pl-4 text-slate-300">def plan_solution(self, business_needs):</p>
                  <p className="pl-8 text-indigo-400">return self.ai_vision.bridge(business_needs)</p>
                </div>
              </div>
            </div>
            {/* Decorative circles */}
            <div className="absolute -top-10 -right-10 w-40 h-40 border border-white/10 rounded-full" />
            <div className="absolute -bottom-20 -left-20 w-64 h-64 border border-white/5 rounded-full" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

interface ProjectCardProps {
  project: any;
  index: number;
  key?: React.Key;
}

const ProjectCard = ({ project, index }: ProjectCardProps) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4 }}
      className="group relative"
    >
      <div className="glass-card h-full p-8 hover:bg-white/10 transition-all duration-500 group-hover:-translate-y-2 border-white/5 hover:border-white/20">
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${project.color} flex items-center justify-center mb-6 text-white shadow-lg`}>
          {project.icon}
        </div>
        <div className="text-xs font-bold text-sky-400 mb-2 tracking-widest uppercase">{project.client}</div>
        <h3 className="text-xl font-bold mb-4 group-hover:text-sky-400 transition-colors">{project.title}</h3>
        <p className="text-slate-400 text-sm leading-relaxed mb-6 line-clamp-3">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag: string) => (
            <span key={tag} className="text-[10px] font-bold px-2 py-1 rounded bg-white/5 border border-white/10 text-slate-300">
              {tag}
            </span>
          ))}
        </div>
        <div className="mt-auto flex items-center justify-between pt-6 border-t border-white/5">
          <span className="text-xs font-mono text-slate-500">{project.period}</span>
          <button className="text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 text-xs font-bold">
            Details <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const SkillSection = () => {
  return (
    <section id="skills" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Core Expertise</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">비즈니스 도메인 지식과 최신 AI 기술력을 결합하여 실질적인 성과를 도출합니다.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SKILLS.map((skill, i) => (
            <motion.div
              key={skill.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-6 border-white/5"
            >
              <div className="w-10 h-10 rounded-lg bg-sky-500/10 flex items-center justify-center text-sky-400 mb-6">
                {skill.icon}
              </div>
              <h4 className="font-bold mb-4 text-white">{skill.category}</h4>
              <ul className="space-y-3">
                {skill.items.map((item) => (
                  <li key={item} className="text-sm text-slate-400 flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-sky-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-24 bg-slate-900/50">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-3xl font-display font-bold mb-12 text-center">Professional Journey</h2>
        <div className="space-y-12">
          {EXPERIENCE.map((exp, i) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative pl-8 border-l border-white/10"
            >
              <div className="absolute left-[-5px] top-0 w-[10px] h-[10px] rounded-full bg-sky-500 shadow-[0_0_10px_rgba(14,165,233,0.5)]" />
              <div className="flex flex-wrap justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-white">{exp.company}</h3>
                  <p className="text-sky-400 font-medium">{exp.role}</p>
                </div>
                <span className="text-sm font-mono text-slate-500 bg-white/5 px-3 py-1 rounded-full">{exp.period}</span>
              </div>
              <p className="text-slate-400 leading-relaxed">
                {exp.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:row justify-between items-center gap-8">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-sky-500 rounded flex items-center justify-center">
            <Brain className="w-4 h-4 text-white" />
          </div>
          <span className="font-display font-bold">DOYEON.KIM</span>
        </div>
        <div className="flex gap-6">
          <a href="#" className="text-slate-400 hover:text-white transition-colors"><Github className="w-5 h-5" /></a>
          <a href="#" className="text-slate-400 hover:text-white transition-colors"><Mail className="w-5 h-5" /></a>
        </div>
        <p className="text-slate-500 text-sm">© 2026 Doyeon Kim. Built for NICE Evaluation Information.</p>
      </div>
    </footer>
  );
};

export default function App() {
  const [filter, setFilter] = useState('All');
  
  const filteredProjects = PROJECTS.filter(project => 
    filter === 'All' ? true : project.category === filter
  );

  return (
    <div className="selection:bg-sky-500/30">
      <Nav />
      <main>
        <Hero />

        <section className="py-24 bg-slate-900/30">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-display font-bold mb-4 italic">Core Strengths for AI Innovation</h2>
              <p className="text-slate-400 max-w-2xl mx-auto">NICE평가정보의 AI 솔루션 기획 및 개발을 성공으로 이끌 저의 핵심 전문성입니다.</p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {TAILORED_SKILLS.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-card p-8 border-white/5 hover:border-sky-500/30 transition-all relative overflow-hidden group"
                >
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <h4 className="text-xl font-bold mb-4 text-white">{item.title}</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
        
        <section id="projects" className="py-24 bg-slate-950">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div>
                <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Project Portfolio</h2>
                <p className="text-slate-400 max-w-xl">금융, 제조, 공공 등 다양한 산업 분야에서 수행한 AI 및 데이터 기반 프로젝트 리스트입니다.</p>
              </div>
              <div className="flex gap-2">
                {['All', 'AI & Data', 'Strategy'].map((cat) => (
                  <button 
                    key={cat}
                    onClick={() => setFilter(cat)}
                    className={`px-4 py-2 rounded-lg border text-xs font-bold transition-all ${
                      filter === cat 
                        ? 'bg-sky-500/20 border-sky-500/30 text-sky-400' 
                        : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
            
            <motion.div 
              layout
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, i) => (
                  <ProjectCard key={project.id} project={project} index={i} />
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        <SkillSection />
        <ExperienceSection />

        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-sky-500/5 to-transparent" />
          <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-8 italic">Ready to build the next <br /> <span className="text-gradient">AI Strategy?</span></h2>
            <p className="text-slate-400 text-lg mb-12">NICE평가정보와 함께 금융 솔루션의 새로운 표준을 만들어가고 싶습니다.</p>
            <button className="px-10 py-5 bg-white text-slate-950 rounded-2xl font-bold text-lg hover:bg-sky-400 transition-all shadow-xl shadow-white/10">
              Let's Connect
            </button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
