"use client"

import { motion } from "framer-motion"
import { personalInfo } from "@/data/personal"
import { Github, Linkedin, Mail, Download, Heart } from "lucide-react"

export function FooterFixed() {
  return (
    <footer className="py-16 bg-gatsby-navy/50 border-t-2 border-gatsby-gold relative overflow-hidden">
      <div className="absolute inset-0 gatsby-pattern opacity-5"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12"
          >
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-serif text-gatsby-gold mb-4">
                {personalInfo.name}
              </h3>
              <p className="text-gatsby-cream/80 mb-6">
                {personalInfo.title}
              </p>
              <div className="flex justify-center md:justify-start space-x-6">
                <motion.a
                  href={personalInfo.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="text-gatsby-gold hover:text-gatsby-cream transition-colors duration-300"
                >
                  <Github className="w-6 h-6" />
                </motion.a>
                <motion.a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, rotate: -5 }}
                  whileTap={{ scale: 0.9 }}
                  className="text-gatsby-gold hover:text-gatsby-cream transition-colors duration-300"
                >
                  <Linkedin className="w-6 h-6" />
                </motion.a>
                <motion.a
                  href={`mailto:${personalInfo.email}`}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="text-gatsby-gold hover:text-gatsby-cream transition-colors duration-300"
                >
                  <Mail className="w-6 h-6" />
                </motion.a>
              </div>
            </div>
            
            <div className="text-center">
              <h4 className="text-lg font-serif text-gatsby-gold mb-4">Enlaces Rápidos</h4>
              <nav className="space-y-2">
                <a
                  href="#inicio"
                  className="block text-gatsby-cream/80 hover:text-gatsby-gold transition-colors duration-300"
                >
                  Inicio
                </a>
                <a
                  href="#sobre-mi"
                  className="block text-gatsby-cream/80 hover:text-gatsby-gold transition-colors duration-300"
                >
                  Sobre Mí
                </a>
                <a
                  href="#experiencia"
                  className="block text-gatsby-cream/80 hover:text-gatsby-gold transition-colors duration-300"
                >
                  Experiencia
                </a>
                <a
                  href="#habilidades"
                  className="block text-gatsby-cream/80 hover:text-gatsby-gold transition-colors duration-300"
                >
                  Habilidades
                </a>
                <a
                  href="#proyectos"
                  className="block text-gatsby-cream/80 hover:text-gatsby-gold transition-colors duration-300"
                >
                  Proyectos
                </a>
                <a
                  href="#contacto"
                  className="block text-gatsby-cream/80 hover:text-gatsby-gold transition-colors duration-300"
                >
                  Contacto
                </a>
              </nav>
            </div>
            
            <div className="text-center md:text-right">
              <h4 className="text-lg font-serif text-gatsby-gold mb-4">Recursos</h4>
              <motion.a
                href="/carta-recomendacion.pdf"
                download
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 px-6 py-3 bg-gatsby-gold/20 border border-gatsby-gold text-gatsby-gold rounded-lg hover:bg-gatsby-gold hover:text-gatsby-black transition-all duration-300 mb-4"
              >
                <Download className="w-4 h-4" />
                Carta de Recomendación
              </motion.a>
              
              <div className="text-gatsby-cream/60 text-sm">
                <p className="mb-2">{personalInfo.location}</p>
                <p>Disponible para nuevos proyectos</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="border-t border-gatsby-gold/30 pt-8 text-center"
          >
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-gatsby-cream/60 text-sm">
                © 2025 {personalInfo.name}. Todos los derechos reservados.
              </p>
              
              <div className="flex items-center gap-2 text-gatsby-cream/60 text-sm">
                <span>Hecho con</span>
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <Heart className="w-4 h-4 text-gatsby-gold fill-current" />
                </motion.div>
                <span>y React + Next.js</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  )
}