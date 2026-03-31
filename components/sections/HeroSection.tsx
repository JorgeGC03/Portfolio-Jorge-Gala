"use client"

import { motion } from "framer-motion"
import { personalInfo } from "@/data/personal"
import Image from "next/image"
import { Terminal, ChevronDown } from "lucide-react"
import { useEffect, useState } from "react"

export function HeroSection() {
  const [displayText, setDisplayText] = useState("")
  const fullText = personalInfo.title
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    if (currentIndex < fullText.length) {
      const timeout = setTimeout(() => {
        setDisplayText(prev => prev + fullText[currentIndex])
        setCurrentIndex(prev => prev + 1)
      }, 100)
      return () => clearTimeout(timeout)
    }
  }, [currentIndex, fullText])

  return (
    <section id="inicio" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="cyber-grid" />
      
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="terminal-panel order-2 lg:order-1"
        >
          <div className="matrix-window-header mb-6">
            <div className="matrix-window-dot" />
            <div className="matrix-window-dot" />
            <div className="matrix-window-dot" />
            <span className="text-matrix-green font-mono text-sm ml-2">jorge@matrix:~$</span>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-matrix-green font-mono">
              <Terminal size={16} />
              <span className="text-sm">$ whoami</span>
            </div>
            
            <motion.h1 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-4xl lg:text-6xl font-mono font-bold text-white glitch-text mb-4"
            >
              {personalInfo.name}
            </motion.h1>
            
            <div className="h-8 mb-6">
              <span className="text-xl lg:text-2xl font-mono text-matrix-green">
                {displayText}
                <span className="animate-pulse">|</span>
              </span>
            </div>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
              className="space-y-2"
            >
              <div className="text-gray-300 font-mono text-sm">
                <span className="text-matrix-green">></span> {personalInfo.shortDescription}
              </div>
              
              <div className="text-gray-300 font-mono text-sm">
                <span className="text-matrix-green">></span> Ubicación: {personalInfo.location}
              </div>
              
              <div className="text-gray-300 font-mono text-sm">
                <span className="text-matrix-green">></span> Estado: Disponible para nuevos proyectos
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2 }}
              className="pt-6"
            >
              <a
                href="#sobre-mi"
                className="inline-flex items-center gap-2 px-6 py-3 border border-matrix-green text-matrix-green font-mono hover:bg-matrix-green hover:text-black transition-all duration-300 rounded group"
              >
                $ explorar_perfil
                <ChevronDown className="group-hover:animate-bounce" size={16} />
              </a>
            </motion.div>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex justify-center order-1 lg:order-2"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-matrix-green/20 to-transparent rounded-full blur-xl animate-pulse" />
            <div className="matrix-window relative overflow-hidden">
              <div className="matrix-window-header">
                <div className="matrix-window-dot" />
                <div className="matrix-window-dot" />
                <div className="matrix-window-dot" />
                <span className="text-matrix-green font-mono text-sm ml-2">profile.exe</span>
              </div>
              <div className="p-4">
                <Image
                  src="/JorgeGala.png"
                  alt="Jorge Gala"
                  width={300}
                  height={300}
                  className="rounded-lg border-2 border-matrix-green/30 hover:border-matrix-green transition-all duration-300"
                  priority
                />
              </div>
            </div>
            
            <div className="absolute -top-4 -right-4 w-24 h-24 border border-matrix-green/30 rounded-full animate-spin" style={{ animationDuration: '20s' }} />
            <div className="absolute -bottom-4 -left-4 w-16 h-16 border border-matrix-green/30 rounded-full animate-spin" style={{ animationDuration: '15s', animationDirection: 'reverse' }} />
          </div>
        </motion.div>
      </div>
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-matrix-green animate-bounce"
      >
        <ChevronDown size={24} />
      </motion.div>
    </section>
  )
}