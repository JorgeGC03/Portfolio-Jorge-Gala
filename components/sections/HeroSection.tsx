"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { personalInfo } from "@/data/personal"
import { ChevronDown } from "lucide-react"

export function HeroSection() {
  const scrollToAbout = () => {
    document.getElementById('sobre-mi')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="inicio" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 sunburst-bg"></div>
      <div className="absolute inset-0 gatsby-pattern"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-center lg:text-left"
          >
            <div className="art-deco-border inline-block px-6 py-2 mb-6">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="text-5xl md:text-7xl font-serif text-gatsby-gold leading-tight"
              >
                {personalInfo.name}
              </motion.h1>
            </div>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="text-2xl md:text-3xl text-gatsby-cream/90 mb-8 font-light"
            >
              {personalInfo.title}
            </motion.h2>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="mb-12"
            >
              <p className="text-lg text-gatsby-cream/80 leading-relaxed max-w-lg mx-auto lg:mx-0">
                {personalInfo.description}
              </p>
              <div className="gold-divider mx-auto lg:mx-0 mt-8"></div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.1 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <a
                href="#contacto"
                className="px-8 py-4 bg-gatsby-gold text-gatsby-black font-serif text-lg hover:bg-gatsby-gold/80 transition-all duration-300 transform hover:scale-105 gatsby-hero-card"
              >
                Contactar
              </a>
              <a
                href="#proyectos"
                className="px-8 py-4 border-2 border-gatsby-gold text-gatsby-gold font-serif text-lg hover:bg-gatsby-gold hover:text-gatsby-black transition-all duration-300 transform hover:scale-105"
              >
                Ver Proyectos
              </a>
            </motion.div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="relative flex justify-center"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-gatsby-gold via-gatsby-gold/50 to-gatsby-gold rounded-full opacity-30 animate-goldPulse"></div>
              <div className="gatsby-hero-card p-8 rounded-full">
                <Image
                  src="/JorgeGala.png"
                  alt="Jorge Gala"
                  width={400}
                  height={400}
                  className="rounded-full w-80 h-80 object-cover border-4 border-gatsby-gold"
                  priority
                />
              </div>
            </div>
            
            <div className="absolute -top-10 -left-10 w-20 h-20 border-2 border-gatsby-gold clip-path-polygon-star opacity-60"></div>
            <div className="absolute -bottom-10 -right-10 w-16 h-16 border-2 border-gatsby-gold clip-path-polygon-diamond opacity-40"></div>
            <div className="absolute top-1/2 -right-20 w-12 h-12 bg-gatsby-gold clip-path-polygon-triangle opacity-30"></div>
          </motion.div>
        </div>
      </div>
      
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.5 }}
        onClick={scrollToAbout}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-gatsby-gold hover:text-gatsby-cream transition-colors duration-300 animate-bounce"
      >
        <ChevronDown className="w-8 h-8" />
      </motion.button>
    </section>
  )
}