"use client"

import { motion } from "framer-motion"
import { MapPin, Globe, Code, Heart } from "lucide-react"
import { personalInfo } from "@/data/personal"

export function AboutSection() {
  return (
    <section id="sobre-mi" className="py-20 relative z-10">
      {/* Floating background elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute top-32 right-10 w-24 h-24 bg-gradient-to-r from-purple-500/10 to-blue-500/10 rounded-full planet-decoration"
          animate={{ rotate: 360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute bottom-20 left-16 w-16 h-16 bg-gradient-to-r from-blue-400/15 to-purple-400/15 rounded-full"
          animate={{
            y: [0, -20, 0],
            x: [0, 10, 0]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 cosmic-gradient">
            Sobre Mí
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-blue-400 mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Main content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="floating-card bg-space-card backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8 hover:border-purple-400/40 transition-all duration-300">
              <p className="text-lg text-gray-300 leading-relaxed">
                {personalInfo.longDescription}
              </p>
            </div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              <div className="floating-card bg-space-card backdrop-blur-sm border border-purple-500/20 rounded-xl p-6 hover:border-purple-400/40 transition-all duration-300 group">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-purple-500/20 rounded-lg group-hover:bg-purple-500/30 transition-colors">
                    <MapPin className="w-5 h-5 text-purple-400" />
                  </div>
                  <h3 className="font-semibold text-white">Ubicación</h3>
                </div>
                <p className="text-gray-300">{personalInfo.location}</p>
              </div>
              
              <div className="floating-card bg-space-card backdrop-blur-sm border border-blue-500/20 rounded-xl p-6 hover:border-blue-400/40 transition-all duration-300 group">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-blue-500/20 rounded-lg group-hover:bg-blue-500/30 transition-colors">
                    <Globe className="w-5 h-5 text-blue-400" />
                  </div>
                  <h3 className="font-semibold text-white">Idiomas</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {personalInfo.languages.map((language, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-blue-200 rounded-full text-sm border border-blue-400/30"
                    >
                      {language}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right side - Visual elements */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="relative">
              {/* Central hub */}
              <div className="floating-card bg-gradient-to-r from-purple-500/20 to-blue-500/20 backdrop-blur-sm border border-purple-400/40 rounded-2xl p-8 text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-blue-500/5" />
                <motion.div
                  className="relative z-10"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4 glow-pulse">
                    <Code className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Desarrollador Full Stack</h3>
                  <p className="text-gray-300 text-sm">Apasionado por crear soluciones innovadoras</p>
                </motion.div>
              </div>

              {/* Orbiting elements */}
              <motion.div
                className="absolute -inset-16 pointer-events-none"
                animate={{ rotate: 360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              >
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2">
                  <div className="w-12 h-12 bg-gradient-to-r from-yellow-400/30 to-orange-400/30 rounded-full flex items-center justify-center border border-yellow-400/40">
                    <span className="text-yellow-400 text-xs font-bold">JS</span>
                  </div>
                </div>
                
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2">
                  <div className="w-10 h-10 bg-gradient-to-r from-green-400/30 to-blue-400/30 rounded-full flex items-center justify-center border border-green-400/40">
                    <span className="text-green-400 text-xs font-bold">DB</span>
                  </div>
                </div>
                
                <div className="absolute left-0 top-1/2 transform -translate-y-1/2">
                  <div className="w-10 h-10 bg-gradient-to-r from-red-400/30 to-pink-400/30 rounded-full flex items-center justify-center border border-red-400/40">
                    <span className="text-red-400 text-xs font-bold">UI</span>
                  </div>
                </div>
                
                <div className="absolute right-0 top-1/2 transform -translate-y-1/2">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-400/30 to-blue-400/30 rounded-full flex items-center justify-center border border-purple-400/40">
                    <Heart className="w-5 h-5 text-purple-400" />
                  </div>
                </div>
              </motion.div>

              {/* Slower rotating ring */}
              <motion.div
                className="absolute -inset-24 pointer-events-none opacity-30"
                animate={{ rotate: -360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <div className="absolute top-4 left-1/2 w-2 h-2 bg-cyan-400 rounded-full -translate-x-1/2" />
                <div className="absolute bottom-4 left-1/2 w-2 h-2 bg-purple-400 rounded-full -translate-x-1/2" />
                <div className="absolute left-4 top-1/2 w-2 h-2 bg-yellow-400 rounded-full -translate-y-1/2" />
                <div className="absolute right-4 top-1/2 w-2 h-2 bg-pink-400 rounded-full -translate-y-1/2" />
                <div className="absolute top-12 right-12 w-1.5 h-1.5 bg-blue-400 rounded-full" />
                <div className="absolute bottom-12 left-12 w-1.5 h-1.5 bg-green-400 rounded-full" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}