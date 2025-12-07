import { Hero } from './components/landing/Hero';
import { Capacity } from './components/landing/Capacity';
import { UseCases } from './components/landing/UseCases';
import { CallDemo } from './components/landing/CallDemo';
import { Benefits } from './components/landing/Benefits';
import { Economics } from './components/landing/Economics';
import { HowItWorks } from './components/landing/HowItWorks';
import { Pricing } from './components/landing/Pricing';
import { ContactForm } from './components/landing/ContactForm';
import { Footer } from './components/landing/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <Capacity />
      <UseCases />
      <CallDemo />
      <Benefits />
      <Economics />
      <HowItWorks />
      <Pricing />
      <ContactForm />
      <Footer />
    </div>
  );
}