import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Mail } from 'lucide-react';
import Modal from '../components/Modal';

const LandingPage = () => {
  const navigate = useNavigate();
  const [selectedCaseStudy, setSelectedCaseStudy] = useState(null);
  const [selectedService, setSelectedService] = useState(null);

  const homeCards = [
    {
      number: '1.',
      text: 'Building a clear positioning and consistent messaging of your product or services.',
      image: 'https://images.pexels.com/photos/7661590/pexels-photo-7661590.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940'
    },
    {
      number: '2.',
      text: 'Developing a marketing strategy with a structured content plan.',
      image: 'https://images.unsplash.com/photo-1533750349088-cd871a92f312?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzF8MHwxfHNlYXJjaHwxfHxtYXJrZXRpbmclMjBzdHJhdGVneXxlbnwwfHx8fDE3NzQwMTcxODB8MA&ixlib=rb-4.1.0&q=85'
    },
    {
      number: '3.',
      text: 'Producing simple marketing reporting that can be understood to show results.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjV8MHwxfHNlYXJjaHwyfHxhbmFseXRpY3MlMjBkYXNoYm9hcmR8ZW58MHx8fHwxNzc0MDE3MTgzfDA&ixlib=rb-4.1.0&q=85'
    }
  ];

  const caseStudies = [
    {
      id: 1,
      title: 'Brand strategy & messaging alignment',
      shortDesc: 'A defined brand strategy with clear positioning and consistent messaging across all channels.',
      image: 'https://images.pexels.com/photos/7688466/pexels-photo-7688466.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
      context: 'The business X is operating in a complex, regulated environment. The brand had evolved organically, resulting in inconsistent messaging and an unclear marketing position.',
      problem: [
        'Inconsistent brand messaging across channels',
        'Unclear positioning and value proposition',
        'Website content not aligned with target audience needs or pain points'
      ],
      role: 'Acted as the central marketing lead, coordinating between a brand strategist/researcher, content and web developers to bring structure and alignment to the brand.',
      actions: [
        'Supported the development of a clear brand strategy grounded in audience research',
        'Worked with stakeholders to define a focused value proposition and USP',
        'Ensured brand messaging was consistently applied across website and social channels',
        'Supported a full website refresh to align content, structure, and messaging with target customer needs'
      ],
      outcome: [
        'A defined brand strategy with a clear and differentiated value proposition',
        'Consistent messaging across website and social media',
        'New website aligned to target audiences and commercial objectives'
      ],
      benefits: [
        'A clear, confident positioning instead of mixed messages',
        'One consistent story across websites and channels instead of fragmentation',
        'Better-qualified leads instead of no visible leads traction'
      ]
    },
    {
      id: 2,
      title: 'Content Strategy & Social Planning',
      shortDesc: '40% follower growth and 52% increase in high-quality leads YoY through structured content planning.',
      image: 'https://images.pexels.com/photos/7668396/pexels-photo-7668396.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
      context: 'Marketing activity was ongoing but lacked a clear, long-term content strategy. Messaging varied across channels and did not consistently support business priorities.',
      problem: [
        'No structured content or social strategy',
        'Inconsistent messaging across platforms',
        'Limited ability to build momentum or audience trust over time'
      ],
      role: 'Owned content strategy and social planning, working closely with internal stakeholders to align content with business goals.',
      actions: [
        'Created a 12-month content strategy covering always-on content, campaigns, and event-led activity',
        'Defined core messaging pillars aligned with audience needs',
        'Planned and coordinated social content across channels to ensure clarity, consistency and constancy'
      ],
      outcome: [
        '40% growth in followers across all social channels',
        '52% in high qualitative lead YoY',
        'Clear, consistent messaging across platforms',
        'Improved engagement and content coherence over time'
      ],
      benefits: [
        'A clear content direction instead of ad-hoc posting',
        'Consistent messaging over time instead of one-off activity',
        'Sustainable audience growth instead of short-term spikes'
      ]
    },
    {
      id: 3,
      title: 'Campaign Strategy & Deployment',
      shortDesc: '80% webinar attendance rate and 50% increase in high-quality leads through integrated campaigns.',
      image: 'https://images.pexels.com/photos/7013907/pexels-photo-7013907.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
      context: 'A thematic campaign was required to demonstrate specialist expertise and thought leadership, centred around a webinar and supporting whitepaper.',
      problem: [
        'Need to clearly demonstrate specialist capabilities',
        'Build thought leadership on a complex topic',
        'Generate high-quality leads rather than volume'
      ],
      role: 'Supported end-to-end campaign planning and execution in collaboration with external marketing agencies.',
      actions: [
        'Leading webinar setup to Zoom and leads delivery through Hubspot',
        'Coordinated content creation for thought leadership (webinar + whitepaper) with internal stakeholders',
        'Amplified campaign through social media, paid LinkedIn advertising, and email marketing',
        'Ensured messaging consistency across all touchpoints'
      ],
      outcome: [
        '80% webinar attendance rate from registrations',
        '50% increase in high-quality leads',
        '1 opportunity won directly from the campaign',
        'Strong positioning of capabilities expertise'
      ],
      benefits: [
        'Credible and honest blog pieces instead of promotional noise',
        'Campaigns built for lead quality instead of volume',
        'Clear campaign performance visibility instead of guesswork'
      ]
    },
    {
      id: 4,
      title: 'HubSpot CRM & Reporting Optimisation',
      shortDesc: 'Structured CRM and clear sales pipeline with improved reporting and cross-team alignment.',
      image: 'https://images.pexels.com/photos/39559/ipad-mockup-apple-business-39559.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
      context: 'The business was using HubSpot, but CRM and pipeline structure were inconsistent, limiting visibility into performance and impacting business development reporting.',
      problem: [
        'Disorganised CRM and unclear sales funnel stages',
        'Inaccurate or incomplete data',
        'Limited ability to report on pipeline health and marketing contribution'
      ],
      role: 'Primary owner of HubSpot Marketing Hub and CRM optimisation, working closely with sales and accounts teams.',
      actions: [
        'Defined and implemented clear sales funnel stages',
        'Optimised deal stages and lifecycle alignment',
        'Cleaned and structured CRM data (contacts, companies, deals)',
        'Worked cross-functionally to improve data accuracy and consistency',
        'Built and maintained pipeline and funnel performance reports'
      ],
      outcome: [
        'Clear, structured CRM and sales pipeline',
        'Improved accuracy of pipeline and conversion reporting',
        'Better visibility for leadership and business development teams',
        'Stronger alignment between marketing activity and sales outcomes'
      ],
      benefits: [
        'A reliable sales pipeline instead of fragmented CRM data',
        'Shared visibility across marketing and sales instead of misalignment',
        'Clear, usable reporting instead of unclear numbers'
      ]
    }
  ];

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
        'A suggested timeline for action'
      ]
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
        'A 3–6 month plan with content ideas and campaigns — only what matters'
      ]
    },
    {
      id: 3,
      title: 'One-off Project Support',
      shortDesc: 'Short-term, practical help to get your marketing projects moving.',
      image: 'https://images.pexels.com/photos/5257005/pexels-photo-5257005.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
      description: 'Stuck on a campaign, launch, or website update? I provide short-term, practical help to get projects moving.',
      benefits: [
        'Hands-on guidance for social media, website content, or campaigns',
        'Quick wins and clarity, without long-term commitments'
      ]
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
        'A system that saves time and reduces stress'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-cloud-dancer">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm z-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-gray-900">Veronica Mirzincu</h1>
          <nav className="flex gap-8">
            <a href="#home" className="text-gray-700 hover:text-gray-900 transition-colors font-medium">Home</a>
            <a href="#case-studies" className="text-gray-700 hover:text-gray-900 transition-colors font-medium">Case Studies</a>
            <a href="#services" className="text-gray-700 hover:text-gray-900 transition-colors font-medium">Services</a>
            <button onClick={() => navigate('/cv')} className="text-gray-700 hover:text-gray-900 transition-colors font-medium">CV</button>
            <a href="#contact" className="text-gray-700 hover:text-gray-900 transition-colors font-medium">Contact</a>
          </nav>
        </div>
      </header>

      {/* Home Section */}
      <section id="home" className="pt-32 pb-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-serif font-bold text-gray-900 mb-16 leading-tight">
            I am a marketing strategist that help small businesses turn overwhelming marketing activities into one clear, focused plan.
          </h2>
          
          <div className="mt-16 grid md:grid-cols-3 gap-8">
            {homeCards.map((card, index) => (
              <div key={index} className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                <div className="mb-4">
                  <img 
                    src={card.image} 
                    alt={`Illustration ${card.number}`}
                    className="w-24 h-24 mx-auto object-cover rounded-lg"
                  />
                </div>
                <div className="text-gray-600 font-bold text-lg mb-3">{card.number}</div>
                <p className="text-gray-700 leading-relaxed">
                  {card.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section id="case-studies" className="py-24 px-6 bg-cloud-dancer">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-4xl font-serif font-bold text-gray-900 mb-16 text-center">Case Studies</h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            {caseStudies.map((study) => (
              <div 
                key={study.id} 
                onClick={() => setSelectedCaseStudy(study)}
                className="bg-white rounded-lg overflow-hidden shadow-sm border border-gray-200 hover:shadow-lg transition-all cursor-pointer group"
              >
                <div className="h-48 overflow-hidden">
                  <img 
                    src={study.image} 
                    alt={study.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-serif font-bold text-gray-900 mb-3 group-hover:text-gray-700 transition-colors">
                    {study.title}
                  </h4>
                  <p className="text-gray-600 text-sm">{study.shortDesc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-4xl font-serif font-bold text-gray-900 mb-16 text-center">Services</h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service) => (
              <div 
                key={service.id}
                onClick={() => setSelectedService(service)}
                className="bg-white rounded-lg overflow-hidden shadow-sm border border-gray-200 hover:shadow-lg transition-all cursor-pointer group"
              >
                <div className="h-48 overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-serif font-bold text-gray-900 mb-3 group-hover:text-gray-700 transition-colors">
                    {service.title}
                  </h4>
                  <p className="text-gray-600 text-sm">{service.shortDesc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 bg-cloud-dancer">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-4xl font-serif font-bold text-gray-900 mb-8">Contact Me</h3>
          <p className="text-gray-700 text-lg mb-12 leading-relaxed">
            Curious whether we'd be a good fit? Let's start with a conversation.
          </p>
          
          <div className="bg-white p-12 rounded-lg shadow-sm border border-gray-200 inline-block">
            <Mail className="w-12 h-12 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-700 mb-4">Send me an email →</p>
            <a 
              href="mailto:veronica@example.com" 
              className="text-2xl font-semibold text-gray-900 hover:text-gray-700 transition-colors"
            >
              veronica@example.com
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-8 px-6 border-t border-gray-200">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-600">© 2026 Veronica Mirzincu. All rights reserved.</p>
        </div>
      </footer>

      {/* Case Study Modal */}
      <Modal
        isOpen={!!selectedCaseStudy}
        onClose={() => setSelectedCaseStudy(null)}
        title={selectedCaseStudy?.title || ''}
      >
        {selectedCaseStudy && (
          <div className="space-y-6">
            <div>
              <h5 className="font-semibold text-gray-900 mb-2">Context:</h5>
              <p className="text-gray-700 leading-relaxed">{selectedCaseStudy.context}</p>
            </div>
            
            <div>
              <h5 className="font-semibold text-gray-900 mb-2">Problem:</h5>
              <ul className="space-y-2">
                {selectedCaseStudy.problem.map((item, idx) => (
                  <li key={idx} className="text-gray-700 flex items-start">
                    <span className="text-gray-600 mr-2">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h5 className="font-semibold text-gray-900 mb-2">My role:</h5>
              <p className="text-gray-700 leading-relaxed mb-3">{selectedCaseStudy.role}</p>
              <ul className="space-y-2">
                {selectedCaseStudy.actions.map((action, idx) => (
                  <li key={idx} className="text-gray-700 flex items-start">
                    <span className="text-gray-600 mr-2">•</span>
                    <span>{action}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h5 className="font-semibold text-gray-900 mb-2">Outcome:</h5>
              <ul className="space-y-2">
                {selectedCaseStudy.outcome.map((item, idx) => (
                  <li key={idx} className="text-gray-700 flex items-start">
                    <span className="text-gray-600 mr-2">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="bg-cloud-dancer p-6 rounded-lg">
              <h5 className="font-semibold text-gray-900 mb-3">What's in for YOU?</h5>
              <ul className="space-y-2">
                {selectedCaseStudy.benefits.map((benefit, idx) => (
                  <li key={idx} className="text-gray-700 flex items-start">
                    <span className="text-gray-600 mr-2">•</span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </Modal>

      {/* Service Modal */}
      <Modal
        isOpen={!!selectedService}
        onClose={() => setSelectedService(null)}
        title={selectedService?.title || ''}
      >
        {selectedService && (
          <div className="space-y-6">
            <p className="text-gray-700 leading-relaxed text-lg">{selectedService.description}</p>
            
            <div className="bg-cloud-dancer p-6 rounded-lg">
              <p className="font-semibold text-gray-900 mb-3">You get:</p>
              <ul className="space-y-2">
                {selectedService.benefits.map((benefit, idx) => (
                  <li key={idx} className="text-gray-700 flex items-start">
                    <span className="text-gray-600 mr-2">•</span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default LandingPage;
