"use client"

import { motion } from "framer-motion"
import { personalInfo } from "@/data/personal"
import { User, MapPin, Globe, Code, Download } from "lucide-react"

export function AboutSection() {
  return (
    <section id="sobre-mi" className="min-h-screen py-20 relative">
      <div className="cyber-grid" />
      
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="terminal-panel"
        >
          <div className="matrix-window-header mb-8">
            <div className="matrix-window-dot" />
            <div className="matrix-window-dot" />
            <div className="matrix-window-dot" />
            <span className="text-matrix-green font-mono text-sm ml-2">$ cat about.txt</span>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-2 space-y-6"
            >
              <div className="flex items-center gap-3 mb-6">
                <User className="text-matrix-green" size={28} />
                <h2 className="text-3xl font-mono font-bold text-matrix-green glitch-text">Sobre Mí</h2>
              </div>
              
              <div className="space-y-4 text-gray-300 font-mono leading-relaxed">
                {personalInfo.longDescription.split('\n\n').map((paragraph, index) => (
                  <motion.p
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * index }}
                    className="text-sm lg:text-base"
                  >
                    <span className="text-matrix-green mr-2">></span>
                    {paragraph}
                  </motion.p>
                ))}
              </div>
              
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
                className="pt-6 border-t border-matrix-green/30"
              >
                <div className="flex items-center gap-2 text-matrix-green font-mono mb-4">
                  <Code size={20} />
                  <span>Filosofía de Desarrollo:</span>
                </div>
                <p className="text-gray-300 font-mono text-sm italic">
                  <span className="text-matrix-green">"</span>
                  El código limpio no es solo funcional, es arte digital que trasciende el tiempo.
                  <span className="text-matrix-green">"</span>
                </p>
              </motion.div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="space-y-6"
            >
              <div className="matrix-window">
                <div className="matrix-window-header">
                  <div className="matrix-window-dot" />
                  <div className="matrix-window-dot" />
                  <div className="matrix-window-dot" />
                  <span className="text-matrix-green font-mono text-sm ml-2">info.sys</span>
                </div>
                
                <div className="p-4 space-y-4">
                  <div className="flex items-center gap-3">
                    <MapPin className="text-matrix-green" size={16} />
                    <div>
                      <div className="text-matrix-green font-mono text-xs">UBICACIÓN</div>
                      <div className="text-white font-mono text-sm">{personalInfo.location}</div>
                    </div>
                  </div>
                  
                  <div className="border-t border-matrix-green/30 pt-4">
                    <div className="flex items-center gap-3 mb-3">
                      <Globe className="text-matrix-green" size={16} />
                      <div className="text-matrix-green font-mono text-xs">IDIOMAS</div>
                    </div>
                    <div className="space-y-2">
                      {personalInfo.languages.map((lang, index) => (
                        <div key={index} className="flex justify-between items-center">
                          <span className="text-white font-mono text-sm">{lang.name}</span>
                          <span className="text-matrix-green font-mono text-xs border border-matrix-green/30 px-2 py-1 rounded">
                            {lang.level}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="border-t border-matrix-green/30 pt-4">
                    <div className="text-matrix-green font-mono text-xs mb-2">DISPONIBILIDAD</div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-matrix-green rounded-full animate-pulse" />
                      <span className="text-white font-mono text-sm">Activo</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="w-full"
              >
                <a
                  href="/carta-recomendacion.pdf"
                  target="_blank"
                  className="flex items-center justify-center gap-2 w-full py-3 border border-matrix-green text-matrix-green font-mono hover:bg-matrix-green hover:text-black transition-all duration-300 rounded group"
                >
                  <Download size={16} className="group-hover:animate-bounce" />
                  $ descargar_recomendación
                </a>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}