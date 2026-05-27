import type { FC, ReactNode } from 'react';
import './TechStack.css';

interface TechItem {
  name: string;
  category: string;
  icon: ReactNode;
}

export const TechStack: FC = () => {
  const technologies: TechItem[] = [
    {
      name: "React",
      category: "Frontend",
      icon: <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="2"></circle><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2Z"></path><path d="M12 6c-3.3 0-6 2.7-6 6s2.7 6 6 6 6-2.7 6-6-2.7-6-6-6Z"></path></svg>
    },
    {
      name: "TypeScript",
      category: "Languages",
      icon: <span className="tech-txt-icon">TS</span>
    },
    {
      name: "Node.js",
      category: "Backend",
      icon: <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5Z"></path><path d="M2 17l10 5 10-5"></path><path d="M2 12l10 5 10-5"></path></svg>
    },
    {
      name: "Python",
      category: "AI & Logic",
      icon: <span className="tech-txt-icon">Py</span>
    },
    {
      name: "PostgreSQL",
      category: "Databases",
      icon: <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"></path></svg>
    },
    {
      name: "Amazon Web Services",
      category: "Infrastructure",
      icon: <span className="tech-txt-icon">AWS</span>
    },
    {
      name: "Docker",
      category: "DevOps",
      icon: <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect><rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect></svg>
    },
    {
      name: "Gemini / OpenAI API",
      category: "AI Cognitive",
      icon: <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
    }
  ];

  return (
    <section id="tech" className="tech-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="badge">Tech Stack</div>
          <h2>Our Production-Grade Stack</h2>
          <p>We leverage industrial-grade technologies to construct secure, high-concurrency systems that withstand growth, scale automatically, and support cognitive AI agents seamlessly.</p>
        </div>

        {/* Dynamic Logo Grid */}
        <div className="tech-grid">
          {technologies.map((tech, index) => (
            <div key={index} className="tech-card" id={`tech-card-${index}`}>
              <div className="tech-icon-container">
                {tech.icon}
              </div>
              <div className="tech-meta">
                <span className="tech-name">{tech.name}</span>
                <span className="tech-cat">{tech.category}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Tech Tagline Callout */}
        <div className="tech-callout">
          <p className="callout-text">
            <strong>Architecture Integrity Statement:</strong> All TradeLogics custom projects are structured with strict static typing, complete automation test coverages, and standardized continuous integration/deployment (CI/CD) pipelines.
          </p>
        </div>
      </div>
    </section>
  );
};
