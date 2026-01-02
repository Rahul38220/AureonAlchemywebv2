import { motion } from 'motion/react';
import { FileText, ExternalLink, FileCheck } from 'lucide-react';

export function ProjectReportPage() {
  return (
    <div className="min-h-screen" style={{ background: '#0B0F14' }}>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0">
          <div
            className="absolute top-1/4 left-1/3 w-[500px] h-[500px] rounded-full blur-3xl opacity-20"
            style={{ background: '#FFB703' }}
          />
          <div
            className="absolute bottom-1/4 right-1/3 w-[600px] h-[600px] rounded-full blur-3xl opacity-15"
            style={{ background: '#00E5FF' }}
          />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block mb-6 px-4 py-2 rounded-full border border-[#FFB703]/30 bg-[#FFB703]/10 backdrop-blur-sm">
              <span className="text-[#FFB703] text-sm tracking-wider" style={{ fontWeight: 600 }}>
                DOCUMENTATION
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
              Complete{' '}
              <span
                style={{
                  background: 'linear-gradient(90deg, #FFB703 0%, #00E5FF 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}
              >
                Project Report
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
              Comprehensive documentation of our Automated Classroom Energy System,
              including research, methodology, results, and technical specifications
            </p>
          </motion.div>
        </div>
      </section>

      {/* Link Holder Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative p-16 rounded-3xl overflow-hidden shadow-2xl text-center"
            style={{
              background: 'linear-gradient(135deg, rgba(255, 183, 3, 0.1) 0%, rgba(0, 229, 255, 0.1) 100%)',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}
          >
            <div
              className="mb-8 w-24 h-24 mx-auto rounded-3xl flex items-center justify-center"
              style={{
                background: '#FFB70320',
                border: '2px solid #FFB70340'
              }}
            >
              <FileText style={{ width: 48, height: 48, color: '#FFB703' }} />
            </div>

            <h2
              className="mb-6 text-white"
              style={{
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                fontWeight: 700,
                letterSpacing: '-0.02em'
              }}
            >
              Access Full Report
            </h2>

            <p
              className="mb-12 text-white/70"
              style={{
                fontSize: '1.125rem',
                lineHeight: 1.7,
                fontWeight: 400
              }}
            >
              Our complete project documentation is available on Google Drive.
              Click below to view or download the full report.
            </p>

            {}
            <div className="space-y-6">
              <a
                href="https://drive.google.com/file/d/1MhKb9LWQ6Lqji87xC44LYsE_c6RFUsLf/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full transition-all duration-300 hover:scale-105"
                style={{
                  background: 'linear-gradient(90deg, #FFB703 0%, #FF8500 100%)',
                  fontWeight: 600,
                  fontSize: '1.125rem',
                  color: '#0B0F14',
                  boxShadow: '0 8px 24px rgba(255, 183, 3, 0.3)'
                }}
              >
                <ExternalLink style={{ width: 24, height: 24 }} />
                View Report on Google Drive
              </a>

              <p
                className="text-white/40 text-sm"
                style={{ fontWeight: 500 }}
              >
                Replace the # in the href with your Google Drive link
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Report Contents */}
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
              What's Inside
            </h2>
            <p
              className="max-w-2xl mx-auto text-white/60"
              style={{ fontSize: '1.125rem', lineHeight: 1.7 }}
            >
              Comprehensive sections covering every aspect of our project
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: 'Executive Summary',
                description: 'Project overview, objectives, and key findings at a glance',
                color: '#00E5FF'
              },
              {
                title: 'Problem Statement',
                description: 'Detailed analysis of energy wastage in classrooms and its impact',
                color: '#2EF2B1'
              },
              {
                title: 'Research & Methodology',
                description: 'Data collection methods, surveys, and research approach',
                color: '#FFB703'
              },
              {
                title: 'System Design',
                description: 'Technical architecture, Arduino components, and circuit diagrams',
                color: '#FF8500'
              },
              {
                title: 'Implementation',
                description: 'Step-by-step build process, code, and system configuration',
                color: '#00E5FF'
              },
              {
                title: 'Testing & Results',
                description: 'Performance metrics, energy savings data, and analysis',
                color: '#2EF2B1'
              },
              {
                title: 'Scientific Principles',
                description: 'Physics, chemistry, and mathematics behind the system',
                color: '#FFB703'
              },
              {
                title: 'Conclusion & Future Scope',
                description: 'Key learnings, impact assessment, and potential improvements',
                color: '#FF8500'
              }
            ].map((section, index) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="relative p-6 rounded-2xl backdrop-blur-xl group"
                style={{
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.1)'
                }}
              >
                {/* Left accent line */}
                <div
                  className="absolute left-0 top-6 bottom-6 w-1 rounded-r-full"
                  style={{ background: section.color }}
                />

                <div className="pl-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3
                      className="text-white"
                      style={{ fontSize: '1.125rem', fontWeight: 700 }}
                    >
                      {section.title}
                    </h3>
                    <div
                      className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center opacity-60 group-hover:opacity-100 transition-opacity"
                      style={{ background: `${section.color}20` }}
                    >
                      <FileCheck style={{ width: 16, height: 16, color: section.color }} />
                    </div>
                  </div>
                  <p
                    className="text-white/60"
                    style={{ fontSize: '0.875rem', lineHeight: 1.6 }}
                  >
                    {section.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}