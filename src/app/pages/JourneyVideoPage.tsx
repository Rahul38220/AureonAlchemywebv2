import { motion } from 'motion/react';
import { Film, Users, Lightbulb, Award } from 'lucide-react';

export function JourneyVideoPage() {
  return (
    <div className="min-h-screen" style={{ background: '#0B0F14', position: 'relative' }}>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden" style={{ position: 'relative' }}>
        <div className="absolute inset-0">
          <div
            className="absolute top-1/3 left-1/4 w-[500px] h-[500px] rounded-full blur-3xl opacity-20"
            style={{ background: '#2EF2B1' }}
          />
          <div
            className="absolute bottom-1/3 right-1/4 w-[600px] h-[600px] rounded-full blur-3xl opacity-15"
            style={{ background: '#FFB703' }}
          />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block mb-6 px-4 py-2 rounded-full border border-[#2EF2B1]/30 bg-[#2EF2B1]/10 backdrop-blur-sm">
              <span className="text-[#2EF2B1] text-sm tracking-wider" style={{ fontWeight: 600 }}>
                OUR JOURNEY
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
                  background: 'linear-gradient(90deg, #2EF2B1 0%, #FFB703 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}
              >
                Concept to Reality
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
              Follow our team's inspiring journey through the challenges, breakthroughs,
              and moments that shaped this innovative energy-saving solution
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
              background: 'linear-gradient(135deg, rgba(46, 242, 177, 0.1) 0%, rgba(255, 183, 3, 0.1) 100%)',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}
          >
            {/* Video Container */}
            <div className="relative aspect-video bg-black/40 backdrop-blur-sm">
              {/* Placeholder for video - replace with actual video URL */}
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/RsNZkBKYQjI?si=PYx3NCU49zHKxADq"
                title="Journey Video"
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
                    Our Journey: Building the Future of Energy Conservation
                  </h3>
                  <p
                    className="text-white/60"
                    style={{ fontSize: '1rem', lineHeight: 1.7 }}
                  >
                    Discover the story behind our project - from initial inspiration to final implementation,
                    capturing the dedication and teamwork that made it all possible
                  </p>
                </div>
                <div
                  className="flex-shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center"
                  style={{
                    background: '#2EF2B120',
                    border: '2px solid #2EF2B140'
                  }}
                >
                  <Film style={{ width: 28, height: 28, color: '#2EF2B1' }} />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Journey Highlights */}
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
              Journey Highlights
            </h2>
            <p
              className="max-w-2xl mx-auto text-white/60"
              style={{ fontSize: '1.125rem', lineHeight: 1.7 }}
            >
              Key moments and milestones captured in our journey video
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: Lightbulb,
                title: 'The Spark of Innovation',
                description: 'How we identified the energy wastage problem in classrooms and brainstormed solutions',
                color: '#FFB703'
              },
              {
                icon: Users,
                title: 'Team Collaboration',
                description: 'Behind-the-scenes footage of our team working together, overcoming challenges',
                color: '#2EF2B1'
              },
              {
                icon: Award,
                title: 'Building & Testing',
                description: 'The process of assembling the Arduino system and conducting real-world tests',
                color: '#00E5FF'
              },
              {
                icon: Film,
                title: 'Final Results',
                description: 'Showcasing the completed project and its impact on energy conservation',
                color: '#FF8500'
              }
            ].map((highlight, index) => (
              <motion.div
                key={highlight.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative p-8 rounded-3xl backdrop-blur-xl group hover:scale-105 transition-transform duration-500"
                style={{
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.1)'
                }}
              >
                <div className="flex items-start gap-6">
                  <div
                    className="flex-shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center"
                    style={{
                      background: `${highlight.color}20`,
                      border: `2px solid ${highlight.color}40`
                    }}
                  >
                    <highlight.icon style={{ width: 28, height: 28, color: highlight.color }} />
                  </div>

                  <div>
                    <h3
                      className="mb-3 text-white"
                      style={{ fontSize: '1.25rem', fontWeight: 700 }}
                    >
                      {highlight.title}
                    </h3>

                    <p
                      className="text-white/60"
                      style={{ fontSize: '0.9375rem', lineHeight: 1.7 }}
                    >
                      {highlight.description}
                    </p>
                  </div>
                </div>

                {/* Accent line */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-1 rounded-b-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: highlight.color }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative p-12 rounded-3xl text-center overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, rgba(46, 242, 177, 0.05) 0%, rgba(255, 183, 3, 0.05) 100%)',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}
          >
            {/* Background decoration */}
            <div
              className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-20"
              style={{ background: '#2EF2B1' }}
            />

            <div className="relative z-10">
              <div className="mb-6 text-6xl text-[#2EF2B1] opacity-50">"</div>
              <p
                className="mb-6 text-white/90"
                style={{
                  fontSize: 'clamp(1.125rem, 2vw, 1.5rem)',
                  lineHeight: 1.7,
                  fontWeight: 500,
                  fontStyle: 'italic'
                }}
              >
                This journey taught us that innovation isn't just about technology—
                it's about teamwork, persistence, and the belief that we can make a difference
              </p>
              <p
                className="text-[#2EF2B1]"
                style={{ fontSize: '1rem', fontWeight: 600 }}
              >
                — Team Aureon Alchemy
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}