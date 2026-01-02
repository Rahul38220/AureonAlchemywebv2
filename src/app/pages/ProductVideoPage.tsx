import { motion } from 'motion/react';
import { Play, Video, Zap, Image } from 'lucide-react';

export function ProductVideoPage() {
  return (
    <div className="min-h-screen" style={{ background: '#0B0F14' }}>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0">
          <div
            className="absolute top-1/4 right-1/4 w-[600px] h-[600px] rounded-full blur-3xl opacity-20"
            style={{ background: '#00E5FF' }}
          />
          <div
            className="absolute bottom-1/4 left-1/3 w-[500px] h-[500px] rounded-full blur-3xl opacity-15"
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
                PRODUCT DEMONSTRATION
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
              See the{' '}
              <span
                style={{
                  background: 'linear-gradient(90deg, #00E5FF 0%, #2EF2B1 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}
              >
                System in Action
              </span>
            </h1>

            <p
              className="max-w-3xl mx-auto text-white/70"
              style={{
                fontSize: 'clamp(1rem, 1.5vw, 1.25rem)',
                lineHeight: 1.7,
                fontWeight: 400
              }}
            >
              Experience the Automated Classroom Energy System working in real-time,
              showcasing its intelligent features and energy-saving capabilities
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Video Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden shadow-2xl"
            style={{
              background: 'linear-gradient(135deg, rgba(0, 229, 255, 0.1) 0%, rgba(46, 242, 177, 0.1) 100%)',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}
          >
            {/* Video Container */}
            <div className="relative aspect-video bg-black/40 backdrop-blur-sm">
              {/* Placeholder for video - replace with actual video URL */}
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/d18mXdk3M4o?si=SyK9AF_HAbCR_aB_"
                title="Product Demonstration Video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
              
              {/* Overlay gradient */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: 'linear-gradient(to bottom, transparent 0%, rgba(11, 15, 20, 0.3) 100%)'
                }}
              />
            </div>

            {/* Video Info */}
            <div className="p-8 border-t border-white/10">
              <div className="flex items-start justify-between gap-6">
                <div>
                  <h3
                    className="mb-2 text-white"
                    style={{ fontSize: '1.5rem', fontWeight: 700 }}
                  >
                    Product Demo: Automated Classroom Energy System
                  </h3>
                  <p
                    className="text-white/60"
                    style={{ fontSize: '1rem', lineHeight: 1.7 }}
                  >
                    Watch how our Arduino-powered system automatically controls lights and fans
                    based on occupancy and environmental conditions
                  </p>
                </div>
                <div
                  className="flex-shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center"
                  style={{
                    background: '#00E5FF20',
                    border: '2px solid #00E5FF40'
                  }}
                >
                  <Video style={{ width: 28, height: 28, color: '#00E5FF' }} />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Highlight */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2
              className="mb-6 text-white"
              style={{
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                fontWeight: 700,
                letterSpacing: '-0.02em'
              }}
            >
              What You'll See
            </h2>
            <p
              className="max-w-2xl mx-auto text-white/60"
              style={{ fontSize: '1.125rem', lineHeight: 1.7 }}
            >
              Key demonstrations showcased in the product video
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Play,
                title: 'Real-time Operation',
                description: 'See the system detect occupancy and respond instantly to environmental changes',
                color: '#00E5FF'
              },
              {
                icon: Zap,
                title: 'Energy Intelligence',
                description: 'Watch how the system optimizes power consumption and reduces wastage',
                color: '#2EF2B1'
              },
              {
                icon: Video,
                title: 'Complete Workflow',
                description: 'Experience the full automation cycle from detection to action',
                color: '#FFB703'
              }
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative p-8 rounded-3xl backdrop-blur-xl"
                style={{
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.1)'
                }}
              >
                <div
                  className="mb-6 w-16 h-16 rounded-2xl flex items-center justify-center"
                  style={{
                    background: `${feature.color}20`,
                    border: `2px solid ${feature.color}40`
                  }}
                >
                  <feature.icon style={{ width: 28, height: 28, color: feature.color }} />
                </div>

                <h3
                  className="mb-3 text-white"
                  style={{ fontSize: '1.25rem', fontWeight: 700 }}
                >
                  {feature.title}
                </h3>

                <p
                  className="text-white/60"
                  style={{ fontSize: '0.9375rem', lineHeight: 1.7 }}
                >
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Poster Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative p-16 rounded-3xl overflow-hidden shadow-2xl text-center"
            style={{
              background: 'linear-gradient(135deg, rgba(46, 242, 177, 0.1) 0%, rgba(255, 183, 3, 0.1) 100%)',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}
          >
            <div
              className="mb-8 w-24 h-24 mx-auto rounded-3xl flex items-center justify-center"
              style={{
                background: '#2EF2B120',
                border: '2px solid #2EF2B140'
              }}
            >
              <Image style={{ width: 48, height: 48, color: '#2EF2B1' }} />
            </div>

            <h2
              className="mb-6 text-white"
              style={{
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                fontWeight: 700,
                letterSpacing: '-0.02em'
              }}
            >
              Project Poster
            </h2>

            <p
              className="mb-12 text-white/70"
              style={{
                fontSize: '1.125rem',
                lineHeight: 1.7,
                fontWeight: 400
              }}
            >
              View our visual project poster with key highlights, design overview, and system architecture.
            </p>

            <div className="space-y-6">
              <a
                href="https://drive.google.com/drive/u/2/folders/1w7n18-fmjog59bUTqYmKDImxdhL7EoqM"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full transition-all duration-300 hover:scale-105"
                style={{
                  background: 'linear-gradient(90deg, #2EF2B1 0%, #00E5FF 100%)',
                  fontWeight: 600,
                  fontSize: '1.125rem',
                  color: '#0B0F14',
                  boxShadow: '0 8px 24px rgba(46, 242, 177, 0.3)'
                }}
              >
                <Image style={{ width: 24, height: 24 }} />
                View Poster on Google Drive
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}