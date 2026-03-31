"use client"

import { motion } from "framer-motion"
import { skills } from "@/data/skills"
import { useState } from "react"

const categoryTitles = {
  frontend: "Frontend Development",
  backend: "Backend Development", 
  tools: "Herramientas & DevOps",
  soft: "Habilidades Blandas"
}

const categoryIcons = {
  frontend: "🎨",
  backend: "⚡",
  tools: "🛠️",
  soft: "🧠"
}

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null)

  return (
    <section id="habilidades" className="py-20 relative z-10">
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-purple-500/5 to-blue-500/5 rounded-full"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360]
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute bottom-32 right-16 w-20 h-20 bg-gradient-to-r from-blue-400/10 to-purple-400/10 rounded-full planet-decoration"
        />
      </div>

      <div className="container mx-auto px-4 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 cosmic-gradient">
            Habilidades Técnicas
          </h2>
          <p className="text-xl text-gray-300 mb-6">
            Mi arsenal de tecnologías y herramientas
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-blue-400 mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-8">
          {Object.entries(skills).map(([category, categorySkills], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.2 }}
              className="relative"
              onMouseEnter={() => setActiveCategory(category)}
              onMouseLeave={() => setActiveCategory(null)}
            >
              <div className="floating-card bg-space-card backdrop-blur-sm border border-purple-500/20 rounded-2xl p-6 hover:border-purple-400/40 transition-all duration-300 group relative overflow-hidden">
                {/* Category header */}
                <div className="text-center mb-6">
                  <motion.div
                    className="text-4xl mb-3"
                    animate={{
                      scale: activeCategory === category ? 1.2 : 1,
                      rotate: activeCategory === category ? 10 : 0
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    {categoryIcons[category as keyof typeof categoryIcons]}
                  </motion.div>
                  <h3 className="text-lg font-bold text-white group-hover:text-purple-300 transition-colors">
                    {categoryTitles[category as keyof typeof categoryTitles]}
                  </h3>
                </div>

                {/* Skills grid */}
                <div className="grid grid-cols-2 gap-3">
                  {categorySkills.map((skill, index) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: (categoryIndex * 0.1) + (index * 0.1) }}
                      whileHover={{ 
                        scale: 1.05,
                        y: -2
                      }}
                      className="relative group/skill"
                    >
                      <div 
                        className="p-3 rounded-xl border transition-all duration-300 cursor-pointer"
                        style={{
                          backgroundColor: skill.bgColor,
                          borderColor: `${skill.color}40`
                        }}
                      >
                        <div className="flex flex-col items-center text-center">
                          <div className="mb-2 relative">
                            <skill.icon 
                              className="w-6 h-6 transition-all duration-300 group-hover/skill:scale-110" 
                              style={{ color: skill.color }}
                            />
                            
                            {/* Skill name tooltip */}
                            <motion.div
                              className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded shadow-lg opacity-0 group-hover/skill:opacity-100 pointer-events-none z-20 whitespace-nowrap"
                              initial={{ opacity: 0, y: 5 }}
                              whileHover={{ opacity: 1, y: 0 }}
                            >
                              {skill.name}
                            </motion.div>
                          </div>
                          
                          <span 
                            className="text-xs font-medium transition-colors duration-300"
                            style={{ color: skill.color }}
                          >
                            {skill.name.length > 8 ? `${skill.name.substring(0, 8)}...` : skill.name}
                          </span>
                        </div>
                        
                        {/* Hover glow effect */}
                        <motion.div
                          className="absolute inset-0 rounded-xl opacity-0 group-hover/skill:opacity-30 transition-opacity duration-300"
                          style={{
                            background: `radial-gradient(circle at center, ${skill.color}20, transparent)`
                          }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Category background decoration */}
                <motion.div
                  className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-r from-purple-500/10 to-blue-500/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  animate={{
                    rotate: 360,
                    scale: [1, 1.1, 1]
                  }}
                  transition={{
                    rotate: { duration: 8, repeat: Infinity, ease: "linear" },
                    scale: { duration: 3, repeat: Infinity, ease: "easeInOut" }
                  }}
                />
              </div>

              {/* Floating particles around active category */}
              {activeCategory === category && (
                <motion.div
                  className="absolute -inset-8 pointer-events-none"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  {[...Array(6)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-1 h-1 bg-purple-400 rounded-full"
                      style={{
                        top: `${20 + (i * 10)}%`,
                        left: `${10 + (i * 15)}%`
                      }}
                      animate={{
                        y: [0, -10, 0],
                        opacity: [0.3, 1, 0.3],
                        scale: [1, 1.5, 1]
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: i * 0.3,
                        ease: "easeInOut"
                      }}
                    />
                  ))}
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Bottom decorative element */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-16"
        >
          <p className="text-gray-400 italic">
            "La tecnología es solo una herramienta. La verdadera magia ocurre cuando se combina con creatividad y pasión."
          </p>
        </motion.div>
      </div>
    </section>
  )
}