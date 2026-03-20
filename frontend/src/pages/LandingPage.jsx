import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Mail, Linkedin } from 'lucide-react';

const LandingPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your message! I will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const caseStudies = [
    {
      title: 'Brand strategy & messaging alignment',
      description: 'A defined brand strategy with clear positioning and consistent messaging across all channels.',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80'
    },
    {
      title: 'Content Strategy & Social Planning',
      description: '40% follower growth and 52% increase in high-quality leads YoY through structured content planning.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80'
    },
    {
      title: 'Campaign Strategy & Deployment',
      description: '80% webinar attendance rate and 50% increase in high-quality leads through integrated campaigns.',
      image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&q=80'
    },
    {
      title: 'HubSpot CRM & Reporting',
      description: 'Structured CRM and clear sales pipeline with improved reporting and cross-team alignment.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80'
    }
  ];

  const services = [
    {
      title: 'Marketing Clarity Session',
      description: 'Most small business owners feel stuck, overwhelmed, or unsure where to start with marketing. I help you make sense of what\'s working, what to stop, and what to focus on.',
      benefits: [
        'Clear priorities so your time and budget work harder',
        'Key insights and practical next steps',
        'A suggested timeline for action'
      ]
    },
    {
      title: 'Marketing Strategy & Planning',
      description: 'If you want to move from confusion to action, I create a simple marketing plan that tells you what to say, where to show up, and how to make it work.',
      benefits: [
        'Clear messaging your customers can understand',
        'Focus on the channels that will make the biggest impact',
        'A 3–6 month plan with content ideas and campaigns — only what matters'
      ]
    },
    {
      title: 'One-off Project Support',
      description: 'Stuck on a campaign, launch, or website update? I provide short-term, practical help to get projects moving.',
      benefits: [
        'Hands-on guidance for social media, website content, or campaigns',
        'Quick wins and clarity, without long-term commitments'
      ]
    },
    {
      title: 'CRM Setup & Management',
      description: 'If your leads and data feel messy, I help you set up or clean your CRM so it works for you, not the other way around.',
      benefits: [
        'Organised CRM and clear sales pipeline',
        'Simple reporting to track leads and results',
        'A system that saves time and reduces stress'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white z-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-black">Veronica Mirzincu</h1>
          <nav className="flex gap-8">
            <a href="#home" className="text-black hover:text-gray-600 transition-colors">Home</a>
            <a href="#portfolio" className="text-black hover:text-gray-600 transition-colors">Portfolio</a>
            <a href="#services" className="text-black hover:text-gray-600 transition-colors">Services</a>
            <a href="#contact" className="text-black hover:text-gray-600 transition-colors">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-5xl font-bold text-black mb-6 leading-tight">
                Marketing Strategy That Brings Clarity and Focus
              </h2>
              <p className="text-lg text-gray-700 mb-8">
                I am a marketing strategist that help small businesses turn overwhelming marketing activities into one clear, focused plan.
              </p>
              <Button 
                className="bg-black text-white hover:bg-gray-800 px-8 py-6 text-lg font-semibold"
                onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
              >
                BOOK A FREE CONSULT
              </Button>
            </div>
            <div className="flex justify-center">
              <div className="w-80 h-80 rounded-full overflow-hidden bg-gray-200">
                <img 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80" 
                  alt="Veronica Mirzincu"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <h3 className="text-4xl font-bold text-black mb-6">Hi, I'm Veronica!</h3>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                I am a marketing strategist that help small businesses turn overwhelming marketing activities into one clear, focused plan.
              </p>
              
              <h4 className="text-2xl font-semibold text-black mb-4">Core Services:</h4>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start">
                  <span className="mr-3 mt-1">•</span>
                  <span>Building a clear positioning and consistent messaging of your product or services.</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 mt-1">•</span>
                  <span>Developing a marketing strategy with a structured content plan.</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 mt-1">•</span>
                  <span>Producing simple marketing reporting that can be understood to show results.</span>
                </li>
              </ul>
            </div>
            <div className="flex justify-center items-center">
              <img 
                src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&q=80" 
                alt="Marketing workspace"
                className="rounded-lg shadow-lg w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial 1 */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <blockquote className="text-3xl font-bold text-black mb-4">
            "A clear, confident positioning instead of mixed messages. One consistent story across websites and channels instead of fragmentation."
          </blockquote>
          <p className="text-gray-600 font-medium">— Marketing Strategy Client</p>
        </div>
      </section>

      {/* Portfolio/Case Studies Section */}
      <section id="portfolio" className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {caseStudies.map((study, index) => (
              <div key={index} className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div className="h-48 bg-gray-200 overflow-hidden">
                  <img 
                    src={study.image} 
                    alt={study.title}
                    className="w-full h-full object-cover grayscale"
                  />
                </div>
                <div className="p-6">
                  <h4 className="text-lg font-bold text-black mb-3">{study.title}</h4>
                  <p className="text-sm text-gray-600">{study.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial 2 */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <blockquote className="text-3xl font-bold text-black mb-4">
            "A clear content direction instead of ad-hoc posting. Consistent messaging over time instead of one-off activity."
          </blockquote>
          <p className="text-gray-600 font-medium">— Content Strategy Client</p>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-4xl font-bold text-black mb-12 text-center">Services</h3>
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white p-8 rounded-lg shadow-sm">
                <h4 className="text-2xl font-bold text-black mb-4">{service.title}</h4>
                <p className="text-gray-700 mb-6">{service.description}</p>
                <div className="space-y-2">
                  <p className="font-semibold text-black">You get:</p>
                  <ul className="space-y-2 text-gray-700">
                    {service.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="mr-2">•</span>
                        <span>{benefit}</span>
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
      <section id="contact" className="py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <h3 className="text-4xl font-bold text-black mb-4 text-center">Let's Chat!</h3>
          <p className="text-center text-gray-700 mb-12">
            Curious whether we'd be a good fit? Let's start with a conversation. 
            I'd love to explore working together. Please share a high-level summary of the company and project you need help with below. I'll email you back within 24 hrs to schedule an obligation-free consult.
          </p>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-black mb-2">
                Name*
              </label>
              <Input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full border-gray-300"
                placeholder="Your Name"
              />
            </div>
            
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-black mb-2">
                Email*
              </label>
              <Input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full border-gray-300"
                placeholder="your.email@example.com"
              />
            </div>
            
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-black mb-2">
                Message*
              </label>
              <Textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="w-full border-gray-300"
                placeholder="Share your message here..."
              />
            </div>
            
            <Button 
              type="submit" 
              className="w-full bg-black text-white hover:bg-gray-800 py-6 text-lg font-semibold"
            >
              SEND MESSAGE
            </Button>
            
            <p className="text-sm text-gray-500 text-center">
              By submitting this form, I agree to the handling of my data as described in the privacy policy.
            </p>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-50 py-8 px-6 border-t border-gray-200">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-600 mb-4">© 2026 Veronica Mirzincu. All rights reserved.</p>
          <div className="flex justify-center gap-6">
            <a href="mailto:contact@veronicamirzincu.com" className="text-black hover:text-gray-600 transition-colors">
              <Mail size={24} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-black hover:text-gray-600 transition-colors">
              <Linkedin size={24} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
