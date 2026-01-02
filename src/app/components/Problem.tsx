import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Lightbulb, Fan, Zap, TrendingUp } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Problem() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.8, 1, 1, 0.8]);

  return (
    <section
      id="problem"
      ref={ref}
      className="relative py-32 px-6"
      style={{ background: '#F5F7FA', position: 'relative' }}
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          style={{ opacity, scale, position: 'relative' }}
          className="grid md:grid-cols-2 gap-16 items-center"
        >
          {/* Left: Text Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="inline-block mb-6 px-4 py-2 rounded-full bg-[#FFB703]/10 border border-[#FFB703]/30">
                <span className="text-[#FFB703] text-sm tracking-wider" style={{ fontWeight: 600 }}>
                  THE CHALLENGE
                </span>
              </div>

              <h2
                className="mb-8 text-[#0B0F14]"
                style={{
                  fontSize: 'clamp(2rem, 5vw, 4rem)',
                  fontWeight: 700,
                  lineHeight: 1.1,
                  letterSpacing: '-0.02em'
                }}
              >
                Energy wastage in{' '}
                <span
                  style={{
                    background: 'linear-gradient(90deg, #FFB703 0%, #FF8500 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                  }}
                >
                  classrooms
                </span>
              </h2>

              <p
                className="mb-12 text-[#0B0F14]/70"
                style={{
                  fontSize: 'clamp(1rem, 1.5vw, 1.25rem)',
                  lineHeight: 1.7,
                  fontWeight: 400
                }}
              >
                Every day, thousands of classrooms leave lights and fans running when no one
                is present. This leads to massive electricity wastage, increased carbon
                emissions, and unnecessary costs for educational institutions.
              </p>

              {/* Statistics Grid */}
              <div className="grid grid-cols-2 gap-6">
                {[
                  { icon: Zap, label: 'Wasted Daily', value: '40%', color: '#FFB703' },
                  { icon: TrendingUp, label: 'Higher Bills', value: '30%', color: '#FF8500' },
                  { icon: Lightbulb, label: 'Lights On', value: '24/7', color: '#00E5FF' },
                  { icon: Fan, label: 'Fans Running', value: 'Empty', color: '#2EF2B1' }
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="p-6 rounded-2xl bg-white border border-black/5 shadow-sm"
                  >
                    <stat.icon
                      className="mb-3"
                      style={{ width: 28, height: 28, color: stat.color }}
                    />
                    <div
                      className="mb-1"
                      style={{ fontSize: '1.875rem', fontWeight: 700, color: stat.color }}
                    >
                      {stat.value}
                    </div>
                    <div
                      className="text-[#0B0F14]/60"
                      style={{ fontSize: '0.875rem', fontWeight: 500 }}
                    >
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758413350815-7b06dbbfb9a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjbGFzc3Jvb20lMjBlbXB0eXxlbnwxfHx8fDE3NjY1NDIxODV8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Empty classroom"
                className="w-full h-auto"
              />
              {/* Overlay gradient */}
              <div
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(to top, rgba(11, 15, 20, 0.6) 0%, transparent 50%)'
                }}
              />
            </div>
            
            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              viewport={{ once: true }}
              className="absolute -bottom-6 -left-6 px-6 py-4 rounded-2xl border border-white/20 backdrop-blur-xl"
              style={{ background: 'rgba(255, 183, 3, 0.9)' }}
            >
              <div className="text-white" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
                💡 Lights & Fans On
              </div>
              <div className="text-white/90" style={{ fontSize: '0.75rem', fontWeight: 500 }}>
                When classroom is empty
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}