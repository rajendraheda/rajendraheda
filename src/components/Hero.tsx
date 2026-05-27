import type { FC } from 'react';
import './Hero.css';

export const Hero: FC = () => {
  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="hero" className="hero-section">
      {/* Background Pastel Light Leak Gradients */}
      <div className="glow-overlay hero-glow-1" style={{ top: '10%', right: '15%', width: '450px', height: '450px', backgroundColor: 'rgba(79, 70, 229, 0.06)' }}></div>
      <div className="glow-overlay hero-glow-2" style={{ top: '40%', left: '5%', width: '350px', height: '350px', backgroundColor: 'rgba(6, 182, 212, 0.05)' }}></div>
      
      <div className="container hero-container">
        {/* Left Column: Premium Value Proposition */}
        <div className="hero-content">
          <div className="badge">
            <span className="badge-dot"></span>
            Intelligence Unleashed
          </div>
          <h1 className="hero-title">
            We build the software that <span className="gradient-text">powers tech leaders</span>.
          </h1>
          <p className="hero-description">
            TradeLogics engineers world-class custom software architectures, elegant digital interfaces, and autonomous AI agents designed to automate complex workflows and scale enterprise performance.
          </p>
          <div className="hero-actions">
            <button onClick={() => handleScrollTo('contact')} className="btn-primary" id="btn-hero-cta">
              Request Proposal
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </button>
            <button onClick={() => handleScrollTo('sandbox')} className="btn-secondary" id="btn-hero-secondary">
              Try AI Sandbox
            </button>
          </div>

          {/* Social Proof metrics */}
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">99.9%</span>
              <span className="stat-label">Architecture Uptime</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-number">10x</span>
              <span className="stat-label">Workflow Automation</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-number">24/7</span>
              <span className="stat-label">AI Agent Coverage</span>
            </div>
          </div>
        </div>

        {/* Right Column: High-Fidelity Floating Dashboard Mockup */}
        <div className="hero-visual animate-float">
          <div className="dashboard-mockup">
            {/* Dashboard Header Bar */}
            <div className="mockup-header">
              <div className="window-dots">
                <span className="window-dot red"></span>
                <span className="window-dot yellow"></span>
                <span className="window-dot green"></span>
              </div>
              <div className="mockup-title">tradelogics-core-orchestrator.ts</div>
              <div className="mockup-status">
                <span className="status-pulse"></span>
                <span className="status-text">System Active</span>
              </div>
            </div>

            {/* Dashboard Workspace */}
            <div className="mockup-body">
              {/* Top Row Stats */}
              <div className="mockup-stats-row">
                <div className="mockup-stat-card">
                  <span className="m-stat-title">Active AI Agents</span>
                  <span className="m-stat-val">12</span>
                </div>
                <div className="mockup-stat-card">
                  <span className="m-stat-title">Node Congruence</span>
                  <span className="m-stat-val text-indigo">100%</span>
                </div>
                <div className="mockup-stat-card">
                  <span className="m-stat-title">CPU Utilization</span>
                  <span className="m-stat-val text-cyan">4.2%</span>
                </div>
              </div>

              {/* Grid Layout: Visual Flowchart & Live Terminal */}
              <div className="mockup-grid">
                {/* Node Graph Box */}
                <div className="mockup-card graph-card">
                  <div className="m-card-header">
                    <span>COGNITIVE NODE MAP</span>
                  </div>
                  <div className="m-card-body svg-container">
                    <svg className="node-svg" viewBox="0 0 200 120" width="100%" height="100%">
                      <defs>
                        <radialGradient id="glow" cx="50%" cy="50%" r="50%">
                          <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.3" />
                          <stop offset="100%" stopColor="#4f46e5" stopOpacity="0" />
                        </radialGradient>
                      </defs>
                      
                      {/* Connections */}
                      <path d="M 100,20 L 50,60" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="3 3" />
                      <path d="M 100,20 L 100,60" stroke="#4f46e5" strokeWidth="2" className="pulse-stroke" />
                      <path d="M 100,20 L 150,60" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="3 3" />
                      <path d="M 50,60 L 100,100" stroke="#cbd5e1" strokeWidth="1.5" />
                      <path d="M 100,60 L 100,100" stroke="#4f46e5" strokeWidth="2" className="pulse-stroke" />
                      <path d="M 150,60 L 100,100" stroke="#cbd5e1" strokeWidth="1.5" />

                      {/* Connection Glow rings */}
                      <circle cx="100" cy="20" r="16" fill="url(#glow)" />
                      <circle cx="100" cy="60" r="16" fill="url(#glow)" />

                      {/* Nodes */}
                      <circle cx="100" cy="20" r="8" fill="#4f46e5" className="node-circle" />
                      <circle cx="50" cy="60" r="7" fill="#7c3aed" />
                      <circle cx="100" cy="60" r="7" fill="#06b6d4" className="node-circle-cyan" />
                      <circle cx="150" cy="60" r="7" fill="#7c3aed" />
                      <circle cx="100" cy="100" r="8" fill="#4f46e5" />

                      {/* Text Labels */}
                      <text x="100" y="10" textAnchor="middle" fontSize="6" fontWeight="bold" fill="#0f172a">Orchestrator</text>
                      <text x="35" y="63" textAnchor="end" fontSize="5.5" fontWeight="500" fill="#475569">Data API</text>
                      <text x="112" y="63" textAnchor="start" fontSize="5.5" fontWeight="bold" fill="#0f172a">Decision Engine</text>
                      <text x="162" y="63" textAnchor="start" fontSize="5.5" fontWeight="500" fill="#475569">Predictor</text>
                      <text x="100" y="112" textAnchor="middle" fontSize="6" fontWeight="bold" fill="#0f172a">Action Runner</text>
                    </svg>
                  </div>
                </div>

                {/* Analytical Mini-chart Card */}
                <div className="mockup-card chart-card">
                  <div className="m-card-header">
                    <span>AGENT PERFORMANCE METRICS</span>
                  </div>
                  <div className="m-card-body">
                    <svg className="chart-svg" viewBox="0 0 160 70" width="100%" height="100%">
                      <defs>
                        <linearGradient id="chart-grad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.25" />
                          <stop offset="100%" stopColor="#4f46e5" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      {/* Grid lines */}
                      <line x1="0" y1="15" x2="160" y2="15" stroke="#f1f5f9" strokeWidth="1" />
                      <line x1="0" y1="35" x2="160" y2="35" stroke="#f1f5f9" strokeWidth="1" />
                      <line x1="0" y1="55" x2="160" y2="55" stroke="#f1f5f9" strokeWidth="1" />
                      
                      {/* Spark line area */}
                      <path d="M 0,60 Q 20,40 40,48 T 80,25 T 120,38 T 160,10 L 160,70 L 0,70 Z" fill="url(#chart-grad)" />
                      {/* Spark line */}
                      <path d="M 0,60 Q 20,40 40,48 T 80,25 T 120,38 T 160,10" fill="none" stroke="#4f46e5" strokeWidth="2.5" strokeLinecap="round" />
                      
                      {/* Indicator point */}
                      <circle cx="160" cy="10" r="4" fill="#06b6d4" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Code Snippet Console */}
              <div className="mockup-card code-card">
                <div className="m-card-header">
                  <span>AGENT INSTRUCTION LOG</span>
                </div>
                <div className="m-card-body code-text">
                  <span className="line-num">1</span> <span className="keyword">const</span> agent = <span className="keyword">new</span> <span className="class-name">TradeLogicsAgent</span>({'{'} id: <span className="string">"tl-agent-07"</span> {'}'});<br />
                  <span className="line-num">2</span> <span className="keyword">await</span> agent.initializeNode(<span className="string">"Decision Engine"</span>);<br />
                  <span className="line-num">3</span> <span className="keyword">const</span> metrics = <span className="keyword">await</span> agent.runAnalytics();<br />
                  <span className="line-num">4</span> console.log(<span className="string">"✓ Executing Action Runner node..."</span>);
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
