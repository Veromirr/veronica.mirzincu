import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Mail, Menu, X } from 'lucide-react';
import Modal from '../components/Modal';

const LandingPage = () => {
  const navigate = useNavigate();
  const [selectedCaseStudy, setSelectedCaseStudy] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const caseStudies = [
  {
    id: 1,
    title: 'Brand strategy & messaging alignment',
    shortDesc: 'A defined brand strategy with clear positioning and consistent messaging across all channels.',
    image: 'https://customer-assets.emergentagent.com/job_portfolio-showcase-991/artifacts/v3yxxfyp_Brand%20strategy%201.jpg',
    context: 'The business X is operating in a complex, regulated environment. The brand had evolved organically, resulting in inconsistent messaging and an unclear marketing position.',
    problem: [
    'Inconsistent brand messaging across channels',
    'Unclear positioning and value proposition',
    'Website content not aligned with target audience needs or pain points'],

    role: 'Acted as the central marketing lead, coordinating between a brand strategist/researcher, content and web developers to bring structure and alignment to the brand.',
    actions: [
    'Supported the development of a clear brand strategy grounded in audience research',
    'Worked with stakeholders to define a focused value proposition and USP',
    'Ensured brand messaging was consistently applied across website and social channels',
    'Supported a full website refresh to align content, structure, and messaging with target customer needs'],

    outcome: [
    'A defined brand strategy with a clear and differentiated value proposition',
    'Consistent messaging across website and social media',
    'New website aligned to target audiences and commercial objectives'],

    benefits: [
    'A clear, confident positioning instead of mixed messages',
    'One consistent story across websites and channels instead of fragmentation',
    'Better-qualified leads instead of no visible leads traction']

  },
  {
    id: 2,
    title: 'Content Strategy & Social Planning',
    shortDesc: '40% follower growth and 52% increase in high-quality leads YoY through structured content planning.',
    image: 'https://customer-assets.emergentagent.com/job_portfolio-showcase-991/artifacts/cpjh10h4_content%20strategy%202.jpg',
    context: 'Marketing activity was ongoing but lacked a clear, long-term content strategy. Messaging varied across channels and did not consistently support business priorities.',
    problem: [
    'No structured content or social strategy',
    'Inconsistent messaging across platforms',
    'Limited ability to build momentum or audience trust over time'],

    role: 'Owned content strategy and social planning, working closely with internal stakeholders to align content with business goals.',
    actions: [
    'Created a 12-month content strategy covering always-on content, campaigns, and event-led activity',
    'Defined core messaging pillars aligned with audience needs',
    'Planned and coordinated social content across channels to ensure clarity, consistency and constancy'],

    outcome: [
    '40% growth in followers across all social channels',
    '52% in high qualitative lead YoY',
    'Clear, consistent messaging across platforms',
    'Improved engagement and content coherence over time'],

    benefits: [
    'A clear content direction instead of ad-hoc posting',
    'Consistent messaging over time instead of one-off activity',
    'Sustainable audience growth instead of short-term spikes']

  },
  {
    id: 3,
    title: 'Campaign Strategy & Deployment',
    shortDesc: '80% webinar attendance rate and 50% increase in high-quality leads through integrated campaigns.',
    image: 'https://customer-assets.emergentagent.com/job_portfolio-showcase-991/artifacts/5yjqosiu_campaign%20strategy%203.jpg',
    context: 'A thematic campaign was required to demonstrate specialist expertise and thought leadership, centred around a webinar and supporting whitepaper.',
    problem: [
    'Need to clearly demonstrate specialist capabilities',
    'Build thought leadership on a complex topic',
    'Generate high-quality leads rather than volume'],

    role: 'Supported end-to-end campaign planning and execution in collaboration with external marketing agencies.',
    actions: [
    'Leading webinar setup to Zoom and leads delivery through Hubspot',
    'Coordinated content creation for thought leadership (webinar + whitepaper) with internal stakeholders',
    'Amplified campaign through social media, paid LinkedIn advertising, and email marketing',
    'Ensured messaging consistency across all touchpoints'],

    outcome: [
    '80% webinar attendance rate from registrations',
    '50% increase in high-quality leads',
    '1 opportunity won directly from the campaign',
    'Strong positioning of capabilities expertise'],

    benefits: [
    'Credible and honest blog pieces instead of promotional noise',
    'Campaigns built for lead quality instead of volume',
    'Clear campaign performance visibility instead of guesswork']

  },
  {
    id: 4,
    title: 'HubSpot CRM & Reporting Optimisation',
    shortDesc: 'Structured CRM and clear sales pipeline with improved reporting and cross-team alignment.',
    image: 'https://customer-assets.emergentagent.com/job_portfolio-showcase-991/artifacts/rjmip46p_hubspot%20CRM%204.jpg',
    context: 'The business was using HubSpot, but CRM and pipeline structure were inconsistent, limiting visibility into performance and impacting business development reporting.',
    problem: [
    'Disorganised CRM and unclear sales funnel stages',
    'Inaccurate or incomplete data',
    'Limited ability to report on pipeline health and marketing contribution'],

    role: 'Primary owner of HubSpot Marketing Hub and CRM optimisation, working closely with sales and accounts teams.',
    actions: [
    'Defined and implemented clear sales funnel stages',
    'Optimised deal stages and lifecycle alignment',
    'Cleaned and structured CRM data (contacts, companies, deals)',
    'Worked cross-functionally to improve data accuracy and consistency',
    'Built and maintained pipeline and funnel performance reports'],

    outcome: [
    'Clear, structured CRM and sales pipeline',
    'Improved accuracy of pipeline and conversion reporting',
    'Better visibility for leadership and business development teams',
    'Stronger alignment between marketing activity and sales outcomes'],

    benefits: [
    'A reliable sales pipeline instead of fragmented CRM data',
    'Shared visibility across marketing and sales instead of misalignment',
    'Clear, usable reporting instead of unclear numbers']

  }];


  const services = [
  {
    id: 1,
    title: 'Marketing Clarity Session',
    shortDesc: 'Help you make sense of what\'s working, what to stop, and what to focus on.',
    image: 'https://images.pexels.com/photos/8441820/pexels-photo-8441820.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    description: 'Most small business owners feel stuck, overwhelmed, or unsure where to start with marketing. I help you make sense of what\'s working, what to stop, and what to focus on.',
    benefits: [
    'Clear priorities so your time and budget work harder',
    'Key insights and practical next steps',
    'A suggested timeline for action']

  },
  {
    id: 2,
    title: 'Marketing Strategy & Planning',
    shortDesc: 'A simple marketing plan that tells you what to say, where to show up, and how to make it work.',
    image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODl8MHwxfHNlYXJjaHwxfHxzdHJhdGVnaWMlMjBwbGFubmluZ3xlbnwwfHx8fDE3NzQwMTcyNDB8MA&ixlib=rb-4.1.0&q=85',
    description: 'If you want to move from confusion to action, I create a simple marketing plan that tells you what to say, where to show up, and how to make it work.',
    benefits: [
    'Clear messaging your customers can understand',
    'Focus on the channels that will make the biggest impact',
    'A 3–6 month plan with content ideas and campaigns — only what matters']

  },
  {
    id: 3,
    title: 'One-off Project Support',
    shortDesc: 'Short-term, practical help to get your marketing projects moving.',
    image: 'https://images.pexels.com/photos/5257005/pexels-photo-5257005.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    description: 'Stuck on a campaign, launch, or website update? I provide short-term, practical help to get projects moving.',
    benefits: [
    'Hands-on guidance for social media, website content, or campaigns',
    'Quick wins and clarity, without long-term commitments']

  },
  {
    id: 4,
    title: 'CRM Setup & Management',
    shortDesc: 'Set up or clean your CRM so it works for you, not the other way around.',
    image: 'https://images.pexels.com/photos/7709293/pexels-photo-7709293.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    description: 'If your leads and data feel messy, I help you set up or clean your CRM so it works for you, not the other way around.',
    benefits: [
    'Organised CRM and clear sales pipeline',
    'Simple reporting to track leads and results',
    'A system that saves time and reduces stress']

  }];


  return (
    <div className="min-h-screen bg-nordic-light">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-nordic-white/95 backdrop-blur-sm z-50 border-b border-nordic-grey">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-lg sm:text-xl font-bold text-nordic-dark">Veronica Mirzincu</h1>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex gap-8 text-base">
              <a href="#home" className="text-gray-700 hover:text-nordic-dark transition-colors font-medium">Home</a>
              <a href="#case-studies" className="text-gray-700 hover:text-nordic-dark transition-colors font-medium">Case Studies</a>
              <a href="#services" className="text-gray-700 hover:text-nordic-dark transition-colors font-medium">Services</a>
              <button onClick={() => navigate('/cv')} className="text-gray-700 hover:text-nordic-dark transition-colors font-medium">Resume</button>
              <a href="#contact" className="text-gray-700 hover:text-nordic-dark transition-colors font-medium">Contact</a>
            </nav>
            
            {/* Mobile Menu Button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-nordic-dark hover:text-nordic-sage transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
          
          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav className="md:hidden mt-4 pb-4 flex flex-col gap-4 text-base border-t border-nordic-grey pt-4">
              <a 
                href="#home" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-gray-700 hover:text-nordic-dark transition-colors font-medium"
              >
                Home
              </a>
              <a 
                href="#case-studies" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-gray-700 hover:text-nordic-dark transition-colors font-medium"
              >
                Case Studies
              </a>
              <a 
                href="#services" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-gray-700 hover:text-nordic-dark transition-colors font-medium"
              >
                Services
              </a>
              <button 
                onClick={() => { navigate('/cv'); setMobileMenuOpen(false); }}
                className="text-gray-700 hover:text-nordic-dark transition-colors font-medium text-left"
              >
                Resume
              </button>
              <a 
                href="#contact" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-gray-700 hover:text-nordic-dark transition-colors font-medium"
              >
                Contact
              </a>
            </nav>
          )}
        </div>
      </header>

      {/* Home Section */}
      <section id="home" className="pt-32 sm:pt-32 pb-16 sm:pb-24 px-4 sm:px-6 bg-nordic-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif font-bold text-nordic-dark mb-12 sm:mb-20 text-center leading-tight">Your marketing partner for strategy and branding

          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-start mb-12">
            {/* Left Column - Text Content - Always first on mobile but image on right on desktop */}
            <div className="max-w-xl">
              <p className="text-lg sm:text-xl text-nordic-dark mb-6 sm:mb-8 leading-relaxed">
                I am a marketing strategist who helps small businesses turn overwhelming marketing activities into one clear, focused plan:
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <span className="text-nordic-sage font-bold text-lg mr-4 mt-1">1.</span>
                  <p className="text-gray-700 text-lg leading-relaxed">
                    Building a clear positioning and consistent messaging of your product or services.
                  </p>
                </div>
                
                <div className="flex items-start">
                  <span className="text-nordic-sage font-bold text-lg mr-4 mt-1">2.</span>
                  <p className="text-gray-700 text-lg leading-relaxed">
                    Developing a marketing strategy with a structured content plan.
                  </p>
                </div>
                
                <div className="flex items-start">
                  <span className="text-nordic-sage font-bold text-lg mr-4 mt-1">3.</span>
                  <p className="text-gray-700 text-lg leading-relaxed">
                    Producing simple marketing reporting that can be understood to show results.
                  </p>
                </div>
              </div>
            </div>
            
            {/* Right Column - Image */}
            <div className="flex justify-center">
              <div className="h-full flex items-stretch">
                <img
                  src="https://customer-assets.emergentagent.com/job_portfolio-showcase-991/artifacts/zqqn7i99_IMG_2296.JPG"
                  alt="Marketing Professional"
                  className="w-full max-w-sm md:max-w-md object-cover object-center !rounded-t-lg !rounded-b-lg !rounded-l-lg !rounded-r-lg shadow-lg"
                  style={{ height: '100%', minHeight: '100%' }} />

              </div>
            </div>
          </div>
          
          {/* CTA Button */}
          <div className="text-center mt-8 sm:mt-0">
            <a
              href="mailto:Veronicamirzincu@gmail.com"
              className="inline-flex items-center justify-center bg-nordic-sage hover:bg-nordic-sage/90 text-white font-semibold px-10 py-4 rounded-lg shadow-md hover:shadow-lg transition-all text-lg">

              Let's chat
            </a>
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section id="case-studies" className="py-24 px-6 bg-nordic-light">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-4xl font-serif font-bold text-nordic-dark mb-16 text-center">Case Studies</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {caseStudies.map((study) =>
            <div
              key={study.id}
              onClick={() => setSelectedCaseStudy(study)}
              className="bg-nordic-white rounded-lg overflow-hidden shadow-sm border border-nordic-grey hover:shadow-lg transition-all cursor-pointer group">

                <div className="h-40 overflow-hidden">
                  <img
                  src={study.image}
                  alt={study.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />

                </div>
                <div className="p-4">
                  <h4 className="text-base font-serif font-bold text-nordic-dark group-hover:text-nordic-sage transition-colors leading-tight">
                    {study.title}
                  </h4>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 px-6 bg-gradient-to-b from-nordic-white to-nordic-light">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-5xl font-serif font-bold text-nordic-dark mb-4">Services</h3>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">Choose the support that fits your business need

            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
            <div
              key={service.id}
              className={`p-8 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 ${
              index % 2 === 0 ? 'bg-white' : 'bg-nordic-sage/5'} border-2 border-transparent hover:border-nordic-sage`
              }>

                <div className="flex items-start gap-4 mb-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-nordic-sage rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-xl">{index + 1}</span>
                  </div>
                  <h4 className="text-2xl font-serif font-bold text-nordic-dark leading-tight pt-2">
                    {service.title}
                  </h4>
                </div>
                
                <div className="ml-16">
                  <p className="text-gray-700 leading-relaxed mb-6 text-base">
                    {service.description}
                  </p>
                  
                  <p className="text-sm font-semibold text-nordic-sage mb-3 uppercase tracking-wide">What you get:</p>
                  <ul className="space-y-3">
                    {service.benefits.map((benefit, idx) => (
                      <li key={idx} className="text-gray-700 flex items-start leading-relaxed">
                        <span className="text-nordic-sage mr-3 mt-1 text-lg">✓</span>
                        <span className="text-base">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 sm:py-24 px-4 sm:px-6 bg-nordic-sage/10">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl sm:text-4xl font-serif font-bold text-nordic-dark mb-6 sm:mb-8">Contact Me</h3>
          <p className="text-nordic-dark text-base sm:text-lg mb-8 sm:mb-12 leading-relaxed px-4">
            Curious whether we'd be a good fit? Let's start with a conversation.
          </p>
          
          <div className="bg-nordic-white p-6 sm:p-12 rounded-lg shadow-md border border-nordic-grey max-w-lg mx-auto">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-nordic-sage rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
              <Mail className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
            </div>
            <p className="text-gray-600 text-xs sm:text-sm uppercase tracking-wide mb-3">Send me an email →</p>
            <a
              href="mailto:Veronicamirzincu@gmail.com"
              className="text-lg sm:text-2xl font-semibold text-nordic-dark hover:text-nordic-sage transition-colors break-all">veronicamirzincu@gmail.com


            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-nordic-white py-8 px-6 border-t border-nordic-grey">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center gap-4">
            <a
              href="https://linkedin.com/in/veronicamirzincu"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-nordic-sage hover:text-nordic-dark transition-colors">

              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
              <span className="font-medium">linkedin.com/in/veronicamirzincu</span>
            </a>
            <p className="text-gray-600 text-sm">© 2026 Veronica Mirzincu. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Case Study Modal */}
      <Modal
        isOpen={!!selectedCaseStudy}
        onClose={() => setSelectedCaseStudy(null)}
        title={selectedCaseStudy?.title || ''}>

        {selectedCaseStudy &&
        <div className="space-y-6">
            <div>
              <h5 className="font-semibold text-nordic-dark mb-2">Context:</h5>
              <p className="text-gray-700 leading-relaxed">{selectedCaseStudy.context}</p>
            </div>
            
            <div>
              <h5 className="font-semibold text-nordic-dark mb-2">Problem:</h5>
              <ul className="space-y-2">
                {selectedCaseStudy.problem.map((item, idx) =>
              <li key={idx} className="text-gray-700 flex items-start">
                    <span className="text-nordic-sage mr-2">•</span>
                    <span>{item}</span>
                  </li>
              )}
              </ul>
            </div>
            
            <div>
              <h5 className="font-semibold text-nordic-dark mb-2">My role:</h5>
              <p className="text-gray-700 leading-relaxed mb-3">{selectedCaseStudy.role}</p>
              <ul className="space-y-2">
                {selectedCaseStudy.actions.map((action, idx) =>
              <li key={idx} className="text-gray-700 flex items-start">
                    <span className="text-nordic-sage mr-2">•</span>
                    <span>{action}</span>
                  </li>
              )}
              </ul>
            </div>
            
            <div>
              <h5 className="font-semibold text-nordic-dark mb-2">Outcome:</h5>
              <ul className="space-y-2">
                {selectedCaseStudy.outcome.map((item, idx) =>
              <li key={idx} className="text-gray-700 flex items-start">
                    <span className="text-nordic-sage mr-2">•</span>
                    <span>{item}</span>
                  </li>
              )}
              </ul>
            </div>
            
            <div className="bg-nordic-light p-6 rounded-lg">
              <h5 className="font-semibold text-nordic-dark mb-3">What's in for YOU?</h5>
              <ul className="space-y-2">
                {selectedCaseStudy.benefits.map((benefit, idx) =>
              <li key={idx} className="text-gray-700 flex items-start">
                    <span className="text-nordic-sage mr-2">•</span>
                    <span>{benefit}</span>
                  </li>
              )}
              </ul>
            </div>
          </div>
        }
      </Modal>

    </div>);

};

export default LandingPage;