import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Mail, Phone, Linkedin, MapPin } from 'lucide-react';
import { Button } from '../components/ui/button';

const CVPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm z-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <Button 
            onClick={() => navigate('/')}
            variant="ghost"
            className="flex items-center gap-2"
          >
            <ArrowLeft size={20} />
            Back to Portfolio
          </Button>
          <h1 className="text-xl font-bold text-quiet-charcoal">Curriculum Vitae</h1>
          <div className="w-32"></div>
        </div>
      </header>

      {/* CV Content */}
      <div className="pt-24 pb-16 px-6">
        <div className="max-w-4xl mx-auto bg-white">
          {/* Header Section */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-quiet-charcoal mb-2">VERONICA MIRZINCU</h1>
            <h2 className="text-xl text-gray-700 font-semibold mb-6">FREELANCE MARKETING STRATEGIST</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Phone size={16} />
                <span>+44 7123 456789</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={16} />
                <span>veronica.mirzincu@email.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Linkedin size={16} />
                <span>linkedin.com/in/veronicamirzincu</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={16} />
                <span>London, United Kingdom</span>
              </div>
            </div>
          </div>

          <hr className="border-gray-300 mb-8" />

          {/* Profile Section */}
          <section className="mb-8">
            <h3 className="text-xl font-bold text-quiet-charcoal mb-3 uppercase">Profile</h3>
            <p className="text-gray-700 leading-relaxed">
              A marketing strategist with a strong commercial drive and a track record of delivering measurable growth 
              through data-informed strategies and targeted campaigns. Experienced in coordinating cross-functional teams, 
              managing CRM systems, and translating business goals into actionable marketing plans. Skilled in brand positioning, 
              content strategy, digital advertising, and performance reporting. Seeking opportunities to support ambitious 
              businesses in achieving sustainable, results-driven marketing success.
            </p>
          </section>

          <hr className="border-gray-300 mb-8" />

          {/* Education Section */}
          <section className="mb-8">
            <h3 className="text-xl font-bold text-quiet-charcoal mb-4 uppercase">Education</h3>
            
            <div className="mb-4">
              <div className="flex justify-between items-start mb-1">
                <h4 className="font-semibold text-quiet-charcoal">MSc Strategic Marketing</h4>
                <span className="text-sm text-gray-600">2020 - 2021</span>
              </div>
              <p className="text-gray-700">Imperial College Business School, London</p>
              <p className="text-sm text-gray-600">Final grade: Distinction (1st)</p>
            </div>

            <div className="mb-4">
              <div className="flex justify-between items-start mb-1">
                <h4 className="font-semibold text-quiet-charcoal">BSc Business Management</h4>
                <span className="text-sm text-gray-600">2017 - 2020</span>
              </div>
              <p className="text-gray-700">King's College London</p>
              <p className="text-sm text-gray-600">Final grade: Merit (2:1)</p>
            </div>
          </section>

          <hr className="border-gray-300 mb-8" />

          {/* Skills Section */}
          <section className="mb-8">
            <h3 className="text-xl font-bold text-quiet-charcoal mb-3 uppercase">Skills</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <ul className="space-y-2 text-gray-700">
                <li>• Content Strategy & Planning</li>
                <li>• Brand Positioning & Messaging</li>
                <li>• Digital Advertising (LinkedIn, Google)</li>
                <li>• Campaign Management</li>
              </ul>
              <ul className="space-y-2 text-gray-700">
                <li>• CRM & Marketing Automation (HubSpot)</li>
                <li>• Performance Analytics & Reporting</li>
                <li>• Stakeholder Management</li>
                <li>• Budget Planning & ROI Analysis</li>
              </ul>
            </div>
          </section>

          <hr className="border-gray-300 mb-8" />

          {/* Languages Section */}
          <section className="mb-8">
            <h3 className="text-xl font-bold text-quiet-charcoal mb-3 uppercase">Languages</h3>
            <div className="grid grid-cols-2 gap-3 text-gray-700">
              <div>
                <span className="font-semibold">English:</span> Native/Fluent
              </div>
              <div>
                <span className="font-semibold">Romanian:</span> Native
              </div>
              <div>
                <span className="font-semibold">French:</span> Intermediate
              </div>
              <div>
                <span className="font-semibold">Spanish:</span> Basic
              </div>
            </div>
          </section>

          <hr className="border-gray-300 mb-8" />

          {/* Work Experience Section */}
          <section className="mb-8">
            <h3 className="text-xl font-bold text-quiet-charcoal mb-4 uppercase">Work Experience</h3>

            {/* Job 1 */}
            <div className="mb-6">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="font-bold text-quiet-charcoal">Marketing and Business Development Coordinator</h4>
                  <p className="text-gray-700">BIOSCRIPT GROUP | London, UK</p>
                </div>
                <span className="text-sm text-gray-600">Jan 2022 - Present</span>
              </div>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>• Coordinated brand refresh and website redesign, working with brand strategists, content writers, and web developers to create a clear, consistent brand identity aligned with target audiences</li>
                <li>• Developed and implemented 12-month content and social media strategy, resulting in 40% follower growth and 52% year-on-year increase in high-quality leads</li>
                <li>• Managed end-to-end campaign planning and execution for webinars, whitepapers, and thought leadership initiatives, achieving 80% attendance rate and 50% increase in qualified leads</li>
                <li>• Optimised HubSpot CRM and marketing hub, improving data accuracy, pipeline reporting, and cross-team visibility for sales and business development</li>
                <li>• Coordinated digital advertising campaigns across LinkedIn and Google, managing budgets and tracking ROI to ensure cost-effective lead generation</li>
                <li>• Built and maintained marketing performance dashboards to track KPIs and inform strategic decision-making</li>
              </ul>
            </div>

            {/* Job 2 */}
            <div className="mb-6">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="font-bold text-quiet-charcoal">Customer Success Specialist</h4>
                  <p className="text-gray-700">SALIENT BIOSCIENCE | Remote</p>
                </div>
                <span className="text-sm text-gray-600">Jun 2021 - Dec 2021</span>
              </div>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>• Managed client onboarding and account management for a SaaS platform, ensuring high retention and satisfaction rates</li>
                <li>• Collaborated with product and marketing teams to develop customer-facing content and product messaging</li>
                <li>• Tracked customer engagement metrics and identified opportunities for upselling and renewals</li>
              </ul>
            </div>

            {/* Job 3 */}
            <div className="mb-6">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="font-bold text-quiet-charcoal">Executive Receptionist</h4>
                  <p className="text-gray-700">J.P. MORGAN | London, UK</p>
                </div>
                <span className="text-sm text-gray-600">Jul 2019 - Aug 2020</span>
              </div>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>• Provided high-level administrative support to senior executives in a fast-paced corporate environment</li>
                <li>• Coordinated complex schedules, meetings, and communications for C-suite stakeholders</li>
                <li>• Managed confidential information with professionalism and discretion</li>
              </ul>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default CVPage;
