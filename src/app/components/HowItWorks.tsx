import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { UserPlus, Cpu, Power, CircleCheck } from 'lucide-react';

export function HowItWorks() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  const steps = [
    {
      icon: UserPlus,
      number: '01',
      title: 'Motion Detection',
      description: 'PIR sensors continuously monitor the classroom for human presence and movement',
      color: '#00E5FF'
    },
    {
      icon: Cpu,
      number: '02',
      title: 'Arduino Processing',
      description: 'The Arduino receives sensor signals and processes them using intelligent algorithms',
      color: '#2EF2B1'
    },
    {
      icon: Power,
      number: '03',
      title: 'Smart Control',
      description: 'Relays automatically switch fans and lights ON when occupied, OFF when empty',
      color: '#FFB703'
    },
    {
      icon: CircleCheck,
      number: '04',
      title: 'Energy Saved',
      description: 'Electricity consumption drops dramatically, reducing waste and carbon footprint',
      color: '#FF8500'
    }
  ];

  return (
    <section
      id="howitworks"
      ref={ref}
      className="relative py-32 px-6"
      style={{ background: '#F5F7FA', position: 'relative' }}
    >
      <motion.div style={{ opacity, position: 'relative' }} className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="inline-block mb-6 px-4 py-2 rounded-full bg-[#00E5FF]/10 border border-[#00E5FF]/30">
              <span className="text-[#00E5FF] text-sm tracking-wider" style={{ fontWeight: 600 }}>
                WORKFLOW
              </span>
            </div>

            <h2
              className="mb-6 text-[#0B0F14]"
              style={{
                fontSize: 'clamp(2rem, 5vw, 4rem)',
                fontWeight: 700,
                lineHeight: 1.1,
                letterSpacing: '-0.02em'
              }}
            >
              How it{' '}
              <span
                style={{
                  background: 'linear-gradient(90deg, #00E5FF 0%, #2EF2B1 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}
              >
                works
              </span>
            </h2>

            <p
              className="max-w-2xl mx-auto text-[#0B0F14]/70"
              style={{
                fontSize: 'clamp(1rem, 1.5vw, 1.25rem)',
                lineHeight: 1.7,
                fontWeight: 400
              }}
            >
              A simple four-step process that eliminates energy waste automatically
            </p>
          </motion.div>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#00E5FF] via-[#2EF2B1] to-[#FFB703]" />

          {/* Steps */}
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className={`relative mb-20 last:mb-0 ${
                index % 2 === 0 ? 'md:pr-1/2 md:text-right' : 'md:pl-1/2 md:ml-auto'
              }`}
            >
              <div className="flex items-start gap-6 md:gap-0">
                {/* Left Content (Desktop) */}
                <div className={`flex-1 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                  <div
                    className="inline-block mb-4 px-4 py-1 rounded-full"
                    style={{
                      background: `${step.color}20`,
                      border: `1px solid ${step.color}40`
                    }}
                  >
                    <span
                      style={{
                        color: step.color,
                        fontSize: '0.875rem',
                        fontWeight: 700,
                        letterSpacing: '0.1em'
                      }}
                    >
                      STEP {step.number}
                    </span>
                  </div>

                  <h3
                    className="mb-4 text-[#0B0F14]"
                    style={{ fontSize: '1.75rem', fontWeight: 700 }}
                  >
                    {step.title}
                  </h3>

                  <p
                    className="text-[#0B0F14]/70"
                    style={{ fontSize: '1.0625rem', lineHeight: 1.7, fontWeight: 400 }}
                  >
                    {step.description}
                  </p>
                </div>

                {/* Center Icon */}
                <div className="absolute left-8 md:left-1/2 md:-translate-x-1/2">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg"
                    style={{
                      background: step.color,
                      boxShadow: `0 10px 40px ${step.color}40`
                    }}
                  >
                    <step.icon className="text-white" style={{ width: 28, height: 28 }} />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <div
            className="inline-block px-8 py-4 rounded-full border-2 backdrop-blur-sm"
            style={{
              background: 'linear-gradient(90deg, rgba(0, 229, 255, 0.1) 0%, rgba(46, 242, 177, 0.1) 100%)',
              borderColor: 'rgba(0, 229, 255, 0.3)'
            }}
          >
            <div className="flex items-center gap-3">
              <div
                className="w-3 h-3 rounded-full animate-pulse"
                style={{ background: '#2EF2B1' }}
              />
              <span
                className="text-[#0B0F14]"
                style={{ fontSize: '1rem', fontWeight: 600 }}
              >
                Fully Automated • No Manual Intervention Required
              </span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}