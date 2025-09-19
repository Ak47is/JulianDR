import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const AnimatedBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particle system for subtle floating particles
    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      opacity: number;
      life: number;
    }> = [];

    const createParticle = () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      size: Math.random() * 1.5 + 0.5,
      opacity: Math.random() * 0.3 + 0.1,
      life: Math.random() * 300 + 200
    });

    // Initialize particles
    for (let i = 0; i < 30; i++) {
      particles.push(createParticle());
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update and render particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const particle = particles[i];
        
        // Update position
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.life--;

        // Wrap around edges
        if (particle.x < 0) particle.x = canvas.width;
        if (particle.x > canvas.width) particle.x = 0;
        if (particle.y < 0) particle.y = canvas.height;
        if (particle.y > canvas.height) particle.y = 0;

        // Remove dead particles
        if (particle.life <= 0) {
          particles.splice(i, 1);
          particles.push(createParticle());
          continue;
        }

        // Render particle
        ctx.save();
        ctx.globalAlpha = particle.opacity * (particle.life / 300);
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = '#8b5cf6';
        ctx.fill();
        ctx.restore();
      }

      // Connect nearby particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 120) {
            ctx.save();
            ctx.globalAlpha = (1 - distance / 120) * 0.15;
            ctx.strokeStyle = '#8b5cf6';
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
            ctx.restore();
          }
        }
      }

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Premium Dark Purple Gradient Background with Smooth Animation */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(circle at 20% 50%, #1a0b2e 0%, #2d1b3d 25%, #3c1a5b 50%, #2d1b3d 75%, #1a0b2e 100%),
            linear-gradient(135deg, 
              rgba(16, 4, 31, 0.9) 0%,
              rgba(45, 27, 61, 0.95) 25%,
              rgba(60, 26, 91, 1) 50%,
              rgba(88, 28, 135, 0.95) 75%,
              rgba(16, 4, 31, 0.9) 100%
            )
          `
        }}
        animate={{
          background: [
            `radial-gradient(circle at 20% 50%, #1a0b2e 0%, #2d1b3d 25%, #3c1a5b 50%, #2d1b3d 75%, #1a0b2e 100%),
             linear-gradient(135deg, rgba(16, 4, 31, 0.9) 0%, rgba(45, 27, 61, 0.95) 25%, rgba(60, 26, 91, 1) 50%, rgba(88, 28, 135, 0.95) 75%, rgba(16, 4, 31, 0.9) 100%)`,
            
            `radial-gradient(circle at 80% 20%, #1a0b2e 0%, #3c1a5b 25%, #2d1b3d 50%, #4c1d95 75%, #1a0b2e 100%),
             linear-gradient(225deg, rgba(16, 4, 31, 0.9) 0%, rgba(60, 26, 91, 0.95) 25%, rgba(76, 29, 149, 1) 50%, rgba(45, 27, 61, 0.95) 75%, rgba(16, 4, 31, 0.9) 100%)`,
            
            `radial-gradient(circle at 50% 80%, #2d1b3d 0%, #1a0b2e 25%, #4c1d95 50%, #3c1a5b 75%, #1a0b2e 100%),
             linear-gradient(315deg, rgba(45, 27, 61, 0.9) 0%, rgba(76, 29, 149, 0.95) 25%, rgba(16, 4, 31, 1) 50%, rgba(60, 26, 91, 0.95) 75%, rgba(45, 27, 61, 0.9) 100%)`,
            
            `radial-gradient(circle at 20% 50%, #1a0b2e 0%, #2d1b3d 25%, #3c1a5b 50%, #2d1b3d 75%, #1a0b2e 100%),
             linear-gradient(135deg, rgba(16, 4, 31, 0.9) 0%, rgba(45, 27, 61, 0.95) 25%, rgba(60, 26, 91, 1) 50%, rgba(88, 28, 135, 0.95) 75%, rgba(16, 4, 31, 0.9) 100%)`
          ]
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear"
        }}
      />

      {/* Flowing Wave Overlay */}
      <motion.div
        className="absolute inset-0 opacity-30"
        style={{
          background: `
            linear-gradient(45deg, 
              transparent 0%, 
              rgba(139, 92, 246, 0.1) 25%, 
              rgba(168, 85, 247, 0.15) 50%, 
              rgba(139, 92, 246, 0.1) 75%, 
              transparent 100%
            )
          `
        }}
        animate={{
          x: [-1000, 1000],
          y: [-500, 500]
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
          repeatType: "reverse"
        }}
      />

      {/* Floating Orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.4) 0%, transparent 70%)',
          filter: 'blur(40px)'
        }}
        animate={{
          x: [0, 100, -50, 0],
          y: [0, -80, 60, 0],
          scale: [1, 1.3, 0.8, 1]
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <motion.div
        className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full opacity-15"
        style={{
          background: 'radial-gradient(circle, rgba(168, 85, 247, 0.5) 0%, transparent 70%)',
          filter: 'blur(50px)'
        }}
        animate={{
          x: [0, -120, 80, 0],
          y: [0, 100, -60, 0],
          scale: [1, 0.7, 1.4, 1]
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <motion.div
        className="absolute top-1/2 right-1/3 w-64 h-64 rounded-full opacity-10"
        style={{
          background: 'radial-gradient(circle, rgba(196, 181, 253, 0.6) 0%, transparent 70%)',
          filter: 'blur(30px)'
        }}
        animate={{
          x: [0, 60, -80, 0],
          y: [0, -120, 40, 0],
          scale: [1, 1.1, 0.9, 1]
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Particle Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none opacity-60"
        style={{ mixBlendMode: 'screen' }}
      />

      {/* Subtle Noise Texture Overlay */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          backgroundSize: '256px 256px'
        }}
      />
    </div>
  );
};

export default AnimatedBackground;