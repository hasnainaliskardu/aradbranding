import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { MILESTONES } from '../constants';

const TimelineIcon = () => (
    <div className="absolute w-6 h-6 bg-gold rounded-full -left-3 border-4 border-white dark:border-dark-bg"></div>
);

const AboutPage = () => {
  useScrollAnimation();

  return (
    <div className="pt-16">
      {/* Page Header */}
      <section className="py-20 bg-royal-blue text-white text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-extrabold">About Arad Branding</h1>
          <p className="mt-4 text-lg max-w-3xl mx-auto">Forging strong trade links between Iran 🇮🇷 and Pakistan 🇵🇰 with integrity and excellence.</p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-light-bg dark:bg-dark-bg">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2 scroll-animation">
              <img src="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="Arad Branding Operations" className="rounded-lg shadow-xl" />
            </div>
            <div className="lg:w-1/2 scroll-animation" style={{transitionDelay: '100ms'}}>
              <h2 className="text-3xl md:text-4xl font-bold text-royal-blue dark:text-white">Our Story</h2>
              <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
                Founded with the vision of becoming a pivotal trade facilitator between Iran and Pakistan, Arad Branding has grown into a symbol of trust and professionalism. Our journey began with a focus on construction materials, and through dedication and strategic expansion, we have diversified our portfolio to include industrial goods, food products, and household items.
              </p>
              <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
                Our deep understanding of both markets, combined with a robust logistics network, allows us to provide seamless and efficient trading solutions for our international clients.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Profile */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-royal-blue dark:text-white scroll-animation">Meet Our Leader</h2>
          </div>
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto scroll-animation">
            <img src="https://images.pexels.com/photos/819530/pexels-photo-819530.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="Ziya, Founder & CEO" className="w-48 h-48 rounded-full object-cover border-4 border-gold shadow-lg" />
            <h3 className="mt-6 text-3xl font-bold text-royal-blue dark:text-white">Ziya</h3>
            <p className="text-gold text-lg font-semibold">Founder & CEO</p>
            <p className="mt-4 text-gray-600 dark:text-gray-400">
              Ziya is the visionary force behind Arad Branding. With over a decade of experience in international trade and a passion for fostering cross-border relationships, he leads the company with a commitment to excellence, integrity, and client satisfaction. His strategic direction has been instrumental in navigating the complexities of the import-export landscape and establishing Arad Branding as a respected name in the industry.
            </p>
          </div>
        </div>
      </section>

      {/* Milestones Timeline */}
      <section className="py-20 bg-light-bg dark:bg-dark-bg">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-royal-blue dark:text-white scroll-animation">Our Journey & Milestones</h2>
          </div>
          <div className="relative max-w-2xl mx-auto">
            <div className="absolute left-3 top-0 h-full w-1 bg-gold"></div>
            {MILESTONES.map((milestone, index) => (
              <div key={index} className="mb-8 pl-12 relative scroll-animation">
                <TimelineIcon />
                <p className="text-sm font-semibold text-gold">{milestone.year}</p>
                <p className="mt-1 text-gray-700 dark:text-gray-300">{milestone.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;