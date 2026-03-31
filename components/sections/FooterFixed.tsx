"use client"

import { motion } from "framer-motion"
import { personalInfo } from "@/data/personal"
import { Github, Linkedin, Mail, Download, Terminal, ArrowUp } from "lucide-react"

export function FooterFixed() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  
  return (
    <footer className="relative bg-black border-t border-matrix-green/30 py-12">
      <div className="cyber-grid opacity-10" />
      
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="terminal-panel">
          <div className="matrix-window-header mb-8">
            <div className="matrix-window-dot" />
            <div className="matrix-window-dot" />
            <div className="matrix-window-dot" />
            <span className="text-matrix-green font-mono text-sm ml-2">$ footer --info</span>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <div className="flex items-center gap-2 text-matrix-green font-mono mb-4">
                <Terminal size={20} />
                <span>Conexiones</span>
              </div>
              
              <div className="space-y-3">
                <a
                  href={personalInfo.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-300 hover:text-matrix-green font-mono text-sm transition-colors group"
                >
                  <Github size={16} className="group-hover:animate-pulse" />
                  <span>GitHub</span>
                  <span className="text-matrix-green/50">→</span>
                </a>
                
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-300 hover:text-matrix-green font-mono text-sm transition-colors group"
                >
                  <Linkedin size={16} className="group-hover:animate-pulse" />
                  <span>LinkedIn</span>
                  <span className="text-matrix-green/50">→</span>
                </a>
                
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center gap-3 text-gray-300 hover:text-matrix-green font-mono text-sm transition-colors group"
                >
                  <Mail size={16} className="group-hover:animate-pulse" />
                  <span>Email</span>
                  <span className="text-matrix-green/50">→</span>
                </a>
                
                <a
                  href="/carta-recomendacion.pdf"
                  target="_blank"
                  className="flex items-center gap-3 text-gray-300 hover:text-matrix-green font-mono text-sm transition-colors group"
                >
                  <Download size={16} className="group-hover:animate-pulse" />
                  <span>Recomendación</span>
                  <span className="text-matrix-green/50">→</span>
                </a>
              </div>
            </motion.div>
            
            {/* Navigation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="space-y-4"
            >
              <div className="text-matrix-green font-mono mb-4">Navegación</div>
              
              <nav className="space-y-3">
                {[
                  { href: '#inicio', label: 'Inicio' },
                  { href: '#sobre-mi', label: 'Sobre Mí' },
                  { href: '#experiencia', label: 'Experiencia' },
                  { href: '#habilidades', label: 'Habilidades' },
                  { href: '#proyectos', label: 'Proyectos' },
                  { href: '#contacto', label: 'Contacto' }
                ].map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="block text-gray-300 hover:text-matrix-green font-mono text-sm transition-colors"
                  >
                    <span className="text-matrix-green/50 mr-2">$</span>
                    {link.label}
                  </a>
                ))}
              </nav>
            </motion.div>
            
            {/* System Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="space-y-4"
            >
              <div className="text-matrix-green font-mono mb-4">Sistema</div>
              
              <div className="matrix-window">
                <div className="p-3 space-y-2 font-mono text-xs">
                  <div className="text-gray-400">
                    <span className="text-matrix-green">STATUS:</span> ONLINE
                  </div>
                  <div className="text-gray-400">
                    <span className="text-matrix-green">VERSION:</span> 2025.1.0
                  </div>
                  <div className="text-gray-400">
                    <span className="text-matrix-green">UPTIME:</span> {new Date().getFullYear() - 2020} años
                  </div>
                  <div className="text-gray-400">
                    <span className="text-matrix-green">LOCATION:</span> {personalInfo.location}
                  </div>
                  <div className="flex items-center gap-2 pt-2">
                    <div className="w-2 h-2 bg-matrix-green rounded-full animate-pulse" />
                    <span className="text-matrix-green">DISPONIBLE</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
          
          {/* Footer Bottom */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="border-t border-matrix-green/30 pt-8 mt-8 flex flex-col sm:flex-row justify-between items-center gap-4"
          >
            <div className="text-gray-400 font-mono text-sm">
              © 2025 {personalInfo.name}. Todos los derechos reservados.
            </div>
            
            <div className="flex items-center gap-4">
              <div className="text-gray-400 font-mono text-xs">
                Construido con React & Next.js
              </div>
              
              <button
                onClick={scrollToTop}
                className="flex items-center gap-2 px-3 py-2 border border-matrix-green/30 text-matrix-green hover:bg-matrix-green hover:text-black font-mono text-xs transition-all duration-300 rounded group"
              >
                <ArrowUp size={14} className="group-hover:animate-bounce" />
                $ cd ~
              </button>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Matrix rain effect overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <div className="cyber-grid" />
      </div>
    </footer>
  )
}