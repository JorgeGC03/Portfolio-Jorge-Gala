"use client"

import { motion } from "framer-motion"
import { skills } from "@/data/skills"
import { Terminal, Cpu, Wrench, Heart } from "lucide-react"
import { useState } from "react"

const sectionIcons = {
  frontend: Terminal,
  backend: Cpu,
  tools: Wrench,
  soft: Heart
}

const sectionTitles = {
  frontend: 'Frontend',
  backend: 'Backend',
  tools: 'Herramientas',
  soft: 'Habilidades Blandas'
}

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<string>('frontend')
  
  return (
    <section id="habilidades" className="min-h-screen py-20 relative">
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
            <span className="text-matrix-green font-mono text-sm ml-2">$ ls skills/ --recursive</span>
          </div>
          
          <div className="flex items-center gap-3 mb-8">
            <Terminal className="text-matrix-green" size={28} />
            <h2 className="text-3xl font-mono font-bold text-matrix-green glitch-text">Habilidades Técnicas</h2>
          </div>
          
          {/* Category Navigation */}
          <div className="flex flex-wrap gap-2 mb-8 border-b border-matrix-green/30 pb-4">
            {Object.keys(skills).map((category) => {
              const Icon = sectionIcons[category as keyof typeof sectionIcons]
              const isActive = activeCategory === category
              
              return (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`flex items-center gap-2 px-4 py-2 font-mono text-sm border rounded transition-all duration-300 ${
                    isActive
                      ? 'border-matrix-green bg-matrix-green text-black'
                      : 'border-matrix-green/30 text-matrix-green hover:border-matrix-green hover:bg-matrix-green/10'
                  }`}
                >
                  <Icon size={16} />
                  {sectionTitles[category as keyof typeof sectionTitles]}
                </button>
              )
            })}
          </div>
          
          {/* Skills Grid */}
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          >
            {skills[activeCategory as keyof typeof skills].map((skill, index) => {
              const IconComponent = skill.icon
              
              return (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: `0 0 20px ${skill.color}30`
                  }}
                  className="matrix-window group cursor-pointer"
                >
                  <div className="p-4 flex flex-col items-center text-center space-y-3 h-full">
                    <div 
                      className="p-3 rounded-lg transition-all duration-300 group-hover:scale-110"
                      style={{ 
                        backgroundColor: skill.bgColor,
                        color: skill.color,
                        border: `1px solid ${skill.color}30`
                      }}
                    >
                      <IconComponent size={24} />
                    </div>
                    
                    <div>
                      <h3 
                        className="font-mono font-bold text-sm group-hover:text-white transition-colors"
                        style={{ color: skill.color }}
                      >
                        {skill.name}
                      </h3>
                    </div>
                    
                    {/* Animated progress bar */}
                    <div className="w-full bg-gray-800 rounded-full h-1 overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ backgroundColor: skill.color }}
                        initial={{ width: '0%' }}
                        animate={{ width: '85%' }}
                        transition={{ delay: index * 0.1 + 0.5, duration: 1 }}
                      />
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
          
          {/* Skills Summary */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="mt-12 pt-8 border-t border-matrix-green/30"
          >
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-center">
              {Object.entries(skills).map(([category, skillList]) => {
                const Icon = sectionIcons[category as keyof typeof sectionIcons]
                return (
                  <div key={category} className="space-y-2">
                    <Icon className="text-matrix-green mx-auto" size={24} />
                    <div className="text-white font-mono text-2xl font-bold">
                      {skillList.length}
                    </div>
                    <div className="text-matrix-green font-mono text-xs uppercase tracking-wider">
                      {sectionTitles[category as keyof typeof sectionTitles]}
                    </div>
                  </div>
                )
              })}
            </div>
          </motion.div>
          
          {/* Command Line Simulation */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8 }}
            className="mt-8 p-4 bg-black/50 border border-matrix-green/30 rounded font-mono text-sm"
          >
            <div className="space-y-1">
              <div className="text-matrix-green">
                $ grep -r "expertise" ./skills/
              </div>
              <div className="text-gray-300">
                ./skills/frontend: React, TypeScript, Next.js encontrados
              </div>
              <div className="text-gray-300">
                ./skills/backend: Node.js, Python, bases de datos encontrados
              </div>
              <div className="text-gray-300">
                ./skills/tools: Git, Docker, herramientas de desarrollo encontrados
              </div>
              <div className="text-matrix-green animate-pulse">
                $ _
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}