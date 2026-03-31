"use client"

import { motion } from "framer-motion"
import { Github, Linkedin, Mail, Download, Heart, ArrowUp } from "lucide-react"
import { personalInfo } from "@/data/personal"

export function FooterFixed() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative bg-gradient-to-b from-transparent to-space-dark border-t border-purple-500/20">
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute top-10 left-10 w-16 h-16 bg-gradient-to-r from-purple-500/10 to-blue-500/10 rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute top-20 right-20 w-8 h-8 bg-gradient-to-r from-blue-400/15 to-purple-400/15 rounded-full"
          animate={{
            y: [0, -10, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-10 left-1/3 w-4 h-4 bg-gradient-to-r from-yellow-400/20 to-orange-400/20 rounded-full star"
        />
      </div>

      <div className="container mx-auto px-4 py-16 relative z-10">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Left section - About */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center md:text-left"
          >
            <h3 className="text-2xl font-bold cosmic-gradient mb-4">
              {personalInfo.name}
            </h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              {personalInfo.title} apasionado por crear soluciones innovadoras y experiencias digitales excepcionales.
            </p>
            <div className="flex justify-center md:justify-start">
              <motion.a
                href="/carta-recomendacion.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500/20 to-blue-500/20 text-purple-300 border border-purple-400/30 rounded-full hover:border-purple-400/50 hover:bg-purple-500/30 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Download className="w-4 h-4" />
                Carta de Recomendación
              </motion.a>
            </div>
          </motion.div>

          {/* Center section - Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center"
          >
            <h4 className="text-lg font-semibold text-white mb-6">Navegación</h4>
            <nav className="space-y-3">
              {[
                { href: "#inicio", label: "Inicio" },
                { href: "#sobre-mi", label: "Sobre Mí" },
                { href: "#experiencia", label: "Experiencia" },
                { href: "#habilidades", label: "Habilidades" },
                { href: "#proyectos", label: "Proyectos" },
                { href: "#contacto", label: "Contacto" }
              ].map((link, index) => (
                <motion.div key={link.href}>
                  <a
                    href={link.href}
                    className="block text-gray-400 hover:text-purple-300 transition-colors duration-300 hover:translate-x-1 transform"
                    whileHover={{ x: 4 }}
                  >
                    {link.label}
                  </a>
                </motion.div>
              ))}
            </nav>
          </motion.div>

          {/* Right section - Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-center md:text-right"
          >
            <h4 className="text-lg font-semibold text-white mb-6">Conectemos</h4>
            <div className="space-y-4">
              <motion.a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-3 text-gray-400 hover:text-purple-300 transition-all duration-300 group justify-center md:justify-end"
                whileHover={{ x: -4 }}
              >
                <Mail className="w-4 h-4 group-hover:scale-110 transition-transform" />
                <span>{personalInfo.email}</span>
              </motion.a>
              
              <motion.a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-400 hover:text-blue-400 transition-all duration-300 group justify-center md:justify-end"
                whileHover={{ x: -4 }}
              >
                <Linkedin className="w-4 h-4 group-hover:scale-110 transition-transform" />
                <span>LinkedIn</span>
              </motion.a>
              
              <motion.a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-400 hover:text-gray-300 transition-all duration-300 group justify-center md:justify-end"
                whileHover={{ x: -4 }}
              >
                <Github className="w-4 h-4 group-hover:scale-110 transition-transform" />
                <span>@{personalInfo.github}</span>
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Social media links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex justify-center mb-8"
        >
          <div className="flex gap-6">
            <motion.a
              href={personalInfo.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 bg-space-card backdrop-blur-sm border border-purple-500/20 rounded-full flex items-center justify-center hover:border-purple-400/40 hover:bg-purple-500/20 transition-all duration-300 group"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.9 }}
            >
              <Github className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
            </motion.a>
            
            <motion.a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 bg-space-card backdrop-blur-sm border border-blue-500/20 rounded-full flex items-center justify-center hover:border-blue-400/40 hover:bg-blue-500/20 transition-all duration-300 group"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.9 }}
            >
              <Linkedin className="w-5 h-5 text-blue-400 group-hover:text-blue-300 transition-colors" />
            </motion.a>
            
            <motion.a
              href={`mailto:${personalInfo.email}`}
              className="w-12 h-12 bg-space-card backdrop-blur-sm border border-purple-500/20 rounded-full flex items-center justify-center hover:border-purple-400/40 hover:bg-purple-500/20 transition-all duration-300 group"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.9 }}
            >
              <Mail className="w-5 h-5 text-purple-400 group-hover:text-purple-300 transition-colors" />
            </motion.a>
          </div>
        </motion.div>

        {/* Bottom section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="border-t border-purple-500/20 pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <div className="flex items-center gap-2 text-gray-400 text-sm">
            <span>© 2025 {personalInfo.name}</span>
            <span className="hidden md:inline">•</span>
            <span className="flex items-center gap-1">
              Hecho con <Heart className="w-4 h-4 text-red-400 fill-current" /> y mucho código
            </span>
          </div>
          
          <motion.button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors duration-300 group"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowUp className="w-4 h-4 group-hover:animate-bounce" />
            <span className="text-sm">Volver arriba</span>
          </motion.button>
        </motion.div>
      </div>

      {/* Animated background stars */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full opacity-30"
            style={
              {
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`
              }
            }
            animate={{
              opacity: [0.3, 1, 0.3],
              scale: [1, 1.5, 1]
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>
    </footer>
  )
}