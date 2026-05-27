import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { AISandbox } from './components/AISandbox';
import { TechStack } from './components/TechStack';
import { ContactForm } from './components/ContactForm';
import { Footer } from './components/Footer';

function App() {
  return (
    <>
      {/* Sticky Navigation Header */}
      <Navbar />

      {/* Main Structural Modules */}
      <main className="main-content" style={{ flexGrow: 1 }}>
        {/* Hero Landing */}
        <Hero />
        
        {/* Corporate Services */}
        <Services />
        
        {/* Live AI Agent simulation */}
        <AISandbox />
        
        {/* Technical stack matrix */}
        <TechStack />
        
        {/* Lead Capture Proposal request */}
        <ContactForm />
      </main>

      {/* Modern responsive Footer */}
      <Footer />
    </>
  );
}

export default App;
