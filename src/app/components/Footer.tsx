import { motion } from 'motion/react';
import { Mail, School, Users } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative py-16 px-6" style={{ background: '#0B0F14' }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Project Info */}
          <div>
            <h3
              className="mb-4 text-white"
              style={{ fontSize: '1.5rem', fontWeight: 700 }}
            >
              ACES
            </h3>
            <p
              className="text-white/60 mb-4"
              style={{ fontSize: '0.9375rem', lineHeight: 1.6, fontWeight: 400 }}
            >
              Automated Classroom Energy System - A sustainable solution for intelligent
              energy management in educational institutions.
            </p>
            <div className="flex items-center gap-2 text-white/40">
              <div
                className="w-2 h-2 rounded-full"
                style={{ background: '#2EF2B1' }}
              />
              <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>
                Science Project 2025
              </span>
            </div>
          </div>

          {/* School Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{
                  background: 'rgba(0, 229, 255, 0.1)',
                  border: '1px solid rgba(0, 229, 255, 0.2)'
                }}
              >
                <School style={{ width: 20, height: 20, color: '#00E5FF' }} />
              </div>
              <h4 className="text-white" style={{ fontSize: '1.125rem', fontWeight: 600 }}>
                Institution
              </h4>
            </div>
            <p
              className="text-white/60"
              style={{ fontSize: '0.9375rem', lineHeight: 1.6, fontWeight: 400 }}
            >
              S.N.Kansagra School
              <br />
              Department of Science & Technology
              <br />
              Class XI - Science Stream
            </p>
          </div>

          {/* Team Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{
                  background: 'rgba(46, 242, 177, 0.1)',
                  border: '1px solid rgba(46, 242, 177, 0.2)'
                }}
              >
                <Users style={{ width: 20, height: 20, color: '#2EF2B1' }} />
              </div>
              <h4 className="text-white" style={{ fontSize: '1.125rem', fontWeight: 600 }}>
                Project Team
              </h4>
            </div>
            <p
              className="text-white/60 mb-4"
              style={{ fontSize: '0.9375rem', lineHeight: 1.6, fontWeight: 400 }}
            >
              Pratham Joshi,
              Diya Mehta,
              Harnish Dalsania,
              Swara Thummar,
              Dhruvi Vadodaria
              <br />
              Guide: Priti Dave Ma'am
            </p>
            <div className="flex items-center gap-2 text-white/60">
              <Mail style={{ width: 16, height: 16 }} />
              <a
                href="mailto:your.email@example.com"
                className="hover:text-[#00E5FF] transition-colors duration-300"
                style={{ fontSize: '0.875rem', fontWeight: 500 }}
              >
                aureonalchemy@gmail.com
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mb-8" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p
            className="text-white/40 text-center md:text-left"
            style={{ fontSize: '0.875rem', fontWeight: 400 }}
          >
            © 2025 Aureon Alchemy. Created for educational purposes.
          </p>

          <div className="flex items-center gap-6">
            {['Arduino', 'Sensors', 'IoT', 'Green Tech'].map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full text-white/50"
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 500,
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)'
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-0 left-1/4 w-64 h-64 rounded-full blur-3xl opacity-5" style={{ background: '#00E5FF' }} />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full blur-3xl opacity-5" style={{ background: '#2EF2B1' }} />
      </div>
    </footer>
  );
}
