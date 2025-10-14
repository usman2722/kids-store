import React, { useRef, useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Sphere, Float } from '@react-three/drei'
import './Hero.css'


// Simple human-like statues built from primitives
const Humanoid = ({ skin = '#f6cdb6', clothing = '#4ecdc4', hair = '#5a3e36', skirt = false }) => {
  return (
    <group>
      {/* Head */}
      <Sphere args={[0.35]} position={[0, 1.4, 0]}>
        <meshStandardMaterial color={skin} />
      </Sphere>
      {/* Hair */}
      <Sphere args={[0.36, 24, 16]} position={[0, 1.45, -0.05]}>
        <meshStandardMaterial color={hair} />
      </Sphere>
      {/* Simple ponytail for girl */}
      {skirt && (
        <Sphere args={[0.15, 16, 12]} position={[0, 1.35, -0.25]}>
          <meshStandardMaterial color={hair} />
        </Sphere>
      )}
      {/* Eyes */}
      <Sphere args={[0.04, 16, 16]} position={[-0.1, 1.45, 0.32]}>
        <meshStandardMaterial color="#000" />
      </Sphere>
      <Sphere args={[0.04, 16, 16]} position={[0.1, 1.45, 0.32]}>
        <meshStandardMaterial color="#000" />
      </Sphere>
      {/* Mouth */}
      <mesh position={[0, 1.35, 0.33]} rotation={[0, 0, 0]}>
        <torusGeometry args={[0.07, 0.015, 8, 24, Math.PI]} />
        <meshStandardMaterial color="#cc5a5a" />
      </mesh>
      {/* Body */}
      <mesh position={[0, 0.6, 0]}>
        <cylinderGeometry args={[0.28, 0.32, 0.8, 16]} />
        <meshStandardMaterial color={clothing} />
      </mesh>
      {/* Skirt (optional) */}
      {skirt && (
        <mesh position={[0, 0.2, 0]} rotation={[0, 0, 0]}>
          <coneGeometry args={[0.42, 0.35, 20]} />
          <meshStandardMaterial color={clothing} />
        </mesh>
      )}
      {/* Legs */}
      <mesh position={[-0.12, 0.1, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 0.4, 12]} />
        <meshStandardMaterial color="#7a7a7a" />
      </mesh>
      <mesh position={[0.12, 0.1, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 0.4, 12]} />
        <meshStandardMaterial color="#7a7a7a" />
      </mesh>
      {/* Feet */}
      <mesh position={[-0.12, -0.1, 0.05]}>
        <boxGeometry args={[0.12, 0.06, 0.18]} />
        <meshStandardMaterial color="#555" />
      </mesh>
      <mesh position={[0.12, -0.1, 0.05]}>
        <boxGeometry args={[0.12, 0.06, 0.18]} />
        <meshStandardMaterial color="#555" />
      </mesh>
      {/* Arms */}
      <mesh position={[-0.38, 0.8, 0]} rotation={[0, 0, 0.2]}>
        <cylinderGeometry args={[0.06, 0.06, 0.6, 12]} />
        <meshStandardMaterial color={skin} />
      </mesh>
      <mesh position={[0.38, 0.8, 0]} rotation={[0, 0, -0.2]}>
        <cylinderGeometry args={[0.06, 0.06, 0.6, 12]} />
        <meshStandardMaterial color={skin} />
      </mesh>
    </group>
  )
}

const BoyStatue = ({ active }) => {
  const groupRef = useRef()
  useFrame((_, delta) => {
    if (active && groupRef.current) groupRef.current.rotation.y += delta * 0.6
  })
  return (
    <Float speed={1} rotationIntensity={0} floatIntensity={0.5}>
      <group ref={groupRef} position={[-0.9, 0, 0]}>
        <Humanoid skin="#f6cdb6" clothing="#4ecdc4" hair="#3c2f2f" />
      </group>
    </Float>
  )
}

const GirlStatue = ({ active }) => {
  const groupRef = useRef()
  useFrame((_, delta) => {
    if (active && groupRef.current) groupRef.current.rotation.y += delta * 0.6
  })
  return (
    <Float speed={1.2} rotationIntensity={0} floatIntensity={0.6}>
      <group ref={groupRef} position={[0.9, 0, 0]}>
        <Humanoid skin="#f6cdb6" clothing="#ff6b9d" hair="#2f1f1f" skirt />
      </group>
    </Float>
  )
}

