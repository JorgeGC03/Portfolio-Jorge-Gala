"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"

export function BackgroundEffects() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Main background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-gatsby-black via-gatsby-navy to-gatsby-black" />
      
      {/* Animated geometric patterns */}
      <div className="absolute inset-0">
        {/* Large sunburst pattern */}
        <motion.div
          className="absolute top-20 right-20 w-96 h-96 sunburst-bg rounded-full"
          animate={{
            rotate: 360,
            scale: [1, 1.1, 1],
          }}
          transition={{
            rotate: { duration: 60, ease: "linear", repeat: Infinity },
            scale: { duration: 8, ease: "easeInOut", repeat: Infinity },
          }}
        />
        
        {/* Secondary sunburst */}
        <motion.div
          className="absolute bottom-32 left-32 w-64 h-64 sunburst-bg rounded-full"
          animate={{
            rotate: -360,
            scale: [1.1, 1, 1.1],
          }}
          transition={{
            rotate: { duration: 45, ease: "linear", repeat: Infinity },
            scale: { duration: 6, ease: "easeInOut", repeat: Infinity },
          }}
        />
        
        {/* Art Deco geometric pattern overlay */}
        <div className="absolute inset-0 gatsby-pattern" />
        
        {/* Floating geometric shapes */}
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-4 h-4 border border-gatsby-gold/20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              clipPath: i % 3 === 0 
                ? 'polygon(50% 0%, 0% 100%, 100% 100%)' // Triangle
                : i % 3 === 1 
                ? 'polygon(20% 0%, 80% 0%, 100% 20%, 100% 80%, 80% 100%, 20% 100%, 0% 80%, 0% 20%)' // Octagon
                : 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)', // Hexagon
            }}
            animate={{
              y: [0, -30, 0],
              rotate: [0, 180, 360],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 8 + i * 2,
              ease: "easeInOut",
              repeat: Infinity,
              delay: i * 0.5,
            }}
          />
        ))}
        
        {/* Fan/burst lines */}
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={`line-${i}`}
            className="absolute w-px h-32 bg-gradient-to-t from-transparent via-gatsby-gold/30 to-transparent origin-bottom"
            style={{
              left: '50%',
              bottom: '10%',
              transformOrigin: 'bottom center',
              transform: `rotate(${i * 45}deg)`,
            }}
            animate={{
              scaleY: [0.5, 1, 0.5],
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{
              duration: 4,
              ease: "easeInOut",
              repeat: Infinity,
              delay: i * 0.2,
            }}
          />
        ))}
        
        {/* Interactive cursor glow */}
        <motion.div
          className="absolute w-64 h-64 rounded-full pointer-events-none"
          style={{
            background: `radial-gradient(circle, rgba(212, 175, 55, 0.15) 0%, rgba(212, 175, 55, 0.05) 50%, transparent 100%)`,
            left: mousePosition.x - 128,
            top: mousePosition.y - 128,
          }}
          animate={{
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 2,
            ease: "easeInOut",
            repeat: Infinity,
          }}
        />
        
        {/* Corner ornamental patterns */}
        <div className="absolute top-0 left-0 w-32 h-32 border-l-2 border-t-2 border-gatsby-gold/30" 
             style={{
               clipPath: 'polygon(0% 0%, 20% 0%, 20% 20%, 0% 20%)'
             }}
        />
        <div className="absolute top-0 right-0 w-32 h-32 border-r-2 border-t-2 border-gatsby-gold/30" 
             style={{
               clipPath: 'polygon(80% 0%, 100% 0%, 100% 20%, 80% 20%)'
             }}
        />
        <div className="absolute bottom-0 left-0 w-32 h-32 border-l-2 border-b-2 border-gatsby-gold/30" 
             style={{
               clipPath: 'polygon(0% 80%, 20% 80%, 20% 100%, 0% 100%)'
             }}
        />
        <div className="absolute bottom-0 right-0 w-32 h-32 border-r-2 border-b-2 border-gatsby-gold/30" 
             style={{
               clipPath: 'polygon(80% 80%, 100% 80%, 100% 100%, 80% 100%)'
             }}
        />
        
        {/* Central decorative rays */}
        <motion.div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 120,
            ease: "linear",
            repeat: Infinity,
          }}
        >
          {Array.from({ length: 16 }).map((_, i) => (
            <div
              key={`ray-${i}`}
              className="absolute w-1 h-40 bg-gradient-to-t from-transparent via-gatsby-gold/20 to-transparent"
              style={{
                transform: `rotate(${i * 22.5}deg) translateY(-20px)`,
                transformOrigin: '50% 100%',
              }}
            />
          ))}
        </motion.div>
        
        {/* Subtle shimmer effects */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-gatsby-gold/10 to-transparent"
          animate={{
            x: ['-100%', '100%'],
          }}
          transition={{
            duration: 8,
            ease: "easeInOut",
            repeat: Infinity,
            repeatDelay: 5,
          }}
        />
        
        {/* Art Deco corner flourishes */}
        <div className="absolute top-10 left-10 w-16 h-16">
          <div className="absolute inset-0 border-2 border-gatsby-gold/40" 
               style={{
                 clipPath: 'polygon(0% 0%, 60% 0%, 100% 40%, 100% 100%, 40% 100%, 0% 60%)'
               }}
          />
        </div>
        <div className="absolute top-10 right-10 w-16 h-16">
          <div className="absolute inset-0 border-2 border-gatsby-gold/40" 
               style={{
                 clipPath: 'polygon(40% 0%, 100% 0%, 100% 60%, 60% 100%, 0% 100%, 0% 40%)'
               }}
          />
        </div>
        <div className="absolute bottom-10 left-10 w-16 h-16">
          <div className="absolute inset-0 border-2 border-gatsby-gold/40" 
               style={{
                 clipPath: 'polygon(0% 0%, 60% 0%, 100% 40%, 100% 100%, 40% 100%, 0% 60%)'
               }}
          />
        </div>
        <div className="absolute bottom-10 right-10 w-16 h-16">
          <div className="absolute inset-0 border-2 border-gatsby-gold/40" 
               style={{
                 clipPath: 'polygon(40% 0%, 100% 0%, 100% 60%, 60% 100%, 0% 100%, 0% 40%)'
               }}
          />
        </div>
      </div>
    </div>
  )
}