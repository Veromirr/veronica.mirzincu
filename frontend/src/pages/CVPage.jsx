import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/button';

const CVPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-nordic-light">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-nordic-white/95 backdrop-blur-sm z-50 border-b border-nordic-grey">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <Button 
            onClick={() => navigate('/')}
            variant="ghost"
            className="flex items-center gap-2 text-nordic-dark hover:text-nordic-sage"
          >
            <ArrowLeft size={20} />
            Back to Portfolio
          </Button>
          <h1 className="text-xl font-bold text-nordic-dark">Resume</h1>
          <div className="w-32"></div>
        </div>
      </header>

      {/* CV Content */}
      <div className="pt-24 pb-16 px-6">
        <div className="max-w-5xl mx-auto">
          {/* Header Section */}
          <div className="bg-nordic-white p-12 rounded-lg shadow-sm border border-nordic-grey mb-8">
            <h1 className="text-5xl font-serif font-bold text-nordic-dark mb-3">Veronica Mirzincu</h1>
            <h2 className="text-2xl text-nordic-sage font-semibold mb-6">Freelance Marketing Strategist</h2>
            
            {/* Contact in Single Row */}
            <div className="flex flex-wrap gap-6 text-sm text-gray-600">
              <span>+44 7462 878487</span>
              <span>•</span>
              <span>veronicamirzincu@gmail.com</span>
              <span>•</span>
              <span>www.linkedin.com/in/veronica-mirzincu</span>
              <span>•</span>
              <span>Doncaster, UK</span>
            </div>
          </div>

          {/* Profile Section */}
          <section className="bg-nordic-white p-8 rounded-lg shadow-sm border border-nordic-grey mb-8">
            <h3 className="text-2xl font-serif font-bold text-nordic-dark mb-4 pb-3 border-b-2 border-nordic-sage">Profile</h3>
            <p className="text-gray-700 leading-relaxed text-lg">
              Commercially driven Marketing Specialist with a Master's in International Marketing, combining creativity with strategic thinking to deliver marketing campaigns in fast-paced environments. Experienced in delivering measurable growth across brand, digital and lifecycle marketing, with a proven track record of scaling campaigns, driving leads and enhancing brand awareness. Confident working cross-functionally with sales, leadership and agency partners to align marketing strategy with business objectives.
            </p>
          </section>

          {/* Work Experience Section */}
          <section className="bg-nordic-white p-8 rounded-lg shadow-sm border border-nordic-grey mb-8">
            <h3 className="text-2xl font-serif font-bold text-nordic-dark mb-6 pb-3 border-b-2 border-nordic-sage">Work Experience</h3>

            {/* Job 1 */}
            <div className="mb-8 pb-8 border-b border-nordic-grey last:border-0">
              <div className="flex justify-between items-start mb-3">
                <div className="flex-1">
                  <h4 className="text-xl font-bold text-nordic-dark mb-1">Marketing and Business Development Coordinator</h4>
                  <p className="text-gray-700 font-medium">Bioscript Group | London, UK | Remote</p>
                  <p className="text-sm text-nordic-sage italic mt-1">Maternity leave: (Dec 2024 - Dec 2025)</p>
                </div>
                <span className="text-sm font-semibold text-nordic-sage ml-4">2022 - 2025</span>
              </div>
              <ul className="space-y-3 mt-4">
                <li className="text-gray-700 flex items-start leading-relaxed">
                  <span className="text-nordic-sage mr-3 mt-1">•</span>
                  <span>Led inbound marketing campaigns in partnership with external agencies, driving a 52% year-on-year increase in qualified marketing leads.</span>
                </li>
                <li className="text-gray-700 flex items-start leading-relaxed">
                  <span className="text-nordic-sage mr-3 mt-1">•</span>
                  <span>Owned HubSpot for marketing and CRM, optimising campaigns and workflows to drive lead generation and streamline sales operations.</span>
                </li>
                <li className="text-gray-700 flex items-start leading-relaxed">
                  <span className="text-nordic-sage mr-3 mt-1">•</span>
                  <span>Developed and delivered a 12-month communication strategy, driving a 40% follower growth across all social channels.</span>
                </li>
                <li className="text-gray-700 flex items-start leading-relaxed">
                  <span className="text-nordic-sage mr-3 mt-1">•</span>
                  <span>Increased website traffic by 18% through SEO-led blog posts and thought leadership pieces.</span>
                </li>
                <li className="text-gray-700 flex items-start leading-relaxed">
                  <span className="text-nordic-sage mr-3 mt-1">•</span>
                  <span>Refined brand strategy by working closely with senior stakeholders to strengthen messaging and positioning.</span>
                </li>
                <li className="text-gray-700 flex items-start leading-relaxed">
                  <span className="text-nordic-sage mr-3 mt-1">•</span>
                  <span>Coordinated the website UX refresh, improving customer experience and reinforcing brand positioning and messaging.</span>
                </li>
                <li className="text-gray-700 flex items-start leading-relaxed">
                  <span className="text-nordic-sage mr-3 mt-1">•</span>
                  <span>Produced monthly new business and pipeline reports, delivering actionable insights to the Senior Leadership Team.</span>
                </li>
                <li className="text-gray-700 flex items-start leading-relaxed">
                  <span className="text-nordic-sage mr-3 mt-1">•</span>
                  <span>Managed the marketing budget, monitoring spend and performance to ensure alignment with expected ROI.</span>
                </li>
                <li className="text-gray-700 flex items-start leading-relaxed">
                  <span className="text-nordic-sage mr-3 mt-1">•</span>
                  <span>Centralised sales and marketing resources, significantly improving cross-team efficiency and reducing manual processes.</span>
                </li>
                <li className="text-gray-700 flex items-start leading-relaxed">
                  <span className="text-nordic-sage mr-3 mt-1">•</span>
                  <span>Collaborated with external agencies and internal stakeholders to ensure marketing activity supported wider commercial objectives.</span>
                </li>
              </ul>
            </div>

            {/* Job 2 */}
            <div className="mb-8 pb-8 border-b border-nordic-grey last:border-0">
              <div className="flex justify-between items-start mb-3">
                <div className="flex-1">
                  <h4 className="text-xl font-bold text-nordic-dark mb-1">Customer Success Specialist</h4>
                  <p className="text-gray-700 font-medium">SALIENT BIOSCIENCE | London, UK</p>
                </div>
                <span className="text-sm font-semibold text-nordic-sage ml-4">2021 - 2022</span>
              </div>
              <ul className="space-y-3 mt-4">
                <li className="text-gray-700 flex items-start leading-relaxed">
                  <span className="text-nordic-sage mr-3 mt-1">•</span>
                  <span>Improved client retention by coordinating cross-department efforts to resolve issues and deliver a seamless user experience.</span>
                </li>
                <li className="text-gray-700 flex items-start leading-relaxed">
                  <span className="text-nordic-sage mr-3 mt-1">•</span>
                  <span>Led client onboarding, using HubSpot to ensure smooth and efficient integration.</span>
                </li>
                <li className="text-gray-700 flex items-start leading-relaxed">
                  <span className="text-nordic-sage mr-3 mt-1">•</span>
                  <span>Provided daily support to start-up founders, delivering administrative and analytical insights to support sales and business decisions.</span>
                </li>
              </ul>
            </div>

            {/* Job 3 */}
            <div>
              <div className="flex justify-between items-start mb-3">
                <div className="flex-1">
                  <h4 className="text-xl font-bold text-nordic-dark mb-1">Executive Receptionist</h4>
                  <p className="text-gray-700 font-medium">J.P. MORGAN | London, UK</p>
                </div>
                <span className="text-sm font-semibold text-nordic-sage ml-4">2019 - 2020</span>
              </div>
              <ul className="space-y-3 mt-4">
                <li className="text-gray-700 flex items-start leading-relaxed">
                  <span className="text-nordic-sage mr-3 mt-1">•</span>
                  <span>Applied strong digital and reporting skills (incl. Word, Excel, PowerPoint, Google Workspace) to support operational and event projects.</span>
                </li>
                <li className="text-gray-700 flex items-start leading-relaxed">
                  <span className="text-nordic-sage mr-3 mt-1">•</span>
                  <span>Coordinated internal meetings and events, supporting senior management while managing multiple priorities effectively.</span>
                </li>
              </ul>
            </div>
          </section>

          {/* Education Section */}
          <section className="bg-nordic-white p-8 rounded-lg shadow-sm border border-nordic-grey mb-8">
            <h3 className="text-2xl font-serif font-bold text-nordic-dark mb-6 pb-3 border-b-2 border-nordic-sage">Education</h3>
            
            <div className="mb-6 pb-6 border-b border-nordic-grey last:border-0">
              <div className="flex justify-between items-start mb-2">
                <div className="flex-1">
                  <h4 className="text-lg font-bold text-nordic-dark">MSc International Marketing</h4>
                  <p className="text-gray-700">Birkbeck University of London</p>
                  <p className="text-sm text-nordic-sage font-medium mt-1">Final grade: Merit (2:1)</p>
                </div>
                <span className="text-sm font-semibold text-nordic-sage ml-4">2019 - 2021</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-start mb-2">
                <div className="flex-1">
                  <h4 className="text-lg font-bold text-nordic-dark">BSc (Hons) International Economic Relations</h4>
                  <p className="text-gray-700">Academy of Economic Studies of Moldova, Republic of Moldova</p>
                  <p className="text-sm text-nordic-sage font-medium mt-1">Final grade: Distinction (1st)</p>
                </div>
                <span className="text-sm font-semibold text-nordic-sage ml-4">2015 - 2018</span>
              </div>
            </div>
          </section>

          {/* Skills & Languages Section - Side by Side */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Skills Section */}
            <section className="bg-nordic-white p-8 rounded-lg shadow-sm border border-nordic-grey">
              <h3 className="text-2xl font-serif font-bold text-nordic-dark mb-6 pb-3 border-b-2 border-nordic-sage">Skills</h3>
              <ul className="space-y-3">
                <li className="text-gray-700 flex items-start leading-relaxed">
                  <span className="text-nordic-sage mr-3 mt-1">•</span>
                  <span>Content strategy & execution</span>
                </li>
                <li className="text-gray-700 flex items-start leading-relaxed">
                  <span className="text-nordic-sage mr-3 mt-1">•</span>
                  <span>Brand positioning & messaging</span>
                </li>
                <li className="text-gray-700 flex items-start leading-relaxed">
                  <span className="text-nordic-sage mr-3 mt-1">•</span>
                  <span>Digital advertising & organic social</span>
                </li>
                <li className="text-gray-700 flex items-start leading-relaxed">
                  <span className="text-nordic-sage mr-3 mt-1">•</span>
                  <span>Sales Management & CRM</span>
                </li>
                <li className="text-gray-700 flex items-start leading-relaxed">
                  <span className="text-nordic-sage mr-3 mt-1">•</span>
                  <span>Campaign analytics, reporting & optimisation</span>
                </li>
              </ul>
            </section>

            {/* Languages Section */}
            <section className="bg-nordic-white p-8 rounded-lg shadow-sm border border-nordic-grey">
              <h3 className="text-2xl font-serif font-bold text-nordic-dark mb-6 pb-3 border-b-2 border-nordic-sage">Languages</h3>
              <ul className="space-y-3">
                <li className="text-gray-700 flex items-start leading-relaxed">
                  <span className="text-nordic-sage mr-3 mt-1">•</span>
                  <span>English - advanced</span>
                </li>
                <li className="text-gray-700 flex items-start leading-relaxed">
                  <span className="text-nordic-sage mr-3 mt-1">•</span>
                  <span>Romanian - native</span>
                </li>
                <li className="text-gray-700 flex items-start leading-relaxed">
                  <span className="text-nordic-sage mr-3 mt-1">•</span>
                  <span>Italian - intermediary</span>
                </li>
                <li className="text-gray-700 flex items-start leading-relaxed">
                  <span className="text-nordic-sage mr-3 mt-1">•</span>
                  <span>Russian - intermediary</span>
                </li>
                <li className="text-gray-700 flex items-start leading-relaxed">
                  <span className="text-nordic-sage mr-3 mt-1">•</span>
                  <span>German - beginner</span>
                </li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CVPage;
