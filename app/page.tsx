"use client"

import { Header } from "@/components/sections/Header"
import { BackgroundEffects } from "@/components/sections/BackgroundEffects"
import { HeroSection } from "@/components/sections/HeroSection"
import { AboutSection } from "@/components/sections/AboutSection"
import { SkillsSection } from "@/components/sections/SkillsSection"
import { FooterFixed } from "@/components/sections/FooterFixed"
import { motion } from "framer-motion"
import { personalInfo } from "@/data/personal"
import { skills } from "@/data/skills"
import { projects } from "@/data/projects"
import { experience } from "@/data/experience"
import { useForm } from "@formspree/react"
import { Terminal, Briefcase, FolderOpen, Mail, Github, Linkedin, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

const ExperienceSection = () => {
  return (
    <section id="experiencia" className="min-h-screen py-20 relative">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="terminal-panel mb-12"
        >
          <div className="flex items-center gap-3 mb-8">
            <Briefcase className="text-matrix-green" size={28} />
            <h2 className="text-3xl font-mono font-bold text-matrix-green glitch-text">$ cat experience.log</h2>
          </div>
          
          <div className="space-y-8">
            {experience.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="border border-matrix-green/30 bg-black/50 p-6 rounded-lg backdrop-blur-sm hover:bg-matrix-dark/30 transition-all duration-300"
              >
                <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start mb-4">
                  <div>
                    <h3 className="text-xl font-mono font-bold text-white mb-1">{exp.title}</h3>
                    <p className="text-matrix-green font-mono text-lg">{exp.company}</p>
                    <p className="text-gray-400 font-mono text-sm">{exp.location}</p>
                  </div>
                  <span className="text-matrix-green font-mono text-sm border border-matrix-green/30 px-3 py-1 rounded mt-2 lg:mt-0">
                    {exp.period}
                  </span>
                </div>
                
                <ul className="space-y-2 mb-4">
                  {exp.description.map((desc, i) => (
                    <li key={i} className="text-gray-300 font-mono text-sm flex items-start">
                      <span className="text-matrix-green mr-2">></span>
                      {desc}
                    </li>
                  ))}
                </ul>
                
                <div className="flex flex-wrap gap-2">
                  {exp.tech.map((tech, i) => (
                    <span key={i} className="px-2 py-1 bg-matrix-dark border border-matrix-green/30 text-matrix-green text-xs font-mono rounded">
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

const ProjectsSection = () => {
  return (
    <section id="proyectos" className="min-h-screen py-20 relative">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="terminal-panel mb-12"
        >
          <div className="flex items-center gap-3 mb-8">
            <FolderOpen className="text-matrix-green" size={28} />
            <h2 className="text-3xl font-mono font-bold text-matrix-green glitch-text">$ ls -la projects/</h2>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="border border-matrix-green/30 bg-black/50 p-6 rounded-lg backdrop-blur-sm hover:bg-matrix-dark/30 transition-all duration-300 group"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-mono font-bold text-white group-hover:text-matrix-green transition-colors">
                    {project.title}
                  </h3>
                  <span className="text-matrix-green font-mono text-xs border border-matrix-green/30 px-2 py-1 rounded">
                    {project.year}
                  </span>
                </div>
                
                <p className="text-gray-300 font-mono text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="px-2 py-1 bg-matrix-dark border border-matrix-green/30 text-matrix-green text-xs font-mono rounded">
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 font-mono text-sm">{project.company}</span>
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-matrix-green hover:text-white transition-colors"
                    >
                      <Github size={18} />
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

const ContactSection = () => {
  const [state, handleSubmit] = useForm(process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID || "xldndvle")
  
  if (state.succeeded) {
    return (
      <section id="contacto" className="min-h-screen py-20 relative flex items-center">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <div className="terminal-panel">
            <div className="text-matrix-green font-mono text-lg mb-4">$ message_sent.success</div>
            <p className="text-white font-mono">Mensaje enviado correctamente. Te responderé pronto.</p>
          </div>
        </div>
      </section>
    )
  }
  
  return (
    <section id="contacto" className="min-h-screen py-20 relative">
      <div className="max-w-2xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="terminal-panel"
        >
          <div className="flex items-center gap-3 mb-8">
            <Mail className="text-matrix-green" size={28} />
            <h2 className="text-3xl font-mono font-bold text-matrix-green glitch-text">$ vim contact.txt</h2>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-matrix-green font-mono text-sm mb-2">nombre:</label>
              <Input
                name="name"
                type="text"
                required
                className="matrix-input"
                placeholder="Tu nombre"
              />
            </div>
            
            <div>
              <label className="block text-matrix-green font-mono text-sm mb-2">email:</label>
              <Input
                name="email"
                type="email"
                required
                className="matrix-input"
                placeholder="tu@email.com"
              />
            </div>
            
            <div>
              <label className="block text-matrix-green font-mono text-sm mb-2">mensaje:</label>
              <Textarea
                name="message"
                required
                rows={5}
                className="matrix-input"
                placeholder="Escribe tu mensaje aquí..."
              />
            </div>
            
            <Button
              type="submit"
              disabled={state.submitting}
              className="matrix-button w-full"
            >
              {state.submitting ? "$ enviando..." : "$ enviar mensaje"}
            </Button>
          </form>
          
          <div className="mt-12 pt-8 border-t border-matrix-green/30">
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-matrix-green hover:text-white font-mono transition-colors"
              >
                <Github size={20} />
                GitHub
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-matrix-green hover:text-white font-mono transition-colors"
              >
                <Linkedin size={20} />
                LinkedIn
              </a>
              <a
                href="/carta-recomendacion.pdf"
                target="_blank"
                className="flex items-center gap-2 text-matrix-green hover:text-white font-mono transition-colors"
              >
                <Download size={20} />
                Recomendación
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default function Portfolio() {
  return (
    <main className="min-h-screen bg-black text-white overflow-x-hidden">
      <BackgroundEffects />
      <Header />
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <SkillsSection />
      <ProjectsSection />
      <ContactSection />
      <FooterFixed />
    </main>
  )
}