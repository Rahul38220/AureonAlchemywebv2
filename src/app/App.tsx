import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { HomePage } from './pages/HomePage';
import { TeamPage } from './pages/TeamPage';
import { ConceptPage } from './pages/ConceptPage';
import { EnergyPage } from './pages/EnergyPage';
import { ScientificPage } from './pages/ScientificPage';
import { AcknowledgementPage } from './pages/AcknowledgementPage';
import { ProductVideoPage } from './pages/ProductVideoPage';
import { JourneyVideoPage } from './pages/JourneyVideoPage';
import { ProjectReportPage } from './pages/ProjectReportPage';

export default function App() {
  return (
    <BrowserRouter>
      <div className="relative" style={{ fontFamily: 'Inter, sans-serif' }}>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/concept" element={<ConceptPage />} />
          <Route path="/energy" element={<EnergyPage />} />
          <Route path="/scientific" element={<ScientificPage />} />
          <Route path="/acknowledgement" element={<AcknowledgementPage />} />
          <Route path="/product-video" element={<ProductVideoPage />} />
          <Route path="/journey-video" element={<JourneyVideoPage />} />
          <Route path="/project-report" element={<ProjectReportPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}