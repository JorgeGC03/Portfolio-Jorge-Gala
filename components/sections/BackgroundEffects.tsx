"use client"

import { useEffect, useRef } from "react"
import { motion } from "framer-motion"

interface MatrixChar {
  x: number
  y: number
  char: string
  speed: number
  opacity: number
  size: number
}

export function BackgroundEffects() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const matrixChars = useRef<MatrixChar[]>([])
  const animationRef = useRef<number>()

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

    // Matrix characters
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%^&*()_+-=[]{}|;:,.<>?"
    const fontSize = 14
    const columns = Math.floor(canvas.width / fontSize)

    // Initialize matrix rain
    const initMatrix = () => {
      matrixChars.current = []
      for (let i = 0; i < columns; i++) {
        if (Math.random() < 0.3) {
          matrixChars.current.push({
            x: i * fontSize,
            y: Math.random() * canvas.height,
            char: chars[Math.floor(Math.random() * chars.length)],
            speed: Math.random() * 3 + 1,
            opacity: Math.random() * 0.8 + 0.2,
            size: fontSize,
          })
        }
      }
    }

    initMatrix()

    const animate = () => {
      ctx.fillStyle = "rgba(0, 0, 0, 0.05)"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      ctx.font = `${fontSize}px 'Courier New', monospace`

      matrixChars.current.forEach((char, index) => {
        // Random character change
        if (Math.random() < 0.01) {
          char.char = chars[Math.floor(Math.random() * chars.length)]
        }

        // Set color and opacity
        const green = Math.floor(char.opacity * 255)
        ctx.fillStyle = `rgba(0, ${green}, 65, ${char.opacity})`
        
        // Draw character
        ctx.fillText(char.char, char.x, char.y)

        // Update position
        char.y += char.speed

        // Reset when off screen
        if (char.y > canvas.height + fontSize) {
          char.y = -fontSize
          char.char = chars[Math.floor(Math.random() * chars.length)]
          char.opacity = Math.random() * 0.8 + 0.2
        }

        // Fade effect
        if (Math.random() < 0.005) {
          char.opacity = Math.max(0.1, char.opacity - 0.1)
        }
      })

      // Add new characters occasionally
      if (Math.random() < 0.02 && matrixChars.current.length < columns * 2) {
        const column = Math.floor(Math.random() * columns)
        matrixChars.current.push({
          x: column * fontSize,
          y: -fontSize,
          char: chars[Math.floor(Math.random() * chars.length)],
          speed: Math.random() * 3 + 1,
          opacity: Math.random() * 0.8 + 0.2,
          size: fontSize,
        })
      }

      animationRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [])

  return (
    <>
      {/* Matrix Rain Canvas */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-0"
        style={{ background: "#000" }}
      />
      
      {/* Grid Overlay */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="cyber-grid" />
      </div>
      
      {/* Scanning Lines */}
      <motion.div
        className="fixed inset-0 pointer-events-none z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-full h-px bg-gradient-to-r from-transparent via-matrix-green to-transparent"
            style={{
              top: `${20 + i * 30}%`,
              opacity: 0.3,
            }}
            animate={{
              x: ["-100vw", "100vw"],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              ease: "linear",
              delay: i * 2,
            }}
          />
        ))}
      </motion.div>
      
      {/* Floating Matrix Characters */}
      <div className="fixed inset-0 pointer-events-none z-5">
        {[...Array(20)].map((_, i) => {
          const chars = "01アイウエオカキクケコサシスセソタチツテト"
          const randomChar = chars[Math.floor(Math.random() * chars.length)]
          
          return (
            <motion.div
              key={i}
              className="absolute text-matrix-green font-mono opacity-20"
              style={
                {
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  fontSize: `${12 + Math.random() * 8}px`,
                }
              }
              animate={{
                y: [0, -20, 0],
                opacity: [0.1, 0.3, 0.1],
              }}
              transition={{
                duration: 4 + Math.random() * 4,
                repeat: Infinity,
                delay: Math.random() * 4,
              }}
            >
              {randomChar}
            </motion.div>
          )
        })}
      </div>
      
      {/* Terminal Glitch Effect */}
      <motion.div
        className="fixed inset-0 pointer-events-none z-5"
        animate={{
          opacity: [0, 0.1, 0],
        }}
        transition={{
          duration: 0.1,
          repeat: Infinity,
          repeatDelay: Math.random() * 5 + 2,
        }}
      >
        <div className="w-full h-full bg-matrix-green mix-blend-overlay" />
      </motion.div>
    </>
  )
}