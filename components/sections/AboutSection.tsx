"use client"

import { motion } from "framer-motion"
import { personalInfo } from "@/data/personal"
import { MapPin, Globe } from "lucide-react"

export function AboutSection() {
  return (
    <section id="sobre-mi" className="py-32 relative">
      <div className="absolute inset-0 gatsby-pattern opacity-5"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="art-deco-border inline-block px-8 py-4 mb-6">
            <h2 className="text-4xl md:text-5xl font-serif text-gatsby-gold">
              Sobre Mí
            </h2>
          </div>
          <div className="gold-divider mx-auto"></div>
        </motion.div>
        
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="gatsby-card p-12 mb-12"
          >
            <p className="text-lg text-gatsby-cream/90 leading-relaxed text-center mb-8">
              {personalInfo.longDescription}
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-center md:text-left"
              >
                <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
                  <MapPin className="w-6 h-6 text-gatsby-gold" />
                  <h3 className="text-xl font-serif text-gatsby-gold">Ubicación</h3>
                </div>
                <p className="text-gatsby-cream/80 text-lg">{personalInfo.location}</p>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="text-center md:text-left"
              >
                <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
                  <Globe className="w-6 h-6 text-gatsby-gold" />
                  <h3 className="text-xl font-serif text-gatsby-gold">Idiomas</h3>
                </div>
                <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                  {personalInfo.languages.map((language, index) => (
                    <motion.span
                      key={index}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, delay: 0.8 + index * 0.1 }}
                      className="px-4 py-2 bg-gatsby-gold/20 text-gatsby-gold rounded-full font-medium gatsby-tech-tag"
                    >
                      {language}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            <div className="text-center gatsby-skill-card p-6">
              <div className="w-16 h-16 bg-gatsby-gold/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="w-8 h-8 bg-gatsby-gold rounded-full"></div>
              </div>
              <h3 className="text-xl font-serif text-gatsby-gold mb-2">Innovación</h3>
              <p className="text-gatsby-cream/80">Siempre buscando soluciones creativas y tecnologías emergentes</p>
            </div>
            
            <div className="text-center gatsby-skill-card p-6">
              <div className="w-16 h-16 bg-gatsby-gold/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="w-8 h-8 bg-gatsby-gold rounded-full"></div>
              </div>
              <h3 className="text-xl font-serif text-gatsby-gold mb-2">Colaboración</h3>
              <p className="text-gatsby-cream/80">Trabajo efectivo en equipos multidisciplinarios y diversos</p>
            </div>
            
            <div className="text-center gatsby-skill-card p-6">
              <div className="w-16 h-16 bg-gatsby-gold/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="w-8 h-8 bg-gatsby-gold rounded-full"></div>
              </div>
              <h3 className="text-xl font-serif text-gatsby-gold mb-2">Calidad</h3>
              <p className="text-gatsby-cream/80">Compromiso con la excelencia en cada línea de código</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}