import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Atom, FlaskConical, Calculator, ChevronDown } from 'lucide-react';

export function ScientificPage() {
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  const sections = [
    {
      id: 'physics',
      title: 'Physics Integration',
      icon: Atom,
      color: '#00E5FF',
      topics: [
        {
          title: 'PIR Sensor (Passive Infrared Sensor)',
          overview: 'Operates within the infrared region of the electromagnetic spectrum. Detects thermal radiation emitted by warm bodies through the pyroelectric effect, where temperature changes generate electric charges in specialized materials.',
          application: 'Detects human presence in classrooms by sensing infrared radiation from body heat. The pyroelectric material responds only to motion, ensuring devices activate only when the space is occupied, eliminating wastage during non-occupancy.'
        },
        {
          title: 'DHT11 Temperature Sensor',
          overview: 'Uses semiconductor temperature dependence and capacitive humidity sensing. Electrical properties of the semiconductor change predictably with temperature, while water molecules absorbed in the dielectric material alter capacitance for humidity measurement.',
          application: 'Continuously monitors ambient temperature and humidity to regulate fan operation and speed, ensuring thermal comfort while minimizing energy consumption through real-time environmental feedback.'
        },
        {
          title: 'LDR Module (Light Dependent Resistor)',
          overview: 'Operates on photoconductivity principle where light absorption excites electrons across the semiconductor band gap. Incident photons generate electron-hole pairs, decreasing resistance with increasing light intensity.',
          application: 'Detects ambient light levels to determine whether artificial lighting is required. Prevents unnecessary energy consumption during daylight by automatically controlling LED activation based on natural light availability.'
        },
        {
          title: 'Transistor',
          overview: 'Functions based on quantum band theory and controlled charge transport. Fermi level engineering through doping creates regions that control current flow. Drift-diffusion equations govern carrier movement, enabling amplification and switching.',
          application: 'Amplifies low-power sensor signals to control high-power devices like LEDs and fans. Acts as a crucial interface between sensor data and physical action, enabling safe and efficient device control.'
        },
        {
          title: 'L298N Motor Driver',
          overview: 'Controls DC motors using electromagnetic induction and pulse width modulation (PWM). Electric current in motor windings generates magnetic fields that interact to produce rotational motion. PWM enables efficient speed control through duty cycle variation.',
          application: 'Interfaces between Arduino and DC fan, allowing precise speed control based on temperature sensor data. Enables dynamic fan operation that adjusts to environmental conditions, optimizing energy use and comfort.'
        },
        {
          title: 'Resistors',
          overview: 'Function through ohmic conduction governed by Ohm\'s law. Electron-lattice scattering limits current flow, while Joule heating converts electrical energy to thermal energy. Temperature coefficient affects resistance stability.',
          application: 'Limit current to LEDs and regulate transistor base current, ensuring components operate within safe limits. Prevent overheating and electrical failure while maintaining circuit stability and energy efficiency.'
        },
        {
          title: 'LED (Light Emitting Diode)',
          overview: 'Semiconductor device that converts electrical energy directly into light through electroluminescence. Electrons recombining with holes in the semiconductor junction release energy as photons, with minimal heat generation.',
          application: 'Provides efficient, low-power illumination that activates only when occupancy is detected and ambient light is insufficient, significantly reducing lighting energy consumption compared to traditional bulbs.'
        },
        {
          title: 'Jumper Wires',
          overview: 'Conductive copper wires enabling electrical conduction through free electron movement. Maintain circuit continuity and potential difference while minimizing resistive losses through high conductivity.',
          application: 'Connect sensors, Arduino, LEDs, resistors, and motor driver, allowing electrical signals and power to flow accurately between components, enabling flexible circuit implementation and testing.'
        }
      ]
    },
    {
      id: 'chemistry',
      title: 'Chemistry Integration',
      icon: FlaskConical,
      color: '#2EF2B1',
      topics: [
        {
          title: 'Atomic Structure & Electron Configuration',
          overview: 'All electrical components operate based on electron behavior within atoms. Valence electrons in outermost shells determine electrical conductivity. Elements with loosely held valence electrons enable current flow, while tightly bound electrons resist movement.',
          application: 'Explains why copper is used for wiring (high conductivity) while rubber serves as insulation. Atomic-level electron configuration directly governs material selection in circuit design and component choice.'
        },
        {
          title: 'Metallic Bonding & Conductors',
          overview: 'Metallic bonding creates delocalized electron clouds where valence electrons move freely through the lattice. This orderly structure minimizes electron scattering, reducing resistance and enabling efficient electrical and thermal conduction.',
          application: 'Copper jumper wires and breadboard connections serve as low-resistance pathways for energy transmission. Metallic bonding ensures minimal energy loss and reliable signal transmission between components.'
        },
        {
          title: 'Semiconductor Chemistry & Doping',
          overview: 'Semiconductors like silicon use covalent bonding where atoms share electrons. Doping introduces impurity atoms to modify electrical behavior—pentavalent dopants add electrons while trivalent dopants create holes, enabling controlled conductivity.',
          application: 'Semiconductor chemistry enables transistors to amplify and switch, sensors to detect environmental changes, and microcontrollers to process signals accurately, forming the foundation of system automation.'
        },
        {
          title: 'Electrochemistry & Battery Chemistry',
          overview: 'Batteries operate as electrochemical cells converting chemical energy to electrical energy through redox reactions. Oxidation at the anode releases electrons while reduction at the cathode consumes them, with electrolyte facilitating ionic movement.',
          application: 'Battery provides reliable energy source for sensors and control circuits, especially when external power is unavailable. Electrochemical principles enable portable, independent system operation.'
        },
        {
          title: 'Thermochemistry & Energy Dissipation',
          overview: 'Electrons colliding with vibrating lattice ions transfer kinetic energy, converting electrical energy into thermal energy. Excessive heat can alter bonding arrangements and accelerate chemical degradation of components.',
          application: 'Understanding heat generation guides component selection and thermal management, ensuring safe operation and preventing performance degradation through proper heat dissipation and material stability.'
        },
        {
          title: 'Green Chemistry & Sustainability',
          overview: 'Efficient energy use reduces chemical wear of components, slows battery depletion, and lowers thermal stress. Reduced electricity demand decreases chemical emissions from fuel combustion at power plants.',
          application: 'System demonstrates how chemical principles apply to sustainable technology development with reduced environmental impact through intelligent energy management and efficient material usage.'
        }
      ]
    },
    {
      id: 'mathematics',
      title: 'Mathematics Integration',
      icon: Calculator,
      color: '#FFB703',
      topics: [
        {
          title: 'Sensor Data Interpretation',
          overview: 'PIR outputs binary signals (0 or 1) modeled as step functions. DHT11 produces continuous temperature values (0–50°C) for proportional control. LDR resistance varies inversely with light intensity, expressed as mathematical relationships.',
          application: 'Mathematical functions convert sensor readings into actionable control signals. Temperature data becomes fan speed through linear equations, while LDR voltage determines lighting needs via voltage divider formulas.'
        },
        {
          title: 'Rate of Change & Threshold Analysis',
          overview: 'Derivatives of sensor outputs with respect to time detect significant changes. Sudden motion detection, smooth temperature transitions, and stable light measurements use mathematical rate analysis to prevent abrupt system responses.',
          application: 'PIR triggers immediate action on motion detection. Temperature derivatives enable smooth fan speed adjustments. LDR rate analysis prevents light flickering during minor ambient changes, ensuring comfortable operation.'
        },
        {
          title: 'Control Logic & Optimization',
          overview: 'Conditional inequalities determine device states: lights activate when motion is detected AND ambient light is low. Optimization techniques minimize energy consumption while maintaining comfort by calculating minimum required device operation.',
          application: 'Mathematical logic ensures lights operate only when PIR detects occupancy AND LDR indicates insufficient light. Fan speed optimizes to lowest level maintaining target temperature, forming constraint-based optimization.'
        },
        {
          title: 'Power & Energy Calculations',
          overview: 'Energy usage calculated using P = V × I for power and E = ∫P dt for total energy. Total consumption sums individual device energies. Statistical methods like mean consumption and reduction percentages quantify efficiency.',
          application: 'Calculates exact energy consumption for LEDs, fan, and sensors. Compares automated versus manual operation, producing quantitative energy savings that demonstrate system effectiveness with precise numerical data.'
        },
        {
          title: 'Statistical Analysis & Error Handling',
          overview: 'Frequency of occupancy, probability of device operation, and average usage duration use statistical modeling. Moving averages and weighted averages filter sensor noise, ensuring stable readings despite fluctuations.',
          application: 'Statistical models predict usage patterns for preemptive adjustments. Error analysis techniques stabilize sensor readings through mathematical filtering, ensuring reliable device control without false triggers.'
        },
        {
          title: 'Scalability & Proportional Modeling',
          overview: 'System expansion to multiple rooms uses proportional scaling where total energy equals sum of individual zone consumption. Mathematical scaling ensures predictable behavior across larger implementations.',
          application: 'Enables system extension to multiple classrooms while maintaining efficiency. Mathematical proportional models allow accurate prediction of energy savings when deploying across entire school buildings.'
        }
      ]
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
                SCIENTIFIC INSIGHTS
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
              Science{' '}
              <span
                style={{
                  background: 'linear-gradient(90deg, #00E5FF 0%, #2EF2B1 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}
              >
                Integration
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
              Click on each subject to explore how fundamental scientific principles power our energy management system
            </p>
          </motion.div>
        </div>
      </section>

      {/* Interactive Sections */}
      <section className="py-20 px-6" style={{ background: '#F5F7FA' }}>
        <div className="max-w-6xl mx-auto space-y-6">
          {sections.map((section, index) => (
            <motion.div
              key={section.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <button
                onClick={() => setExpandedSection(expandedSection === section.id ? null : section.id)}
                className="w-full p-8 rounded-3xl bg-white border-2 border-black/5 shadow-lg hover:shadow-xl transition-all duration-300 text-left"
                style={{
                  borderColor: expandedSection === section.id ? section.color : 'rgba(0,0,0,0.05)'
                }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center"
                      style={{
                        background: `${section.color}20`,
                        border: `2px solid ${section.color}40`
                      }}
                    >
                      <section.icon style={{ width: 28, height: 28, color: section.color }} />
                    </div>
                    <h2
                      className="text-[#0B0F14]"
                      style={{
                        fontSize: 'clamp(1.5rem, 3vw, 2.25rem)',
                        fontWeight: 700,
                        letterSpacing: '-0.02em'
                      }}
                    >
                      {section.title}
                    </h2>
                  </div>

                  <motion.div
                    animate={{ rotate: expandedSection === section.id ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown style={{ width: 28, height: 28, color: section.color }} />
                  </motion.div>
                </div>
              </button>

              <AnimatePresence>
                {expandedSection === section.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="p-8 mt-4 rounded-3xl bg-white border border-black/5 shadow-lg space-y-8">
                      {section.topics.map((topic, topicIndex) => (
                        <motion.div
                          key={topicIndex}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.4, delay: topicIndex * 0.1 }}
                          className="pb-8 border-b border-black/10 last:border-b-0 last:pb-0"
                        >
                          <h3
                            className="mb-4"
                            style={{
                              fontSize: '1.375rem',
                              fontWeight: 700,
                              color: section.color
                            }}
                          >
                            {topic.title}
                          </h3>

                          <div className="space-y-4">
                            <div>
                              <h4
                                className="mb-2 text-[#0B0F14]"
                                style={{
                                  fontSize: '1rem',
                                  fontWeight: 600,
                                  textTransform: 'uppercase',
                                  letterSpacing: '0.05em'
                                }}
                              >
                                Concept Overview:
                              </h4>
                              <p
                                className="text-[#0B0F14]/80"
                                style={{
                                  fontSize: '1.0625rem',
                                  lineHeight: 1.7,
                                  fontWeight: 400
                                }}
                              >
                                {topic.overview}
                              </p>
                            </div>

                            <div>
                              <h4
                                className="mb-2 text-[#0B0F14]"
                                style={{
                                  fontSize: '1rem',
                                  fontWeight: 600,
                                  textTransform: 'uppercase',
                                  letterSpacing: '0.05em'
                                }}
                              >
                                Project Application:
                              </h4>
                              <p
                                className="text-[#0B0F14]/80"
                                style={{
                                  fontSize: '1.0625rem',
                                  lineHeight: 1.7,
                                  fontWeight: 400
                                }}
                              >
                                {topic.application}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
