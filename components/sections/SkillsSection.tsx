"use client"

import { motion } from "framer-motion"
import { skills } from "@/data/skills"

export function SkillsSection() {
  const skillCategories = [
    { key: 'frontend', title: 'Frontend', skills: skills.frontend },
    { key: 'backend', title: 'Backend', skills: skills.backend },
    { key: 'tools', title: 'Herramientas', skills: skills.tools },
    { key: 'soft', title: 'Soft Skills', skills: skills.soft }
  ]

  return (
    <section id="habilidades" className="py-32 relative">
      <div className="absolute inset-0 sunburst-bg"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="art-deco-border inline-block px-8 py-4 mb-6">
            <h2 className="text-4xl md:text-5xl font-serif text-gatsby-gold">
              Habilidades
            </h2>
          </div>
          <div className="gold-divider mx-auto"></div>
        </motion.div>
        
        <div className="max-w-7xl mx-auto">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.key}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.2 }}
              className="mb-16 last:mb-0"
            >
              <div className="text-center mb-12">
                <h3 className="text-2xl md:text-3xl font-serif text-gatsby-gold mb-4">
                  {category.title}
                </h3>
                <div className="w-24 h-1 bg-gatsby-gold mx-auto rounded-full"></div>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skillIndex}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ 
                      duration: 0.6, 
                      delay: categoryIndex * 0.2 + skillIndex * 0.1 
                    }}
                    className="gatsby-skill-card p-6 text-center group cursor-pointer"
                    style={{
                      backgroundColor: skill.bgColor + '20',
                      borderColor: skill.color
                    }}
                  >
                    <div 
                      className="w-12 h-12 mx-auto mb-4 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                      style={{
                        backgroundColor: skill.color + '30',
                        color: skill.color
                      }}
                    >
                      <skill.icon className="w-6 h-6" />
                    </div>
                    
                    <h4 
                      className="font-medium text-sm group-hover:scale-105 transition-transform duration-300"
                      style={{ color: skill.color }}
                    >
                      {skill.name}
                    </h4>
                    
                    <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded"
                         style={{
                           background: `linear-gradient(135deg, ${skill.color}, transparent)`
                         }}>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-20"
        >
          <div className="gatsby-card p-8 max-w-3xl mx-auto">
            <h3 className="text-2xl font-serif text-gatsby-gold mb-6">
              Enfoque Tecnológico
            </h3>
            <p className="text-gatsby-cream/90 leading-relaxed">
              Mi experiencia abarca desde el desarrollo frontend moderno con React y Next.js, 
              hasta soluciones backend robustas con Node.js y bases de datos. Me especializo 
              en crear aplicaciones escalables, mantenibles y con excelente experiencia de usuario, 
              siempre manteniéndome actualizado con las últimas tendencias y mejores prácticas 
              de la industria.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}