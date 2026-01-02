import { Hero } from '../components/Hero';
import { Problem } from '../components/Problem';
import { Solution } from '../components/Solution';
import { Arduino3D } from '../components/Arduino3D';
import { HowItWorks } from '../components/HowItWorks';
import { DataGraphs } from '../components/DataGraphs';
import { Impact } from '../components/Impact';
import { Footer } from '../components/Footer';

export function HomePage() {
  return (
    <>
      <Hero />
      <Problem />
      <Solution />
      <Arduino3D />
      <HowItWorks />
      <DataGraphs />
      <Impact />
      <Footer />
    </>
  );
}
