import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Smartphone, Wifi, Building2, Leaf, DollarSign, Users } from 'lucide-react';

export function Impact() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  const futureFeatures = [
    {
      icon: Smartphone,
      title: 'Mobile App Control',
      description: 'Monitor and control systems remotely via smartphone',
      color: '#00E5FF'
    },
    {
      icon: Wifi,
      title: 'IoT Integration',
      description: 'Connect to cloud for real-time analytics and insights',
      color: '#2EF2B1'
    },
    {
      icon: Building2,
      title: 'Campus-Wide Deployment',
      description: 'Scale to entire educational institutions',
      color: '#FFB703'
    }
  ];

  const impacts = [
    {
      icon: Leaf,
      value: '20%',
      label: 'Energy Reduction',
      color: '#2EF2B1'
    },
    {
      icon: DollarSign,
      value: '873 kWh',
      label: 'Monthly Savings',
      color: '#FFB703'
    },
    {
      icon: Users,
      value: '3 Homes',
      label: 'Tested & Verified',
      color: '#00E5FF'
    }
  ];

  return (
    <section
      id="impact"
      ref={ref}
      className="relative py-32 px-6"
      style={{ background: '#F5F7FA', position: 'relative' }}
    >
      <motion.div style={{ opacity, position: 'relative' }} className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="inline-block mb-6 px-4 py-2 rounded-full bg-[#2EF2B1]/10 border border-[#2EF2B1]/30">
              <span className="text-[#2EF2B1] text-sm tracking-wider" style={{ fontWeight: 600 }}>
                REAL WORLD IMPACT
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
              Creating a{' '}
              <span
                style={{
                  background: 'linear-gradient(90deg, #2EF2B1 0%, #00E5FF 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}
              >
                sustainable future
              </span>
            </h2>

            <p
              className="max-w-3xl mx-auto text-[#0B0F14]/70"
              style={{
                fontSize: 'clamp(1rem, 1.5vw, 1.25rem)',
                lineHeight: 1.7,
                fontWeight: 400
              }}
            >
              Our system is making a tangible difference in energy conservation
              and environmental protection
            </p>
          </motion.div>
        </div>

        {/* Impact Stats */}
        <div className="grid md:grid-cols-3 gap-8 mb-24">
          {impacts.map((impact, index) => (
            <motion.div
              key={impact.label}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative p-10 rounded-3xl bg-white border border-black/5 shadow-xl overflow-hidden group hover:shadow-2xl transition-shadow duration-500"
            >
              {/* Background Gradient on Hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `linear-gradient(135deg, ${impact.color}10 0%, transparent 100%)`
                }}
              />

              {/* Icon */}
              <div
                className="relative mb-6 w-16 h-16 rounded-2xl flex items-center justify-center"
                style={{
                  background: `${impact.color}20`,
                  border: `2px solid ${impact.color}40`
                }}
              >
                <impact.icon style={{ width: 32, height: 32, color: impact.color }} />
              </div>

              {/* Value */}
              <div
                className="relative mb-3"
                style={{
                  fontSize: '3.5rem',
                  fontWeight: 800,
                  color: impact.color,
                  lineHeight: 1
                }}
              >
                {impact.value}
              </div>

              {/* Label */}
              <div
                className="relative text-[#0B0F14]"
                style={{ fontSize: '1.125rem', fontWeight: 600 }}
              >
                {impact.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Future Scope Section */}
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h3
              className="mb-4 text-[#0B0F14]"
              style={{
                fontSize: 'clamp(1.75rem, 4vw, 3rem)',
                fontWeight: 700,
                letterSpacing: '-0.02em'
              }}
            >
              Future Enhancements
            </h3>
            <p
              className="text-[#0B0F14]/70"
              style={{ fontSize: '1.125rem', fontWeight: 400 }}
            >
              Where we're taking this technology next
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {futureFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="relative p-8 rounded-3xl bg-white border border-black/5 shadow-lg overflow-hidden group"
              >
                {/* Top Accent Line */}
                <div
                  className="absolute top-0 left-0 right-0 h-1"
                  style={{ background: feature.color }}
                />

                {/* Icon */}
                <div
                  className="mb-6 w-14 h-14 rounded-2xl flex items-center justify-center"
                  style={{
                    background: `${feature.color}15`,
                    border: `1px solid ${feature.color}30`
                  }}
                >
                  <feature.icon style={{ width: 28, height: 28, color: feature.color }} />
                </div>

                {/* Content */}
                <h4
                  className="mb-3 text-[#0B0F14]"
                  style={{ fontSize: '1.25rem', fontWeight: 600 }}
                >
                  {feature.title}
                </h4>
                <p
                  className="text-[#0B0F14]/60"
                  style={{ fontSize: '0.9375rem', lineHeight: 1.6, fontWeight: 400 }}
                >
                  {feature.description}
                </p>

                {/* Hover Arrow */}
                <div
                  className="absolute bottom-6 right-6 w-8 h-8 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: `${feature.color}20` }}
                >
                  <span style={{ color: feature.color, fontWeight: 700 }}>→</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-24 text-center"
        >
          <div
            className="inline-block p-10 rounded-3xl border-2"
            style={{
              background: 'linear-gradient(135deg, rgba(0, 229, 255, 0.1) 0%, rgba(46, 242, 177, 0.1) 100%)',
              borderColor: 'rgba(0, 229, 255, 0.3)'
            }}
          >
            <h3
              className="mb-4 text-[#0B0F14]"
              style={{ fontSize: '2rem', fontWeight: 700 }}
            >
              Join the Energy Revolution
            </h3>
            <p
              className="mb-6 text-[#0B0F14]/70"
              style={{ fontSize: '1.125rem', fontWeight: 400 }}
            >
              Together, we can make every classroom smarter and every watt count.
            </p>
            <div className="flex items-center justify-center gap-3">
              <div
                className="w-3 h-3 rounded-full animate-pulse"
                style={{ background: '#2EF2B1' }}
              />
              <span
                className="text-[#0B0F14]"
                style={{ fontSize: '1rem', fontWeight: 600 }}
              >
                It can begain with you.
              </span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}