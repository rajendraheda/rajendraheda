import { useState } from 'react';
import type { FC } from 'react';
import './ContactForm.css';

type ProjectType = 'software' | 'ai-agent' | 'web-ui' | 'consulting';
type BudgetRange = 'small' | 'medium' | 'large' | 'enterprise';

interface FormData {
  name: string;
  email: string;
  company: string;
  projectType: ProjectType;
  budget: BudgetRange;
  details: string;
}

export const ContactForm: FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    company: '',
    projectType: 'software',
    budget: 'medium',
    details: ''
  });

  const [formState, setFormState] = useState<'idle' | 'submitting' | 'verifying' | 'estimating' | 'success'>('idle');
  const [ticketId, setTicketId] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const selectProjectType = (type: ProjectType) => {
    setFormData((prev) => ({ ...prev, projectType: type }));
  };

  const selectBudget = (budget: BudgetRange) => {
    setFormData((prev) => ({ ...prev, budget: budget }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      alert("Please fill in your Name and Email address.");
      return;
    }

    setFormState('submitting');
    
    // Simulate multi-phase agent submission
    setTimeout(() => {
      setFormState('verifying');
      
      setTimeout(() => {
        setFormState('estimating');
        
        setTimeout(() => {
          const generatedId = `TL-${Math.floor(10000 + Math.random() * 90000)}`;
          setTicketId(generatedId);
          setFormState('success');
        }, 1200);
      }, 1000);
    }, 800);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="badge">Get in touch</div>
          <h2>Let's Engineer Your Vision</h2>
          <p>Tell us about your technical requirements or target goals. Our team and intelligent analysis systems will review the project and respond with a structured proposal estimate.</p>
        </div>

        {/* Form Container */}
        <div className="contact-card">
          
          {formState === 'idle' && (
            <form onSubmit={handleSubmit} className="inquiry-form">
              <div className="form-grid-two">
                {/* Name */}
                <div className="form-group">
                  <label htmlFor="name" className="form-label">Your Name *</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    required 
                    value={formData.name} 
                    onChange={handleInputChange} 
                    className="input-field" 
                    placeholder="Jane Doe" 
                  />
                </div>
                {/* Email */}
                <div className="form-group">
                  <label htmlFor="email" className="form-label">Email Address *</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    required 
                    value={formData.email} 
                    onChange={handleInputChange} 
                    className="input-field" 
                    placeholder="jane@company.com" 
                  />
                </div>
              </div>

              <div className="form-grid-two">
                {/* Company Name */}
                <div className="form-group">
                  <label htmlFor="company" className="form-label">Company Name</label>
                  <input 
                    type="text" 
                    id="company" 
                    name="company" 
                    value={formData.company} 
                    onChange={handleInputChange} 
                    className="input-field" 
                    placeholder="Acme Corp" 
                  />
                </div>
                {/* Dummy field for alignment or additional info */}
                <div className="form-group">
                  <label className="form-label">Preferred Timeline</label>
                  <input 
                    type="text" 
                    className="input-field" 
                    placeholder="Immediate / 1-3 Months" 
                  />
                </div>
              </div>

              {/* Project Type Select Pills */}
              <div className="form-group">
                <label className="form-label">What can we build for you?</label>
                <div className="project-type-selector">
                  <button 
                    type="button" 
                    className={`selector-pill ${formData.projectType === 'software' ? 'pill-active' : ''}`}
                    onClick={() => selectProjectType('software')}
                    id="pill-software"
                  >
                    Custom Enterprise Software
                  </button>
                  <button 
                    type="button" 
                    className={`selector-pill ${formData.projectType === 'ai-agent' ? 'pill-active' : ''}`}
                    onClick={() => selectProjectType('ai-agent')}
                    id="pill-ai-agent"
                  >
                    Autonomous AI Agent
                  </button>
                  <button 
                    type="button" 
                    className={`selector-pill ${formData.projectType === 'web-ui' ? 'pill-active' : ''}`}
                    onClick={() => selectProjectType('web-ui')}
                    id="pill-web-ui"
                  >
                    Web / Mobile UI Frontend
                  </button>
                  <button 
                    type="button" 
                    className={`selector-pill ${formData.projectType === 'consulting' ? 'pill-active' : ''}`}
                    onClick={() => selectProjectType('consulting')}
                    id="pill-consulting"
                  >
                    Scaling & Consulting
                  </button>
                </div>
              </div>

              {/* Budget Range Select Cards */}
              <div className="form-group">
                <label className="form-label">Estimated Project Budget Range</label>
                <div className="budget-selector-grid">
                  <button 
                    type="button" 
                    className={`budget-card-btn ${formData.budget === 'small' ? 'budget-card-active' : ''}`}
                    onClick={() => selectBudget('small')}
                    id="budget-small"
                  >
                    <span className="budget-range">&lt; $10k</span>
                    <span className="budget-desc">MVP / Scoping</span>
                  </button>
                  <button 
                    type="button" 
                    className={`budget-card-btn ${formData.budget === 'medium' ? 'budget-card-active' : ''}`}
                    onClick={() => selectBudget('medium')}
                    id="budget-medium"
                  >
                    <span className="budget-range">$10k - $25k</span>
                    <span className="budget-desc">Standard Dev</span>
                  </button>
                  <button 
                    type="button" 
                    className={`budget-card-btn ${formData.budget === 'large' ? 'budget-card-active' : ''}`}
                    onClick={() => selectBudget('large')}
                    id="budget-large"
                  >
                    <span className="budget-range">$25k - $100k</span>
                    <span className="budget-desc">Scale Platform</span>
                  </button>
                  <button 
                    type="button" 
                    className={`budget-card-btn ${formData.budget === 'enterprise' ? 'budget-card-active' : ''}`}
                    onClick={() => selectBudget('enterprise')}
                    id="budget-enterprise"
                  >
                    <span className="budget-range">$100k+</span>
                    <span className="budget-desc">Custom Enterprise</span>
                  </button>
                </div>
              </div>

              {/* Details Text Area */}
              <div className="form-group">
                <label htmlFor="details" className="form-label">Project Details & Objectives</label>
                <textarea 
                  id="details" 
                  name="details" 
                  rows={4}
                  value={formData.details} 
                  onChange={handleInputChange} 
                  className="input-field textarea-field" 
                  placeholder="Outline key features, target integrations, or custom requirements..."
                />
              </div>

              {/* Submit Button */}
              <button type="submit" className="btn-primary form-submit-btn" id="btn-submit-inquiry">
                Submit Inquiry Proposal
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </button>
            </form>
          )}

          {/* Submission Processing & Loaders */}
          {formState !== 'idle' && formState !== 'success' && (
            <div className="form-loader-container">
              <div className="loader-ring">
                <span className="loader-sector"></span>
              </div>
              <div className="loader-text-status">
                {formState === 'submitting' && (
                  <span className="load-status animate-fade">Establishing secure websocket link...</span>
                )}
                {formState === 'verifying' && (
                  <span className="load-status animate-fade">Verifying data payload & schema validation...</span>
                )}
                {formState === 'estimating' && (
                  <span className="load-status animate-fade">TradeLogics AI mapping resource allocation estimates...</span>
                )}
              </div>
            </div>
          )}

          {/* Success Response */}
          {formState === 'success' && (
            <div className="form-success-card animate-fade">
              <div className="success-icon-box">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
              </div>
              <h3 className="success-heading">Proposal Logged Successfully</h3>
              
              <div className="success-receipt-box">
                <div className="receipt-row">
                  <span className="receipt-lbl">TICKET ID</span>
                  <span className="receipt-val code-font">{ticketId}</span>
                </div>
                <div className="receipt-row">
                  <span className="receipt-lbl">STATUS</span>
                  <span className="receipt-val text-green">QUEUED FOR ENGINE AUDIT</span>
                </div>
                <div className="receipt-row">
                  <span className="receipt-lbl">ASSIGNED WORKER</span>
                  <span className="receipt-val">tl-allocator-agent-11</span>
                </div>
              </div>

              <p className="success-note">
                An automated coordinator has processed and cataloged your request metrics. An engineering architect from TradeLogics will reach out directly to your provided email (<strong>{formData.email}</strong>) within 4 business hours with custom technical scope suggestions.
              </p>

              <button 
                type="button" 
                onClick={() => setFormState('idle')} 
                className="btn-secondary"
                id="btn-form-reset"
              >
                Submit Another Inquiry
              </button>
            </div>
          )}

        </div>
      </div>
    </section>
  );
};
