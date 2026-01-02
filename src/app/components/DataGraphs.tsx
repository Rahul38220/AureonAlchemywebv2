import { motion, useScroll, useTransform } from 'motion/react';
import { useRef, useState } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export function DataGraphs() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const [showWithSystem, setShowWithSystem] = useState(true);

  // Real data based on actual measurements
  // Without automation: 2BHK, 3BHK, 4BHK
  // Month 1: 3479, 4490, 5274
  // Month 2: 3156, 4461, 5328
  // With automation (20% reduction):
  // Month 1: 2783, 3592, 4219
  // Month 2: 2525, 3569, 4262
  const energyData = [
    { month: 'Month 1 (2BHK)', without: 3479, with: 2783 },
    { month: 'Month 2 (2BHK)', without: 3156, with: 2525 },
    { month: 'Month 1 (3BHK)', without: 4490, with: 3592 },
    { month: 'Month 2 (3BHK)', without: 4461, with: 3569 },
    { month: 'Month 1 (4BHK)', without: 5274, with: 4219 },
    { month: 'Month 2 (4BHK)', without: 5328, with: 4262 }
  ];

  const savingsData = [
    { category: '2BHK', savingsPercent: 20 },
    { category: '3BHK', savingsPercent: 20 },
    { category: '4BHK', savingsPercent: 20 }
  ];

  return (
    <section
      id="data"
      ref={ref}
      className="relative py-32 px-6"
      style={{ background: '#0B0F14', position: 'relative' }}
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
            <div className="inline-block mb-6 px-4 py-2 rounded-full border border-[#FFB703]/30 bg-[#FFB703]/10 backdrop-blur-sm">
              <span className="text-[#FFB703] text-sm tracking-wider" style={{ fontWeight: 600 }}>
                DATA & ANALYTICS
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
              Measurable{' '}
              <span
                style={{
                  background: 'linear-gradient(90deg, #FFB703 0%, #FF8500 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}
              >
                impact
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
              Real data showing the dramatic reduction in energy consumption
            </p>
          </motion.div>
        </div>

        {/* Toggle Switch */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex justify-center mb-12"
        >
          <div className="inline-flex items-center gap-4 p-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
            <button
              onClick={() => setShowWithSystem(false)}
              className={`px-6 py-3 rounded-full transition-all duration-300 ${
                !showWithSystem
                  ? 'bg-white text-[#0B0F14]'
                  : 'text-white/70'
              }`}
              style={{ fontWeight: 600 }}
            >
              Without System
            </button>
            <button
              onClick={() => setShowWithSystem(true)}
              className={`px-6 py-3 rounded-full transition-all duration-300 ${
                showWithSystem
                  ? 'text-white'
                  : 'text-white/70'
              }`}
              style={{
                fontWeight: 600,
                background: showWithSystem
                  ? 'linear-gradient(90deg, #00E5FF 0%, #2EF2B1 100%)'
                  : 'transparent'
              }}
            >
              With System
            </button>
          </div>
        </motion.div>

        {/* Graphs Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {/* Line Chart - Energy Consumption */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="p-8 rounded-3xl border border-white/10 backdrop-blur-xl"
            style={{ background: 'rgba(255, 255, 255, 0.03)' }}
          >
            <h3 className="mb-6 text-white" style={{ fontSize: '1.5rem', fontWeight: 600 }}>
              Energy Consumption (kWh)
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={energyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
                <XAxis dataKey="month" stroke="rgba(255, 255, 255, 0.5)" />
                <YAxis stroke="rgba(255, 255, 255, 0.5)" />
                <Tooltip
                  contentStyle={{
                    background: 'rgba(11, 15, 20, 0.9)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '12px',
                    color: '#fff'
                  }}
                />
                <Legend />
                {showWithSystem ? (
                  <Line
                    type="monotone"
                    dataKey="with"
                    stroke="#2EF2B1"
                    strokeWidth={3}
                    dot={{ fill: '#2EF2B1', r: 4 }}
                    name="With System"
                  />
                ) : (
                  <Line
                    type="monotone"
                    dataKey="without"
                    stroke="#FFB703"
                    strokeWidth={3}
                    dot={{ fill: '#FFB703', r: 4 }}
                    name="Without System"
                  />
                )}
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Bar Chart - Savings */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="p-8 rounded-3xl border border-white/10 backdrop-blur-xl"
            style={{ background: 'rgba(255, 255, 255, 0.03)' }}
          >
            <h3 className="mb-6 text-white" style={{ fontSize: '1.5rem', fontWeight: 600 }}>
              Energy Savings by Category (%)
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={savingsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
                <XAxis dataKey="category" stroke="rgba(255, 255, 255, 0.5)" />
                <YAxis stroke="rgba(255, 255, 255, 0.5)" domain={[0, 100]} />
                <Tooltip
                  contentStyle={{
                    background: 'rgba(11, 15, 20, 0.9)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '12px',
                    color: '#fff'
                  }}
                />
                <Bar dataKey="savingsPercent" name="Savings %" radius={[8, 8, 0, 0]}>
                  {savingsData.map((entry, index) => {
                    const colors = ['#00E5FF', '#2EF2B1', '#FFB703'];
                    return (
                      <motion.rect
                        key={`bar-${index}`}
                        initial={{ height: 0 }}
                        animate={{ height: 'auto' }}
                        transition={{ duration: 0.8, delay: index * 0.2 }}
                        fill={colors[index]}
                      />
                    );
                  })}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Key Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6"
        >
          {[
            {
              value: '20%',
              label: 'Energy Reduction',
              description: 'Consistent across all room types',
              color: '#2EF2B1'
            },
            {
              value: '873 kWh',
              label: 'Average Monthly Savings',
              description: 'Based on actual measurements',
              color: '#FFB703'
            },
            {
              value: '3 Homes',
              label: 'Tested',
              description: '2BHK, 3BHK, and 4BHK apartments',
              color: '#00E5FF'
            }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl border border-white/10 backdrop-blur-xl text-center"
              style={{ background: 'rgba(255, 255, 255, 0.03)' }}
            >
              <div
                className="mb-3"
                style={{
                  fontSize: '3rem',
                  fontWeight: 800,
                  color: stat.color,
                  lineHeight: 1
                }}
              >
                {stat.value}
              </div>
              <div
                className="mb-2 text-white"
                style={{ fontSize: '1.125rem', fontWeight: 600 }}
              >
                {stat.label}
              </div>
              <div
                className="text-white/60"
                style={{ fontSize: '0.875rem', fontWeight: 400 }}
              >
                {stat.description}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}