const Hero = () => {
  const scrollRef = useRef()
  const [activeStatue, setActiveStatue] = useState('boy')

  useEffect(() => {
    const id = setInterval(() => {
      setActiveStatue(prev => (prev === 'boy' ? 'girl' : 'boy'))
    }, 5000)
    return () => clearInterval(id)
  }, [])

  const floatingGarments = [
    { position: [2, 1, -2], color: '#ff6b9d', garment: '👗' }, // Dress/Frock
    { position: [-2, 0.5, -1], color: '#4ecdc4', garment: '👕' }, // T-shirt
    { position: [1, -0.5, -3], color: '#ffd93d', garment: '👖' }, // Jeans
    { position: [-1.5, 1.5, -2], color: '#a8e6cf', garment: '🧥' }, // Jacket
    { position: [3, 0, -1], color: '#ff8a80', garment: '👔' }, // Shirt
    { position: [-3, 1, -3], color: '#81c784', garment: '👚' }, // Blouse
  ]

  return (
    <section className="hero-section" ref={scrollRef}>
      <div className="hero-background">
        {/* Temporarily disabled Three.js to test */}
        {/* <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} />
          <pointLight position={[-10, -10, -10]} color="#ff6b9d" />
          
          <TeddyBear />
          
          <OrbitControls enableZoom={false} enablePan={false} />
        </Canvas> */}
        
        {/* Simple background placeholder */}
        <div style={{ 
          position: 'absolute', 
          top: 0, 
          left: 0, 
          width: '100%', 
          height: '100%', 
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          zIndex: 1
        }}>
          {/* Simple teddy bear emoji */}
          <motion.div
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -50%)',
              fontSize: '8rem',
              zIndex: 2
            }}
            animate={{
              rotate: [0, 360],
              scale: [1, 1.1, 1]
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            🧸
          </motion.div>
        </div>
        
        {/* Floating Garment Emojis */}
        <div className="floating-garments">
          {floatingGarments && floatingGarments.map((garment, index) => (
            <motion.div
              key={index}
              className="garment-item"
              style={{
                position: 'absolute',
                left: `${20 + (index * 15)}%`,
                top: `${30 + (index % 3) * 20}%`,
                zIndex: 2,
              }}
              animate={{
                y: [0, -20, 0],
                rotate: [0, 360],
                scale: [1, 1.1, 1]
              }}
              transition={{
                duration: 4 + index,
                repeat: Infinity,
                ease: "easeInOut",
                delay: index * 0.5
              }}
            >
              <span 
                className="garment-emoji"
                style={{ 
                  fontSize: '3rem',
                  filter: `drop-shadow(0 0 10px ${garment.color || '#ff6b9d'})`
                }}
              >
                {garment.garment || '👕'}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="hero-content">
        <div className="container">
          <div className="row align-items-center min-vh-100">
            <div className="col-lg-6">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <motion.h1 
                  className="hero-title"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.8 }}
                >
                  Where Style Meets{' '}
                  <motion.span 
                    className="highlight"
                    animate={{ 
                      backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] 
                    }}
                    transition={{ 
                      duration: 3, 
                      repeat: Infinity, 
                      ease: "linear" 
                    }}
                  >
                    Smiles!
                  </motion.span>
                </motion.h1>
                
                <motion.p 
                  className="hero-subtitle"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.8 }}
                >
                  Trendy outfits for your little ones. Discover our collection of 
                  adorable, comfortable, and stylish children's clothing that 
                  brings joy to every moment.
                </motion.p>
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9, duration: 0.8 }}
                >
                  <motion.button 
                    className="btn btn-primary btn-lg shop-now-btn"
                    whileHover={{ 
                      scale: 1.05,
                      boxShadow: "0 10px 30px rgba(255, 107, 157, 0.4)"
                    }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <span>Shop Now</span>
                    <motion.svg 
                      width="20" 
                      height="20" 
                      viewBox="0 0 24 24" 
                      fill="none"
                      className="ms-2"
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <path 
                        d="M5 12H19M19 12L12 5M19 12L12 19" 
                        stroke="currentColor" 
                        strokeWidth="2" 
                        strokeLinecap="round" 
                        strokeLinejoin="round"
                      />
                    </motion.svg>
                  </motion.button>
                </motion.div>
              </motion.div>
            </div>
            
            <div className="col-lg-6">
              <motion.div 
                className="hero-visual"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, duration: 1 }}
              >
                {/* Decorative floating shapes (no 3D) */}
                <div className="floating-shapes">
                  <motion.div 
                    className="shape shape-1"
                    animate={{ 
                      y: [0, -20, 0],
                      rotate: [0, 360]
                    }}
                    transition={{ 
                      duration: 6, 
                      repeat: Infinity, 
                      ease: "easeInOut" 
                    }}
                  />
                  <motion.div 
                    className="shape shape-2"
                    animate={{ 
                      y: [0, 15, 0],
                      rotate: [0, -360]
                    }}
                    transition={{ 
                      duration: 8, 
                      repeat: Infinity, 
                      ease: "easeInOut" 
                    }}
                  />
                  <motion.div 
                    className="shape shape-3"
                    animate={{ 
                      y: [0, -10, 0],
                      x: [0, 10, 0]
                    }}
                    transition={{ 
                      duration: 4, 
                      repeat: Infinity, 
                      ease: "easeInOut" 
                    }}
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="hero-wave">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
        </svg>
      </div>
    </section>
  )
}

export default Hero
