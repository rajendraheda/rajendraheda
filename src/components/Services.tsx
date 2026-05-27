import type { FC, ReactNode } from 'react';
import './Services.css';

interface ServiceItem {
  id: string;
  icon: ReactNode;
  title: string;
  description: string;
  features: string[];
}

export const Services: FC = () => {
  const servicesData: ServiceItem[] = [
    {
      id: "custom-software",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="service-icon-svg">
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
          <line x1="8" y1="21" x2="16" y2="21"></line>
          <line x1="12" y1="17" x2="12" y2="21"></line>
        </svg>
      ),
      title: "Custom Enterprise Software",
      description: "We design and engineer bespoke, scalable backend platforms, core databases, and high-capacity APIs tailored precisely to your operational needs.",
      features: ["Custom API Architectures", "High-capacity Databases", "System Integrations"]
    },
    {
      id: "ai-agents",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="service-icon-svg">
          <path d="M12 2a10 10 0 0 1 7.54 16.59c-.44.47-.63 1.09-.54 1.71a2 2 0 0 0 2 1.7h.06a2 2 0 0 0 1.94-1.51c.3-.95.84-2.52 1.48-4.7a10 10 0 0 1-12.44-13.7Z"></path>
          <circle cx="12" cy="12" r="3"></circle>
          <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"></path>
        </svg>
      ),
      title: "Autonomous AI Agents",
      description: "Harness next-generation cognitive systems. We develop custom LLM agents, automated task orchestrators, and AI pipelines to streamline enterprise manual effort.",
      features: ["Multi-Agent Orchestration", "Natural Language Workflows", "Intelligent Automation"]
    },
    {
      id: "interactive-ui",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="service-icon-svg">
          <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"></path>
          <path d="M12 8V16"></path>
          <path d="M8 12H16"></path>
        </svg>
      ),
      title: "Interactive Web & Mobile UI",
      description: "We build gorgeous, high-fidelity frontends that wow customers. Fully responsive, highly interactive, and optimized for seamless cross-platform performance.",
      features: ["React / React Native Solutions", "Premium Interactive UI/UX", "High-performance Load Speed"]
    },
    {
      id: "cloud-consulting",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="service-icon-svg">
          <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10Z"></path>
        </svg>
      ),
      title: "Cloud Scale & Technology Consulting",
      description: "Scale your architectures with absolute confidence. We audit performance bottlenecks, migrate infrastructure securely, and plan serverless high-scaling setups.",
      features: ["Multi-Region Serverless Setup", "Performance Bottleneck Audits", "Secure Architecture Migrations"]
    }
  ];

  return (
    <section id="services" className="services-section">
      <div className="container">
        {/* Section Title */}
        <div className="section-header">
          <div className="badge">Our Expertise</div>
          <h2>World-Class Digital Solutions</h2>
          <p>We provide full-spectrum engineering services to build, optimize, and automate custom software tailored for startup agility and enterprise scale.</p>
        </div>

        {/* Services Grid */}
        <div className="services-grid">
          {servicesData.map((service) => (
            <div key={service.id} className="service-card" id={`card-${service.id}`}>
              {/* Card Accent Glow */}
              <div className="service-card-glow"></div>
              
              {/* Icon Container */}
              <div className="service-icon-box">
                {service.icon}
              </div>

              {/* Content */}
              <h3 className="service-title">{service.title}</h3>
              <p className="service-desc">{service.description}</p>

              {/* Bullet Features */}
              <ul className="service-bullets">
                {service.features.map((feature, i) => (
                  <li key={i} className="service-bullet-item">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="bullet-check"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
