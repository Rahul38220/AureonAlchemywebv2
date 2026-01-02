import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Cpu, Radio, Zap, Gauge } from 'lucide-react';

export function Solution() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  const cards = [
    {
      icon: Radio,
      title: 'Motion Sensors',
      description: 'PIR sensors detect movement in the classroom to determine occupancy',
      color: '#00E5FF'
    },
    {
      icon: Cpu,
      title: 'Arduino Brain',
      description: 'Processes sensor data and makes intelligent decisions in real-time',
      color: '#2EF2B1'
    },
    {
      icon: Zap,
      title: 'Smart Relays',
      description: 'Automatically control lights and fans based on room occupancy',
      color: '#FFB703'
    },
    {
      icon: Gauge,
      title: 'Energy Efficiency',
      description: 'Reduces power consumption by 20% through intelligent automation',
      color: '#FF8500'
    }
  ];

  return (
    <section
      id="solution"
      ref={ref}
      className="relative py-32 px-6 overflow-hidden"
      style={{ background: '#0B0F14', position: 'relative' }}
    >
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute top-1/3 right-1/4 w-[400px] h-[400px] rounded-full blur-3xl opacity-10"
          style={{ background: '#00E5FF' }}
        />
        <div
          className="absolute bottom-1/3 left-1/4 w-[500px] h-[500px] rounded-full blur-3xl opacity-10"
          style={{ background: '#2EF2B1' }}
        />
      </div>

      <motion.div style={{ opacity }} className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="inline-block mb-6 px-4 py-2 rounded-full border border-[#2EF2B1]/30 bg-[#2EF2B1]/10 backdrop-blur-sm">
              <span className="text-[#2EF2B1] text-sm tracking-wider" style={{ fontWeight: 600 }}>
                OUR SOLUTION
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
              Automation that thinks
              <br />
              <span
                style={{
                  background: 'linear-gradient(90deg, #00E5FF 0%, #2EF2B1 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}
              >
                before it consumes
              </span>
            </h2>

            <p
              className="max-w-3xl mx-auto text-white/70"
              style={{
                fontSize: 'clamp(1rem, 1.5vw, 1.25rem)',
                lineHeight: 1.7,
                fontWeight: 400
              }}
            >
              A seamless integration of sensors, microcontrollers, and smart relays
              that work together to eliminate energy waste.
            </p>
          </motion.div>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="relative p-8 rounded-3xl border border-white/10 backdrop-blur-xl overflow-hidden group"
              style={{
                background: 'rgba(255, 255, 255, 0.03)'
              }}
            >
              {/* Hover Gradient */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `linear-gradient(135deg, ${card.color}15 0%, transparent 100%)`
                }}
              />

              {/* Icon */}
              <div
                className="relative mb-6 w-14 h-14 rounded-2xl flex items-center justify-center"
                style={{
                  background: `${card.color}20`,
                  border: `1px solid ${card.color}30`
                }}
              >
                <card.icon style={{ width: 24, height: 24, color: card.color }} />
              </div>

              {/* Content */}
              <h3
                className="relative mb-3 text-white"
                style={{ fontSize: '1.25rem', fontWeight: 600 }}
              >
                {card.title}
              </h3>
              <p
                className="relative text-white/60"
                style={{ fontSize: '0.9375rem', lineHeight: 1.6, fontWeight: 400 }}
              >
                {card.description}
              </p>

              {/* Bottom Accent */}
              <div
                className="absolute bottom-0 left-0 right-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `linear-gradient(90deg, ${card.color} 0%, transparent 100%)`
                }}
              />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}