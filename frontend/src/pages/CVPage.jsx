import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/button';

const CVPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-nordic-white/95 backdrop-blur-sm z-50 border-b border-nordic-grey">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <Button 
            onClick={() => navigate('/')}
            variant="ghost"
            className="flex items-center gap-2"
          >
            <ArrowLeft size={20} />
            Back to Portfolio
          </Button>
          <h1 className="text-xl font-bold text-nordic-dark">Curriculum Vitae</h1>
          <div className="w-32"></div>
        </div>
      </header>

      {/* CV Content */}
      <div className="pt-24 pb-16 px-6">
        <div className="max-w-4xl mx-auto bg-white">
          {/* Header Section */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-nordic-dark mb-2">VERONICA MIRZINCU</h1>
            <h2 className="text-xl text-gray-700 font-semibold mb-6">FREELANCE MARKETING STRATEGIST</h2>
            
            <div className="grid grid-cols-1 gap-2 text-sm text-gray-600">
              <div>+44 7462 878487</div>
              <div>veronicamirzincu@gmail.com</div>
              <div>www.linkedin.com/in/veronica-mirzincu</div>
              <div>Doncaster, UK</div>
            </div>
          </div>

          <hr className="border-gray-300 mb-8" />

          {/* Profile Section */}
          <section className="mb-8">
            <h3 className="text-xl font-bold text-nordic-dark mb-3 uppercase">Profile</h3>
            <p className="text-gray-700 leading-relaxed">
              Commercially driven Marketing Specialist with a Master's in International Marketing, combining creativity with strategic thinking to deliver marketing campaigns in fast-paced environments. Experienced in delivering measurable growth across brand, digital and lifecycle marketing, with a proven track record of scaling campaigns, driving leads and enhancing brand awareness. Confident working cross-functionally with sales, leadership and agency partners to align marketing strategy with business objectives.
            </p>
          </section>

          <hr className="border-gray-300 mb-8" />

          {/* Education Section */}
          <section className="mb-8">
            <h3 className="text-xl font-bold text-nordic-dark mb-4 uppercase">Education</h3>
            
            <div className="mb-4">
              <div className="flex justify-between items-start mb-1">
                <div>
                  <h4 className="font-semibold text-nordic-dark">MSc International Marketing</h4>
                  <p className="text-gray-700">Birkbeck University of London</p>
                </div>
                <span className="text-sm text-gray-600">2019 - 2021</span>
              </div>
              <p className="text-sm text-gray-600">Final grade: Merit (2:1)</p>
            </div>

            <div className="mb-4">
              <div className="flex justify-between items-start mb-1">
                <div>
                  <h4 className="font-semibold text-nordic-dark">BSc (Hons) International Economic Relations</h4>
                  <p className="text-gray-700">Academy of Economic Studies of Moldova, Republic of Moldova</p>
                </div>
                <span className="text-sm text-gray-600">2015 - 2018</span>
              </div>
              <p className="text-sm text-gray-600">Final grade: Distinction (1st)</p>
            </div>
          </section>

          <hr className="border-gray-300 mb-8" />

          {/* Skills Section */}
          <section className="mb-8">
            <h3 className="text-xl font-bold text-nordic-dark mb-3 uppercase">Skills</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• Content strategy & execution</li>
              <li>• Brand positioning & messaging</li>
              <li>• Digital advertising & organic social</li>
              <li>• Sales Management & CRM</li>
              <li>• Campaign analytics, reporting & optimisation</li>
            </ul>
          </section>

          <hr className="border-gray-300 mb-8" />

          {/* Languages Section */}
          <section className="mb-8">
            <h3 className="text-xl font-bold text-nordic-dark mb-3 uppercase">Languages</h3>
            <div className="grid grid-cols-2 gap-2 text-gray-700">
              <div>English - advanced</div>
              <div>Romanian - native</div>
              <div>Italian - intermediary</div>
              <div>Russian - intermediary</div>
              <div>German - beginner</div>
            </div>
          </section>

          <hr className="border-gray-300 mb-8" />

          {/* Work Experience Section */}
          <section className="mb-8">
            <h3 className="text-xl font-bold text-nordic-dark mb-4 uppercase">Work Experience</h3>

            {/* Job 1 */}
            <div className="mb-6">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="font-bold text-nordic-dark">Marketing and Business Development Coordinator</h4>
                  <p className="text-gray-700">Bioscript Group | London, UK | Remote</p>
                  <p className="text-sm text-gray-600 italic">Maternity leave: (Dec 2024 - Dec 2025)</p>
                </div>
                <span className="text-sm text-gray-600">2022 - 2025</span>
              </div>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>• Led inbound marketing campaigns in partnership with external agencies, driving a 52% year-on-year increase in qualified marketing leads.</li>
                <li>• Owned HubSpot for marketing and CRM, optimising campaigns and workflows to drive lead generation and streamline sales operations.</li>
                <li>• Developed and delivered a 12-month communication strategy, driving a 40% follower growth across all social channels.</li>
                <li>• Increased website traffic by 18% through SEO-led blog posts and thought leadership pieces.</li>
                <li>• Refined brand strategy by working closely with senior stakeholders to strengthen messaging and positioning.</li>
                <li>• Coordinated the website UX refresh, improving customer experience and reinforcing brand positioning and messaging.</li>
                <li>• Produced monthly new business and pipeline reports, delivering actionable insights to the Senior Leadership Team.</li>
                <li>• Managed the marketing budget, monitoring spend and performance to ensure alignment with expected ROI.</li>
                <li>• Centralised sales and marketing resources, significantly improving cross-team efficiency and reducing manual processes.</li>
                <li>• Collaborated with external agencies and internal stakeholders to ensure marketing activity supported wider commercial objectives.</li>
              </ul>
            </div>

            {/* Job 2 */}
            <div className="mb-6">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="font-bold text-nordic-dark">Customer Success Specialist</h4>
                  <p className="text-gray-700">SALIENT BIOSCIENCE | London, UK</p>
                </div>
                <span className="text-sm text-gray-600">2021 - 2022</span>
              </div>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>• Improved client retention by coordinating cross-department efforts to resolve issues and deliver a seamless user experience.</li>
                <li>• Led client onboarding, using HubSpot to ensure smooth and efficient integration.</li>
                <li>• Provided daily support to start-up founders, delivering administrative and analytical insights to support sales and business decisions.</li>
              </ul>
            </div>

            {/* Job 3 */}
            <div className="mb-6">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="font-bold text-nordic-dark">Executive Receptionist</h4>
                  <p className="text-gray-700">J.P. MORGAN | London, UK</p>
                </div>
                <span className="text-sm text-gray-600">2019 - 2020</span>
              </div>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>• Applied strong digital and reporting skills (incl. Word, Excel, PowerPoint, Google Workspace) to support operational and event projects.</li>
                <li>• Coordinated internal meetings and events, supporting senior management while managing multiple priorities effectively.</li>
              </ul>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default CVPage;
