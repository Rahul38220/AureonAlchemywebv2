import { motion } from 'motion/react';
import { Mail, School } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function TeamPage() {
  const teamMembers = [
    {
      name: 'Pratham Joshi',
      role: 'Technical Development & Web Development',
      description: 'Pratham was responsible for the technical development of the product and also worked on website development.',
      class: '11-A',
      color: '#00E5FF'
    },
    {
      name: 'Diya Mehta',
      role: 'Technical Lead & Research',
      description: 'Diya contributed to the technical aspects of the product, carried out the research work, and developed the project website.',
      class: '11-A',
      color: '#2EF2B1'
    },
    {
      name: 'Swara Thummar',
      role: 'Design & Aesthetics',
      description: 'Swara managed the aesthetics and visual design of the project, focusing on presentation and appearance.',
      class: '11-A',
      color: '#FFB703'
    },
    {
      name: 'Dhruvi Vadodarya',
      role: 'Visual Design & Presentation',
      description: 'Dhruvi worked on the aesthetic design and visual presentation, ensuring consistency and clarity.',
      class: '11-A',
      color: '#FF8500'
    },
    {
      name: 'Harnish Dalsania',
      role: 'Technical Implementation',
      description: 'Harnish contributed to the technical aspects of the project and supported implementation and troubleshooting.',
      class: '11-A',
      color: '#00E5FF'
    }
  ];

  return (
    <div className="min-h-screen" style={{ background: '#F5F7FA' }}>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden" style={{ background: 'linear-gradient(135deg, #0B0F14 0%, #1a1f2e 100%)' }}>
        <div className="absolute inset-0">
          <div
            className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full blur-3xl opacity-10"
            style={{ background: '#00E5FF' }}
          />
          <div
            className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] rounded-full blur-3xl opacity-10"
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
                OUR TEAM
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
              Meet the{' '}
              <span
                style={{
                  background: 'linear-gradient(90deg, #00E5FF 0%, #2EF2B1 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}
              >
                Minds Behind
              </span>
              <br />
              the Innovation
            </h1>

            <p
              className="max-w-3xl mx-auto text-white/70"
              style={{
                fontSize: 'clamp(1rem, 1.5vw, 1.25rem)',
                lineHeight: 1.7,
                fontWeight: 400
              }}
            >
              A dedicated group of students from Class 11-A who combined their skills,
              passion, and creativity to create this energy-saving solution
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team Image */}
      <section className="relative py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden shadow-2xl"
          >
            <ImageWithFallback
              src="https://i.ibb.co/VcjhW5ZK/IMG-20260101-WA0000.jpg"
              alt="Team collaboration"
              className="w-full h-auto"
            />
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(to top, rgba(11, 15, 20, 0.7) 0%, transparent 50%)'
              }}
            />
          </motion.div>
        </div>
      </section>

      {/* Team Members Grid */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative p-8 rounded-3xl bg-white border border-black/5 shadow-lg hover:shadow-2xl transition-all duration-500 group"
              >
                {/* Top accent line */}
                <div
                  className="absolute top-0 left-0 right-0 h-1 rounded-t-3xl"
                  style={{ background: member.color }}
                />

                {/* Icon */}
                <div
                  className="mb-6 w-16 h-16 rounded-2xl flex items-center justify-center"
                  style={{
                    background: `${member.color}20`,
                    border: `2px solid ${member.color}40`
                  }}
                >
                  <span
                    style={{
                      fontSize: '1.5rem',
                      fontWeight: 700,
                      color: member.color
                    }}
                  >
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>

                {/* Content */}
                <div className="mb-2 flex items-center justify-between">
                  <h3
                    className="text-[#0B0F14]"
                    style={{ fontSize: '1.5rem', fontWeight: 700 }}
                  >
                    {member.name}
                  </h3>
                  <span
                    className="px-3 py-1 rounded-full text-xs"
                    style={{
                      background: `${member.color}20`,
                      color: member.color,
                      fontWeight: 600
                    }}
                  >
                    {member.class}
                  </span>
                </div>

                <p
                  className="mb-4"
                  style={{
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    color: member.color
                  }}
                >
                  {member.role}
                </p>

                <p
                  className="text-[#0B0F14]/70"
                  style={{
                    fontSize: '0.9375rem',
                    lineHeight: 1.7,
                    fontWeight: 400
                  }}
                >
                  {member.description}
                </p>

                {/* Hover indicator */}
                <div
                  className="absolute bottom-6 right-6 w-8 h-8 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: `${member.color}20` }}
                >
                  <span style={{ color: member.color, fontWeight: 700 }}>→</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 px-6" style={{ background: '#0B0F14' }}>
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2
              className="mb-12 text-white"
              style={{
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                fontWeight: 700,
                letterSpacing: '-0.02em'
              }}
            >
              Get in Touch
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Email */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="p-8 rounded-3xl border border-white/10 backdrop-blur-xl"
                style={{ background: 'rgba(255, 255, 255, 0.03)' }}
              >
                <div
                  className="mb-4 w-14 h-14 mx-auto rounded-2xl flex items-center justify-center"
                  style={{
                    background: '#00E5FF20',
                    border: '2px solid #00E5FF40'
                  }}
                >
                  <Mail style={{ width: 24, height: 24, color: '#00E5FF' }} />
                </div>
                <h3 className="mb-2 text-white" style={{ fontSize: '1.25rem', fontWeight: 600 }}>
                  Email
                </h3>
                <a
                  href="mailto:aureonalchemy@gmail.com"
                  className="text-[#00E5FF] hover:underline"
                  style={{ fontSize: '1rem', fontWeight: 500 }}
                >
                  aureonalchemy@gmail.com
                </a>
              </motion.div>

              {/* School */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="p-8 rounded-3xl border border-white/10 backdrop-blur-xl"
                style={{ background: 'rgba(255, 255, 255, 0.03)' }}
              >
                <div
                  className="mb-4 w-14 h-14 mx-auto rounded-2xl flex items-center justify-center"
                  style={{
                    background: '#2EF2B120',
                    border: '2px solid #2EF2B140'
                  }}
                >
                  <School style={{ width: 24, height: 24, color: '#2EF2B1' }} />
                </div>
                <h3 className="mb-2 text-white" style={{ fontSize: '1.25rem', fontWeight: 600 }}>
                  School
                </h3>
                <p
                  className="text-[#2EF2B1]"
                  style={{ fontSize: '1rem', fontWeight: 500 }}
                >
                  S N Kansagra School
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}