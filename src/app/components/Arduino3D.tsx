import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Arduino3D() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const rotateY = useTransform(scrollYProgress, [0, 0.5, 1], [-15, 0, 15]);
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.6, 1, 1, 0.6]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  const components = [
    { label: 'Arduino UNO', position: 'top-1/4 left-1/4', color: '#00E5FF', delay: 0.2 },
    { label: 'PIR Sensor', position: 'top-1/3 right-1/4', color: '#2EF2B1', delay: 0.4 },
    { label: 'Relay Module', position: 'bottom-1/3 left-1/3', color: '#FFB703', delay: 0.6 },
    { label: 'Power Supply', position: 'bottom-1/4 right-1/3', color: '#FF8500', delay: 0.8 }
  ];

  return (
    <section
      id="arduino"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden"
      style={{ background: '#0B0F14', position: 'relative' }}
    >
      {/* Background Grid */}
      <div className="absolute inset-0" style={{ opacity: 0.1 }}>
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(#00E5FF 1px, transparent 1px), linear-gradient(90deg, #00E5FF 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}
        />
      </div>

      {/* Radial Glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(0, 229, 255, 0.15) 0%, transparent 70%)'
        }}
      />

      <motion.div style={{ opacity }} className="relative z-10 max-w-7xl mx-auto w-full">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="inline-block mb-6 px-4 py-2 rounded-full border border-[#00E5FF]/30 bg-[#00E5FF]/10 backdrop-blur-sm">
              <span className="text-[#00E5FF] text-sm tracking-wider" style={{ fontWeight: 600 }}>
                TECHNOLOGY BREAKDOWN
              </span>
            </div>

            <h2
              className="mb-6 text-white"
              style={{
                fontSize: 'clamp(2rem, 5vw, 4rem)',
                fontWeight: 700,
                lineHeight: 1.1,
                letterSpacing: '-0.02em'
              }}
            >
              The heart of the system
            </h2>
          </motion.div>
        </div>

        {/* 3D Arduino Visualization */}
        <div className="relative h-[600px] flex items-center justify-center">
          {/* Central Arduino Image */}
          <motion.div
            style={{
              scale,
              rotateY,
              perspective: 1000,
              transformStyle: 'preserve-3d',
              backfaceVisibility: 'hidden'
            }}
            className="relative w-[500px] h-[400px]"
          >
            {/* Placeholder for 3D Model */}
            <div className="relative w-full h-full rounded-3xl border-2 border-[#00E5FF]/30 backdrop-blur-xl overflow-hidden" style={{ backfaceVisibility: 'hidden' }}>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1562976540-78c559c80296?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmR1aW5vJTIwY2lyY3VpdCUyMGJvYXJkfGVufDF8fHx8MTc2NjU2OTMwOHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Arduino Board"
                className="w-full h-full object-cover"
              />
              
              {/* Overlay */}
              <div
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(135deg, rgba(0, 229, 255, 0.2) 0%, rgba(46, 242, 177, 0.2) 100%)'
                }}
              />

              {/* 3D Label */}
              <div className="absolute inset-0 flex items-center justify-center" style={{ backfaceVisibility: 'hidden' }}>
                <div className="text-center">
                  <div
                    className="text-white mb-2"
                    style={{ fontSize: '2rem', fontWeight: 700, textShadow: '0 0 20px rgba(0, 229, 255, 0.5)' }}
                  >
                    Arduino UNO
                  </div>
                  <div
                    className="text-[#00E5FF]"
                    style={{ fontSize: '0.875rem', fontWeight: 600, letterSpacing: '0.1em' }}
                  >
                    INTERACTIVE 3D MODEL
                  </div>
                </div>
              </div>
            </div>

            {/* Pulsing Rings */}
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 0, 0.5]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute inset-0 rounded-3xl border-2"
              style={{ borderColor: '#00E5FF' }}
            />
          </motion.div>

          {/* Component Labels */}
          {components.map((component, index) => (
            <motion.div
              key={component.label}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: component.delay }}
              viewport={{ once: true }}
              className={`absolute ${component.position}`}
            >
              {/* Connecting Line */}
              <div
                className="absolute w-20 h-0.5"
                style={{
                  background: `linear-gradient(90deg, ${component.color} 0%, transparent 100%)`,
                  transformOrigin: 'left center'
                }}
              />
              
              {/* Label Box */}
              <div
                className="relative px-4 py-2 rounded-full backdrop-blur-xl border"
                style={{
                  background: `${component.color}20`,
                  borderColor: `${component.color}50`
                }}
              >
                <div
                  className="whitespace-nowrap"
                  style={{
                    color: component.color,
                    fontSize: '0.875rem',
                    fontWeight: 600
                  }}
                >
                  {component.label}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Technical Specs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 grid md:grid-cols-3 gap-6"
        >
          {[
            { label: 'Microcontroller', value: 'ATmega328P' },
            { label: 'Input Voltage', value: '7-12V DC' },
            { label: 'Response Time', value: '<500ms' }
          ].map((spec, index) => (
            <div
              key={spec.label}
              className="p-6 rounded-2xl border border-white/10 backdrop-blur-sm text-center"
              style={{ background: 'rgba(255, 255, 255, 0.03)' }}
            >
              <div
                className="text-white/50 mb-2"
                style={{ fontSize: '0.875rem', fontWeight: 500 }}
              >
                {spec.label}
              </div>
              <div
                className="text-[#00E5FF]"
                style={{ fontSize: '1.5rem', fontWeight: 700 }}
              >
                {spec.value}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}