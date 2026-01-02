import { motion } from 'motion/react';
import { Heart, BookOpen, ExternalLink } from 'lucide-react';

export function AcknowledgementPage() {
  const acknowledgements = [
    {
      name: 'Priti Dave',
      role: 'Mentor and Physics Faculty',
      description: 'Provided continuous mentorship and guidance throughout the project. Helped in understanding physics concepts and encouraged systematic planning and execution. Her support was essential in improving the overall quality of the work.',
      color: '#00E5FF'
    },
    {
      name: 'Vimal Bhuva',
      role: 'Chemistry Faculty',
      description: 'Offered valuable guidance in chemistry-related concepts relevant to the project. Helped clarify theoretical understanding and supported academic learning. His inputs strengthened the scientific foundation of the project.',
      color: '#2EF2B1'
    },
    {
      name: 'Dharmesh Patel',
      role: 'Mathematics Faculty',
      description: 'Assisted with mathematical concepts, calculations, and logical reasoning. Provided guidance in data handling and problem-solving approaches. His support helped maintain accuracy and clarity in analysis.',
      color: '#FFB703'
    },
    {
      name: 'Nilesh Ladani',
      role: 'Physics Lab Faculty',
      description: 'Supported physics laboratory work and guided proper experimental procedures. Assisted in handling equipment and ensured correct practical implementation. His supervision was helpful during experimentation.',
      color: '#FF8500'
    },
    {
      name: 'Sanjay Bhalara',
      role: 'Physics Lab Faculty',
      description: 'Provided guidance and technical support in the physics laboratory. Helped in understanding practical aspects and ensured safe and correct execution of experiments. His assistance was valuable during lab work.',
      color: '#00E5FF'
    },
    {
      name: 'Arjun Mehta',
      role: 'Chemistry Lab Faculty',
      description: 'Guided chemistry laboratory work and supported practical experimentation. Assisted in understanding lab procedures and safety measures. His guidance contributed to accurate and reliable results.',
      color: '#2EF2B1'
    },
    {
      name: 'Support Staff',
      role: 'Facilities & Resources',
      description: 'Provided necessary facilities and assistance during the project work. Helped in managing resources and ensuring smooth execution. Their cooperation was essential for timely completion.',
      color: '#FFB703'
    },
    {
      name: 'Families',
      role: 'Moral Support',
      description: 'Provided constant encouragement, patience, and moral support throughout the project. Motivated the team during challenging phases. Their support played an important role in completing the project successfully.',
      color: '#FF8500'
    },
    {
      name: 'Friends',
      role: 'Encouragement & Cooperation',
      description: 'Offered encouragement, cooperation, and help whenever required. Supported teamwork and maintained a positive working environment. Their motivation contributed to smooth project progress.',
      color: '#00E5FF'
    }
  ];

  const bibliography = [
    {
      title: 'Sustainability Journal - MDPI',
      url: 'https://www.mdpi.com/2071-1050/12/22/9471',
      description: 'Research on energy efficiency and sustainable systems in educational buildings'
    },
    {
      title: 'Energy Saving System using PIR Sensor',
      url: 'https://www.ijraset.com/research-paper/energy-saving-system-using-a-pir-sensor',
      description: 'Technical research on motion sensor-based energy management'
    },
    {
      title: 'Energy-Efficient Lighting System Using LEDs and Sensors',
      url: 'https://ijireeice.com/papers/energy-efficient-lighting-system-using-leds-and-sensors/',
      description: 'Study on LED-based automated lighting solutions'
    },
    {
      title: 'Energy Savings Sensors - General Information',
      url: 'https://www.energysavingsensors.com/General-Information1.htm',
      description: 'Overview of sensor technologies for energy conservation'
    },
    {
      title: 'arXiv Research Paper',
      url: 'https://arxiv.org/abs/2503.13474',
      description: 'Advanced research on intelligent energy management systems'
    },
    {
      title: 'Arduino Project Hub - Automated System',
      url: 'https://projecthub.arduino.cc/jrachana/d8c23d1b-6905-4705-b743-d1b7ad701984',
      description: 'Arduino-based automation project implementation'
    },
    {
      title: 'GeeksforGeeks - Arduino PIR Sensor',
      url: 'https://www.geeksforgeeks.org/arduino-pir-sensor/',
      description: 'Technical guide for PIR sensor implementation with Arduino'
    },
    {
      title: 'Arduino Get Started - LDR Module',
      url: 'https://arduinogetstarted.com/tutorials/arduino-ldr-module',
      description: 'Tutorial on light-dependent resistor module integration'
    },
    {
      title: 'Sarkitshala - Interfacing PIR Sensor',
      url: 'https://www.sarkitshala.com/arduino/interfacing-pir-sensor',
      description: 'Comprehensive guide on PIR sensor interfacing'
    },
    {
      title: 'Electronics Tutorials',
      url: 'https://www.electronics-tutorials.ws',
      description: 'Foundation electronics and circuit design principles'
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
                GRATITUDE & REFERENCES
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
              Acknowledgement &{' '}
              <span
                style={{
                  background: 'linear-gradient(90deg, #00E5FF 0%, #2EF2B1 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}
              >
                Bibliography
              </span>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Acknowledgements */}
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
                  background: '#00E5FF20',
                  border: '2px solid #00E5FF40'
                }}
              >
                <Heart style={{ width: 24, height: 24, color: '#00E5FF' }} />
              </div>
              <h2
                className="text-[#0B0F14]"
                style={{
                  fontSize: 'clamp(1.75rem, 4vw, 3rem)',
                  fontWeight: 700,
                  letterSpacing: '-0.02em'
                }}
              >
                With Gratitude
              </h2>
            </div>
            <p
              className="max-w-3xl mx-auto text-[#0B0F14]/70"
              style={{
                fontSize: '1.125rem',
                lineHeight: 1.7,
                fontWeight: 400
              }}
            >
              We would like to express our sincere thanks to everyone who supported and guided us
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {acknowledgements.map((person, index) => (
              <motion.div
                key={person.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative p-8 rounded-3xl bg-white border border-black/5 shadow-lg hover:shadow-xl transition-all duration-500 group"
              >
                <div
                  className="absolute top-0 left-0 right-0 h-1 rounded-t-3xl"
                  style={{ background: person.color }}
                />

                <div
                  className="mb-6 w-14 h-14 rounded-2xl flex items-center justify-center"
                  style={{
                    background: `${person.color}20`,
                    border: `2px solid ${person.color}40`
                  }}
                >
                  <Heart style={{ width: 24, height: 24, color: person.color }} />
                </div>

                <h3
                  className="mb-2 text-[#0B0F14]"
                  style={{ fontSize: '1.375rem', fontWeight: 700 }}
                >
                  {person.name}
                </h3>

                <p
                  className="mb-4"
                  style={{
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    color: person.color
                  }}
                >
                  {person.role}
                </p>

                <p
                  className="text-[#0B0F14]/70"
                  style={{
                    fontSize: '0.9375rem',
                    lineHeight: 1.7,
                    fontWeight: 400
                  }}
                >
                  {person.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bibliography */}
      <section className="py-20 px-6" style={{ background: '#0B0F14' }}>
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
                <BookOpen style={{ width: 24, height: 24, color: '#2EF2B1' }} />
              </div>
              <h2
                className="text-white"
                style={{
                  fontSize: 'clamp(1.75rem, 4vw, 3rem)',
                  fontWeight: 700,
                  letterSpacing: '-0.02em'
                }}
              >
                Bibliography
              </h2>
            </div>
            <p
              className="max-w-3xl mx-auto text-white/70"
              style={{
                fontSize: '1.125rem',
                lineHeight: 1.7,
                fontWeight: 400
              }}
            >
              Research papers, articles, and resources that informed our project
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {bibliography.map((source, index) => (
              <motion.a
                key={index}
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="group p-6 rounded-3xl border border-white/10 backdrop-blur-xl hover:border-[#2EF2B1]/50 transition-all duration-300"
                style={{ background: 'rgba(255, 255, 255, 0.03)' }}
              >
                <div className="flex items-start gap-4">
                  <div
                    className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                    style={{
                      background: '#2EF2B120',
                      border: '1px solid #2EF2B140'
                    }}
                  >
                    <ExternalLink style={{ width: 18, height: 18, color: '#2EF2B1' }} />
                  </div>

                  <div className="flex-1">
                    <h3
                      className="mb-2 text-white group-hover:text-[#2EF2B1] transition-colors duration-300"
                      style={{ fontSize: '1.125rem', fontWeight: 600, lineHeight: 1.4 }}
                    >
                      {source.title}
                    </h3>
                    <p
                      className="text-white/60"
                      style={{ fontSize: '0.9375rem', lineHeight: 1.6 }}
                    >
                      {source.description}
                    </p>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}