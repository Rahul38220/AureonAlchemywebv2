import { motion } from 'motion/react';
import { Lightbulb, Target, Search, Wrench } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function ConceptPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden" style={{ background: 'linear-gradient(135deg, #0B0F14 0%, #1a1f2e 100%)' }}>
        <div className="absolute inset-0">
          <div
            className="absolute top-1/3 right-1/4 w-[400px] h-[400px] rounded-full blur-3xl opacity-10"
            style={{ background: '#00E5FF' }}
          />
          <div
            className="absolute bottom-1/3 left-1/4 w-[500px] h-[500px] rounded-full blur-3xl opacity-10"
            style={{ background: '#2EF2B1' }}
          />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block mb-6 px-4 py-2 rounded-full border border-[#00E5FF]/30 bg-[#00E5FF]/10 backdrop-blur-sm">
              <span className="text-[#00E5FF] text-sm tracking-wider" style={{ fontWeight: 600 }}>
                CONCEPT & INNOVATION
              </span>
            </div>

            <h1
              className="mb-6 text-white"
              style={{
                fontSize: 'clamp(2.5rem, 6vw, 5rem)',
                fontWeight: 700,
                lineHeight: 1.1,
                letterSpacing: '-0.02em'
              }}
            >
              From{' '}
              <span
                style={{
                  background: 'linear-gradient(90deg, #00E5FF 0%, #2EF2B1 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}
              >
                Problem
              </span>{' '}
              to Solution
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="relative py-20 px-6" style={{ background: '#F5F7FA' }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center"
                  style={{
                    background: '#FFB70320',
                    border: '2px solid #FFB70340'
                  }}
                >
                  <Target style={{ width: 24, height: 24, color: '#FFB703' }} />
                </div>
                <h2
                  className="text-[#0B0F14]"
                  style={{
                    fontSize: 'clamp(1.75rem, 4vw, 3rem)',
                    fontWeight: 700,
                    letterSpacing: '-0.02em'
                  }}
                >
                  Problem Statement
                </h2>
              </div>

              <p
                className="text-[#0B0F14]"
                style={{
                  fontSize: 'clamp(1.125rem, 1.5vw, 1.375rem)',
                  lineHeight: 1.8,
                  fontWeight: 400
                }}
              >
                Classrooms often consume electricity unnecessarily, with lights, fans, and devices running even when not needed. 
                Manual control leads to inefficiency, higher costs, and increased environmental impact. Without real-time awareness 
                of occupancy and conditions, energy is wasted, contributing to carbon emissions and straining natural resources.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative rounded-3xl overflow-hidden shadow-2xl"
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1760493828288-d2dbb70d18c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2llbmNlJTIwaW5ub3ZhdGlvbiUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzY2NjY2MDgwfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Energy problem"
                className="w-full h-auto"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Solution Statement */}
      <section className="relative py-20 px-6" style={{ background: '#0B0F14' }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative rounded-3xl overflow-hidden shadow-2xl order-2 md:order-1"
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1553408226-42ecf81a214c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmR1aW5vJTIwZWxlY3Ryb25pY3MlMjBjaXJjdWl0fGVufDF8fHx8MTc2NjY2NjA4MHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Arduino solution"
                className="w-full h-auto"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="order-1 md:order-2"
            >
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center"
                  style={{
                    background: '#2EF2B120',
                    border: '2px solid #2EF2B140'
                  }}
                >
                  <Lightbulb style={{ width: 24, height: 24, color: '#2EF2B1' }} />
                </div>
                <h2
                  className="text-white"
                  style={{
                    fontSize: 'clamp(1.75rem, 4vw, 3rem)',
                    fontWeight: 700,
                    letterSpacing: '-0.02em'
                  }}
                >
                  Solution Statement
                </h2>
              </div>

              <p
                className="text-white/80"
                style={{
                  fontSize: 'clamp(1.125rem, 1.5vw, 1.375rem)',
                  lineHeight: 1.8,
                  fontWeight: 400
                }}
              >
                Our intelligent classroom energy management system automatically monitors occupancy, ambient light, and device usage 
                to optimize electricity consumption. Using smart sensors, microcontrollers, and adaptive algorithms, it adjusts lights 
                and fans in real time, reducing waste, lowering costs, and promoting sustainability — all while maintaining a comfortable 
                and productive learning environment.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Research Foundation */}
      <section className="relative py-20 px-6" style={{ background: '#F5F7FA' }}>
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center gap-3 mb-6">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center"
                style={{
                  background: '#00E5FF20',
                  border: '2px solid #00E5FF40'
                }}
              >
                <Search style={{ width: 24, height: 24, color: '#00E5FF' }} />
              </div>
              <h2
                className="text-[#0B0F14]"
                style={{
                  fontSize: 'clamp(1.75rem, 4vw, 3rem)',
                  fontWeight: 700,
                  letterSpacing: '-0.02em'
                }}
              >
                Research Foundation
              </h2>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="prose prose-lg max-w-none"
          >
            <p
              className="text-[#0B0F14] mb-6"
              style={{
                fontSize: 'clamp(1rem, 1.25vw, 1.125rem)',
                lineHeight: 1.8,
                fontWeight: 400
              }}
            >
              Our research examined how classrooms use electricity and why so much energy is wasted. According to the International 
              Journal of Low-Carbon Technologies, academic.oup.com, a study of 13 classrooms found they accumulated nearly 13,885 hours 
              of wasted lighting when the rooms were empty — equivalent to about one and a half years of continuous waste.
            </p>

            <p
              className="text-[#0B0F14] mb-6"
              style={{
                fontSize: 'clamp(1rem, 1.25vw, 1.125rem)',
                lineHeight: 1.8,
                fontWeight: 400
              }}
            >
              Research from the Better Buildings Solution Center, betterbuildingssolutioncenter.energy.gov, indicates that lighting 
              energy in schools can be reduced by up to 50% with better control systems and motion sensors. A report from Sustainability 
              Journal, mdpi.com, suggests that if lighting were adjusted to match international standards, significant annual savings 
              are possible; an example calculation showed about 159,548 kWh of annual energy could be saved in a large school by 
              optimising lighting use.
            </p>

            <p
              className="text-[#0B0F14] mb-6"
              style={{
                fontSize: 'clamp(1rem, 1.25vw, 1.125rem)',
                lineHeight: 1.8,
                fontWeight: 400
              }}
            >
              Further findings from ScienceDirect, sciencedirect.com, reveal that classrooms and other educational spaces often consume 
              electricity when unoccupied, with some buildings using nearly 48% of total energy outside of normal operating hours due to 
              lack of intelligent controls.
            </p>

            <p
              className="text-[#0B0F14]"
              style={{
                fontSize: 'clamp(1rem, 1.25vw, 1.125rem)',
                lineHeight: 1.8,
                fontWeight: 400
              }}
            >
              These findings guided our investigation into occupancy, light, and temperature patterns, and informed the design of a 
              system that uses smart sensors and automated logic to reduce unnecessary energy use. Our research shows that automating 
              control based on real conditions can significantly reduce wasted electricity and promote sustainability.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Method */}
      <section className="relative py-20 px-6" style={{ background: '#0B0F14' }}>
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center gap-3 mb-6">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center"
                style={{
                  background: '#FFB70320',
                  border: '2px solid #FFB70340'
                }}
              >
                <Wrench style={{ width: 24, height: 24, color: '#FFB703' }} />
              </div>
              <h2
                className="text-white"
                style={{
                  fontSize: 'clamp(1.75rem, 4vw, 3rem)',
                  fontWeight: 700,
                  letterSpacing: '-0.02em'
                }}
              >
                Method
              </h2>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p
              className="text-white/80"
              style={{
                fontSize: 'clamp(1rem, 1.25vw, 1.125rem)',
                lineHeight: 1.8,
                fontWeight: 400
              }}
            >
              We started by designing a prototype to automatically control classroom lights based on occupancy and ambient light. 
              After testing, we observed that fans were also being used unnecessarily, so we integrated fan control into the system.
            </p>

            <p
              className="text-white/80"
              style={{
                fontSize: 'clamp(1rem, 1.25vw, 1.125rem)',
                lineHeight: 1.8,
                fontWeight: 400
              }}
            >
              To further improve comfort and efficiency, we added fan speed adjustment using PWM (Pulse Width Modulation), allowing 
              the system to match ventilation to room conditions.
            </p>

            <p
              className="text-white/80"
              style={{
                fontSize: 'clamp(1rem, 1.25vw, 1.125rem)',
                lineHeight: 1.8,
                fontWeight: 400
              }}
            >
              Throughout development, we tested different sensor placements, calibrated response times, and refined control algorithms. 
              Multiple iterations ensured that lights and fans now operate only when needed, reducing energy waste while maintaining a 
              comfortable learning environment.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
