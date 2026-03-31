"use client"

import { useEffect, useRef } from "react"
import { motion } from "framer-motion"

export function BackgroundEffects() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    // Stars array
    const stars: Array<{
      x: number
      y: number
      size: number
      opacity: number
      twinkleSpeed: number
      phase: number
    }> = []

    // Create stars
    const createStars = () => {
      for (let i = 0; i < 200; i++) {
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 2 + 0.5,
          opacity: Math.random() * 0.8 + 0.2,
          twinkleSpeed: Math.random() * 0.02 + 0.01,
          phase: Math.random() * Math.PI * 2,
        })
      }
    }

    createStars()

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Draw nebula background gradient
      const gradient = ctx.createRadialGradient(
        canvas.width * 0.5,
        canvas.height * 0.3,
        0,
        canvas.width * 0.5,
        canvas.height * 0.3,
        canvas.width
      )
      gradient.addColorStop(0, "rgba(74, 14, 120, 0.3)")
      gradient.addColorStop(0.5, "rgba(26, 35, 126, 0.2)")
      gradient.addColorStop(1, "rgba(10, 10, 46, 0.1)")

      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Draw twinkling stars
      stars.forEach((star) => {
        star.phase += star.twinkleSpeed
        const twinkle = (Math.sin(star.phase) + 1) * 0.5
        const currentOpacity = star.opacity * twinkle

        ctx.save()
        ctx.globalAlpha = currentOpacity
        ctx.fillStyle = "white"
        ctx.shadowColor = "white"
        ctx.shadowBlur = star.size * 2
        ctx.beginPath()
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      })

      requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
    }
  }, [])

  return (
    <div className="fixed inset-0 -z-10">
      {/* Main space background */}
      <div className="absolute inset-0 bg-gradient-to-b from-space-dark via-purple-900/20 to-space-dark" />
      
      {/* Animated canvas for stars */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
      />
      
      {/* Floating planet decorations */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Large planet in top right */}
        <motion.div
          className="absolute -top-20 -right-20 w-40 h-40 planet-decoration"
          style={{
            background: "radial-gradient(circle at 30% 30%, rgba(147, 51, 234, 0.4), rgba(79, 70, 229, 0.3), rgba(30, 27, 75, 0.2))",
            borderRadius: "50%",
            filter: "blur(1px)",
          }}
          animate={{
            rotate: 360,
            scale: [1, 1.1, 1],
          }}
          transition={{
            rotate: { duration: 20, repeat: Infinity, ease: "linear" },
            scale: { duration: 8, repeat: Infinity, ease: "easeInOut" },
          }}
        />
        
        {/* Medium planet in bottom left */}
        <motion.div
          className="absolute -bottom-10 -left-10 w-24 h-24 planet-decoration"
          style={{
            background: "radial-gradient(circle at 40% 20%, rgba(59, 130, 246, 0.5), rgba(147, 51, 234, 0.3), rgba(30, 27, 75, 0.2))",
            borderRadius: "50%",
            filter: "blur(0.5px)",
          }}
          animate={{
            rotate: -360,
            y: [0, -20, 0],
          }}
          transition={{
            rotate: { duration: 25, repeat: Infinity, ease: "linear" },
            y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
          }}
        />
        
        {/* Small planets scattered */}
        <motion.div
          className="absolute top-1/4 right-1/4 w-8 h-8 planet-decoration"
          style={{
            background: "radial-gradient(circle at 50% 50%, rgba(234, 179, 8, 0.6), rgba(147, 51, 234, 0.2))",
            borderRadius: "50%",
            filter: "blur(0.5px)",
          }}
          animate={{
            rotate: 360,
            x: [0, 10, -5, 0],
            y: [0, -10, 5, 0],
          }}
          transition={{
            rotate: { duration: 15, repeat: Infinity, ease: "linear" },
            x: { duration: 7, repeat: Infinity, ease: "easeInOut" },
            y: { duration: 9, repeat: Infinity, ease: "easeInOut" },
          }}
        />
        
        <motion.div
          className="absolute bottom-1/3 right-1/5 w-6 h-6 planet-decoration"
          style={{
            background: "radial-gradient(circle at 30% 70%, rgba(16, 185, 129, 0.4), rgba(59, 130, 246, 0.3))",
            borderRadius: "50%",
            filter: "blur(0.3px)",
          }}
          animate={{
            rotate: -360,
            scale: [1, 1.2, 0.8, 1],
          }}
          transition={{
            rotate: { duration: 18, repeat: Infinity, ease: "linear" },
            scale: { duration: 5, repeat: Infinity, ease: "easeInOut" },
          }}
        />
      </div>
      
      {/* Orbital rings */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-1/2 left-1/2 w-96 h-96 border border-purple-400/10 rounded-full"
          style={{
            transform: "translate(-50%, -50%)",
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        />
        
        <motion.div
          className="absolute top-1/2 left-1/2 w-80 h-80 border border-blue-400/10 rounded-full"
          style={{
            transform: "translate(-50%, -50%)",
          }}
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        />
        
        <motion.div
          className="absolute top-1/2 left-1/2 w-64 h-64 border border-purple-300/5 rounded-full"
          style={{
            transform: "translate(-50%, -50%)",
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
      </div>
      
      {/* Particle effects */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: 0.3,
            }}
            animate={{
              opacity: [0.3, 1, 0.3],
              scale: [1, 1.5, 1],
              y: [0, -20, 0],
            }}
            transition={
              {
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
                ease: "easeInOut",
              }
            }
          />
        ))}
      </div>
    </div>
  )
}