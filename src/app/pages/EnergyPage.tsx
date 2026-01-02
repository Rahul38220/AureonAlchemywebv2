import { motion } from 'motion/react';
import { Info, AlertTriangle, Rocket, Package } from 'lucide-react';

export function EnergyPage() {
  const features = [
    {
      icon: Package,
      title: 'PIR Motion Sensors',
      description: 'Detect occupancy in real-time',
      color: '#00E5FF'
    },
    {
      icon: Package,
      title: 'LDR Light Sensors',
      description: 'Monitor ambient light levels',
      color: '#2EF2B1'
    },
    {
      icon: Package,
      title: 'Temperature Sensors',
      description: 'Adjust fan operation and speed',
      color: '#FFB703'
    }
  ];

  const limitations = [
    'Performance depends on precise sensor placement',
    'Initial setup requires technical knowledge',
    'Best suited for standard classrooms; irregular spaces need adjustments',
    'High-demand loads cannot be fully supported by the system alone'
  ];

  const futureDevs = [
    {
      title: 'Smart Campus',
      description: 'IoT-based centralised monitoring for all school spaces',
      color: '#00E5FF'
    },
    {
      title: 'Green Energy',
      description: 'Integrate solar and other renewable sources',
      color: '#2EF2B1'
    },
    {
      title: 'Remote Control',
      description: 'Mobile and web apps for administrators',
      color: '#FFB703'
    },
    {
      title: 'Predictive AI',
      description: 'Anticipates occupancy to optimize energy use automatically',
      color: '#FF8500'
    },
    {
      title: 'Scalable Design',
      description: 'Expand to laboratories, auditoriums, and specialised areas',
      color: '#00E5FF'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden" style={{ background: 'linear-gradient(135deg, #0B0F14 0%, #1a1f2e 100%)' }}>
        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block mb-6 px-4 py-2 rounded-full border border-[#00E5FF]/30 bg-[#00E5FF]/10 backdrop-blur-sm">
              <span className="text-[#00E5FF] text-sm tracking-wider" style={{ fontWeight: 600 }}>
                ENERGY INTELLIGENCE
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
              Aureon{' '}
              <span
                style={{
                  background: 'linear-gradient(90deg, #00E5FF 0%, #2EF2B1 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}
              >
                Alchemy
              </span>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Product Description */}
      <section className="py-20 px-6" style={{ background: '#F5F7FA' }}>
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center"
                style={{
                  background: '#00E5FF20',
                  border: '2px solid #00E5FF40'
                }}
              >
                <Info style={{ width: 24, height: 24, color: '#00E5FF' }} />
              </div>
              <h2
                className="text-[#0B0F14]"
                style={{
                  fontSize: 'clamp(1.75rem, 4vw, 3rem)',
                  fontWeight: 700,
                  letterSpacing: '-0.02em'
                }}
              >
                Product Description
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
              Aureon Alchemy is an intelligent classroom energy management system that uses smart sensors and microcontrollers to 
              optimize electricity usage. PIR motion sensors detect occupancy, LDR light sensors monitor ambient light, and temperature 
              sensors adjust fan operation and speed. The system automatically controls lights and fans in real time, reducing energy waste, 
              lowering costs, and promoting sustainability — all while maintaining a comfortable and productive learning environment.
            </p>
          </motion.div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-6 rounded-3xl bg-white border border-black/5 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div
                  className="mb-4 w-12 h-12 rounded-2xl flex items-center justify-center"
                  style={{
                    background: `${feature.color}20`,
                    border: `2px solid ${feature.color}40`
                  }}
                >
                  <feature.icon style={{ width: 24, height: 24, color: feature.color }} />
                </div>
                <h3
                  className="mb-2 text-[#0B0F14]"
                  style={{ fontSize: '1.125rem', fontWeight: 600 }}
                >
                  {feature.title}
                </h3>
                <p
                  className="text-[#0B0F14]/70"
                  style={{ fontSize: '0.9375rem', lineHeight: 1.6 }}
                >
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Limitations */}
      <section className="py-20 px-6" style={{ background: '#0B0F14' }}>
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center"
                style={{
                  background: '#FFB70320',
                  border: '2px solid #FFB70340'
                }}
              >
                <AlertTriangle style={{ width: 24, height: 24, color: '#FFB703' }} />
              </div>
              <h2
                className="text-white"
                style={{
                  fontSize: 'clamp(1.75rem, 4vw, 3rem)',
                  fontWeight: 700,
                  letterSpacing: '-0.02em'
                }}
              >
                Limitations
              </h2>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {limitations.map((limitation, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-6 rounded-2xl border border-white/10 backdrop-blur-xl"
                style={{ background: 'rgba(255, 255, 255, 0.03)' }}
              >
                <div className="flex gap-4">
                  <div
                    className="flex-shrink-0 w-2 h-2 mt-2 rounded-full"
                    style={{ background: '#FFB703' }}
                  />
                  <p
                    className="text-white/80"
                    style={{ fontSize: '1rem', lineHeight: 1.7 }}
                  >
                    {limitation}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Future Developments */}
      <section className="py-20 px-6" style={{ background: '#F5F7FA' }}>
        <div className="max-w-7xl mx-auto">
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
                  background: '#2EF2B120',
                  border: '2px solid #2EF2B140'
                }}
              >
                <Rocket style={{ width: 24, height: 24, color: '#2EF2B1' }} />
              </div>
              <h2
                className="text-[#0B0F14]"
                style={{
                  fontSize: 'clamp(1.75rem, 4vw, 3rem)',
                  fontWeight: 700,
                  letterSpacing: '-0.02em'
                }}
              >
                Future Developments
              </h2>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {futureDevs.map((dev, index) => (
              <motion.div
                key={dev.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative p-8 rounded-3xl bg-white border border-black/5 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
              >
                <div
                  className="absolute top-0 left-0 right-0 h-1"
                  style={{ background: dev.color }}
                />
                <h3
                  className="mb-3 text-[#0B0F14]"
                  style={{ fontSize: '1.375rem', fontWeight: 700, color: dev.color }}
                >
                  {dev.title}
                </h3>
                <p
                  className="text-[#0B0F14]/70"
                  style={{ fontSize: '1rem', lineHeight: 1.7 }}
                >
                  {dev.description}
                </p>

                <div
                  className="absolute bottom-6 right-6 w-8 h-8 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: `${dev.color}20` }}
                >
                  <span style={{ color: dev.color, fontWeight: 700 }}>→</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}