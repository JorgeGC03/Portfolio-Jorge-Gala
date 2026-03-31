"use client"

import { Header } from "@/components/sections/Header"
import { HeroSection } from "@/components/sections/HeroSection"
import { AboutSection } from "@/components/sections/AboutSection"
import { SkillsSection } from "@/components/sections/SkillsSection"
import { FooterFixed } from "@/components/sections/FooterFixed"
import { BackgroundEffects } from "@/components/sections/BackgroundEffects"
import { motion } from "framer-motion"
import { personalInfo } from "@/data/personal"
import { skills } from "@/data/skills"
import { projects } from "@/data/projects"
import { experience } from "@/data/experience"
import { useForm } from "@formspree/react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Star, GitBranch, ExternalLink, Calendar, MapPin, Building, Download } from "lucide-react"

export default function Portfolio() {
  const [state, handleSubmit] = useForm(process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID || "xldndvle")

  return (
    <div className="min-h-screen bg-gatsby-black text-gatsby-cream relative overflow-x-hidden">
      <BackgroundEffects />
      <Header />
      
      <main className="relative">
        <HeroSection />
        <AboutSection />
        
        {/* Experience Section */}
        <section id="experiencia" className="py-32 relative">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-20"
            >
              <div className="art-deco-border inline-block px-8 py-4 mb-6">
                <h2 className="text-4xl md:text-5xl font-serif text-gatsby-gold">
                  Experiencia Profesional
                </h2>
              </div>
              <div className="gold-divider mx-auto"></div>
            </motion.div>

            <div className="max-w-4xl mx-auto">
              {experience.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  className={`mb-16 ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'}`}
                >
                  <div className="gatsby-experience-card p-8">
                    <div className="flex flex-col md:flex-row justify-between items-start mb-6">
                      <div>
                        <h3 className="text-2xl font-serif text-gatsby-gold mb-2">{exp.title}</h3>
                        <div className="flex items-center gap-4 text-gatsby-cream/80 mb-2">
                          <div className="flex items-center gap-1">
                            <Building className="w-4 h-4" />
                            <span>{exp.company}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            <span>{exp.location}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 text-gatsby-gold bg-gatsby-navy/30 px-3 py-1 rounded-full">
                        <Calendar className="w-4 h-4" />
                        <span>{exp.period}</span>
                      </div>
                    </div>
                    
                    <ul className="space-y-3 mb-6">
                      {exp.description.map((desc, descIndex) => (
                        <li key={descIndex} className="flex items-start gap-3 text-gatsby-cream/90">
                          <span className="w-2 h-2 bg-gatsby-gold rounded-full mt-2 flex-shrink-0"></span>
                          <span>{desc}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <div className="flex flex-wrap gap-2">
                      {exp.tech.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 bg-gatsby-gold/20 text-gatsby-gold rounded-full text-sm gatsby-tech-tag"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <SkillsSection />
        
        {/* Projects Section */}
        <section id="proyectos" className="py-32 relative">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-20"
            >
              <div className="art-deco-border inline-block px-8 py-4 mb-6">
                <h2 className="text-4xl md:text-5xl font-serif text-gatsby-gold">
                  Proyectos Destacados
                </h2>
              </div>
              <div className="gold-divider mx-auto"></div>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
              {projects.map((project, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="gatsby-project-card p-8 group"
                >
                  <div className="flex justify-between items-start mb-6">
                    <h3 className="text-2xl font-serif text-gatsby-gold mb-2 group-hover:scale-105 transition-transform duration-300">
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-2">
                      {project.stars && (
                        <div className="flex items-center gap-1 text-gatsby-gold">
                          <Star className="w-4 h-4 fill-current" />
                          <span className="text-sm">{project.stars}</span>
                        </div>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gatsby-gold hover:text-gatsby-cream transition-colors duration-300"
                        >
                          <GitBranch className="w-5 h-5" />
                        </a>
                      )}
                    </div>
                  </div>
                  
                  <p className="text-gatsby-cream/80 mb-6 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-gatsby-gold/20 text-gatsby-gold rounded-full text-sm gatsby-tech-tag"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex justify-between items-center pt-4 border-t border-gatsby-gold/20">
                    <div className="text-gatsby-cream/60">
                      <span className="text-sm">{project.company} • {project.year}</span>
                    </div>
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-gatsby-gold hover:text-gatsby-cream transition-colors duration-300"
                      >
                        <span className="text-sm">Ver código</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Contact Section */}
        <section id="contacto" className="py-32 relative">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-20"
            >
              <div className="art-deco-border inline-block px-8 py-4 mb-6">
                <h2 className="text-4xl md:text-5xl font-serif text-gatsby-gold">
                  Contacto
                </h2>
              </div>
              <div className="gold-divider mx-auto"></div>
            </motion.div>

            <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="space-y-8"
              >
                <div className="gatsby-contact-info p-8">
                  <h3 className="text-2xl font-serif text-gatsby-gold mb-6">Información de contacto</h3>
                  <div className="space-y-4">
                    <p className="text-gatsby-cream/80">
                      <strong className="text-gatsby-gold">Email:</strong> {personalInfo.email}
                    </p>
                    <p className="text-gatsby-cream/80">
                      <strong className="text-gatsby-gold">Ubicación:</strong> {personalInfo.location}
                    </p>
                    <p className="text-gatsby-cream/80">
                      <strong className="text-gatsby-gold">Idiomas:</strong> {personalInfo.languages.join(", ")}
                    </p>
                  </div>
                  
                  <div className="mt-8">
                    <a
                      href="/carta-recomendacion.pdf"
                      download
                      className="inline-flex items-center gap-2 px-6 py-3 bg-gatsby-gold text-gatsby-black rounded-lg hover:bg-gatsby-gold/80 transition-colors duration-300"
                    >
                      <Download className="w-5 h-5" />
                      Descargar Carta de Recomendación
                    </a>
                  </div>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <form onSubmit={handleSubmit} className="gatsby-contact-form p-8 space-y-6">
                  <h3 className="text-2xl font-serif text-gatsby-gold mb-6">Envíame un mensaje</h3>
                  
                  {state.succeeded ? (
                    <div className="text-center py-8">
                      <div className="art-deco-border inline-block px-6 py-4">
                        <p className="text-gatsby-gold text-lg font-serif">¡Mensaje enviado con éxito!</p>
                        <p className="text-gatsby-cream/80 mt-2">Te responderé pronto.</p>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div>
                        <Input
                          name="name"
                          placeholder="Tu nombre"
                          required
                          className="gatsby-input"
                          disabled={state.submitting}
                        />
                      </div>
                      <div>
                        <Input
                          type="email"
                          name="email"
                          placeholder="Tu email"
                          required
                          className="gatsby-input"
                          disabled={state.submitting}
                        />
                      </div>
                      <div>
                        <Textarea
                          name="message"
                          placeholder="Tu mensaje"
                          rows={5}
                          required
                          className="gatsby-input resize-none"
                          disabled={state.submitting}
                        />
                      </div>
                      <Button
                        type="submit"
                        disabled={state.submitting}
                        className="w-full bg-gatsby-gold text-gatsby-black hover:bg-gatsby-gold/80 transition-colors duration-300 font-serif text-lg py-3"
                      >
                        {state.submitting ? "Enviando..." : "Enviar Mensaje"}
                      </Button>
                    </>
                  )}
                </form>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      
      <FooterFixed />
    </div>
  )
}