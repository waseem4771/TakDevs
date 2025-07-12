



"use client"
import React from 'react';
import ServiceCard from './ServiceCard';
import CTASection from './CTASection';

// Simple icon components (you can replace these with react-icons or any other icon library)
const MonitorIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
    <line x1="8" y1="21" x2="16" y2="21"/>
    <line x1="12" y1="17" x2="12" y2="21"/>
  </svg>
);

const SmartphoneIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/>
    <line x1="12" y1="18" x2="12.01" y2="18"/>
  </svg>
);

const ShieldIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  </svg>
);

const BrainIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M12 2a3 3 0 0 0-3 3c0 1.5 1.1 2.7 2.5 2.9L9 12l2.5 4.1c-1.4.2-2.5 1.4-2.5 2.9a3 3 0 0 0 6 0c0-1.5-1.1-2.7-2.5-2.9L15 12l-2.5-4.1c1.4-.2 2.5-1.4 2.5-2.9a3 3 0 0 0-3-3z"/>
  </svg>
);

const CpuIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <rect x="4" y="4" width="16" height="16" rx="2" ry="2"/>
    <rect x="9" y="9" width="6" height="6"/>
    <line x1="9" y1="1" x2="9" y2="4"/>
    <line x1="15" y1="1" x2="15" y2="4"/>
    <line x1="9" y1="20" x2="9" y2="23"/>
    <line x1="15" y1="20" x2="15" y2="23"/>
    <line x1="20" y1="9" x2="23" y2="9"/>
    <line x1="20" y1="14" x2="23" y2="14"/>
    <line x1="1" y1="9" x2="4" y2="9"/>
    <line x1="1" y1="14" x2="4" y2="14"/>
  </svg>
);

const PaletteIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="13.5" cy="6.5" r=".5"/>
    <circle cx="17.5" cy="10.5" r=".5"/>
    <circle cx="8.5" cy="7.5" r=".5"/>
    <circle cx="6.5" cy="12.5" r=".5"/>
    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>
  </svg>
);

const CloudIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>
  </svg>
);

const TrendingUpIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
    <polyline points="17 6 23 6 23 12"/>
  </svg>
);

const Solutions= () => {
  const services = [
    {
      icon: MonitorIcon,
      title: "Web App Development",
      description: "We specialize in creating user-friendly custom web applications tailored to your business needs. From e-commerce platforms to SaaS solutions, we build web apps that engage users and drive conversions."
    },
    {
      icon: SmartphoneIcon,
      title: "Mobile App Development", 
      description: "From iOS to Android and cross-platform development, our team excels in creating user-friendly, high-performance apps. We transform your ideas into intuitive, high-performance mobile experiences."
    },
    {
      icon: ShieldIcon,
      title: "Quality Assurance",
      description: "Our QA experts rigorously test your software to identify and fix any issues before deployment. We focus on functionality, security and performance, ensuring a seamless user experience."
    },
    {
      icon: BrainIcon,
      title: "Artificial Intelligence",
      description: "Utilize the potential of AI to enhance your business processes. From chat-bots to predictive analytics, we create intelligent systems that optimize efficiency and drive innovation."
    },
    {
      icon: CpuIcon,
      title: "Machine Learning",
      description: "Our ML solutions analyze patterns, predict outcomes and automate complex tasks. Whether it's recommendation engines or fraud detection, we use ML algorithms to transform data into actionable insights."
    },
    {
      icon: PaletteIcon,
      title: "UI/UX Design",
      description: "Our designers blend aesthetics with functionality to create visually appealing and intuitive interfaces. From wireframes to pixel-perfect designs, we prioritize customer satisfaction and user experience."
    }
  ];

  const bottomRowServices = [
    {
      icon: CloudIcon,
      title: "Cloud & DevOps",
      description: "Embrace the future with our cloud services, DevOps and machine learning solutions. We help you navigate the complexities of digital transformation to make sure that your business stays ahead of the curve."
    },
    {
      icon: TrendingUpIcon,
      title: "Digital Marketing",
      description: "Our digital marketing strategies drive traffic, increase conversions, and elevate your brand. From SEO to social media campaigns, we help you reach your target audience effectively."
    }
  ];

  return (
    <div className="min-h-screen relative overflow-hidden" style={{
      backgroundImage: 'linear-gradient(rgba(59, 130, 246, 0.1), rgba(147, 51, 234, 0.1)), url("https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundAttachment: 'fixed'
    }}>
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/80 via-indigo-50/80 to-purple-100/80"></div>
      
      {/* Animated background decorative dots */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-10 w-2 h-2 bg-blue-300/40 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
        <div className="absolute top-20 left-20 w-1 h-1 bg-purple-300/40 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
        <div className="absolute top-32 left-16 w-1.5 h-1.5 bg-indigo-300/40 rounded-full animate-bounce" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-40 left-32 w-1 h-1 bg-blue-400/40 rounded-full animate-pulse" style={{ animationDelay: '1.5s' }}></div>
        <div className="absolute top-16 right-20 w-1.5 h-1.5 bg-purple-400/40 rounded-full animate-bounce" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-28 right-32 w-1 h-1 bg-indigo-300/40 rounded-full animate-pulse" style={{ animationDelay: '0.3s' }}></div>
        <div className="absolute top-44 right-16 w-2 h-2 bg-blue-300/40 rounded-full animate-bounce" style={{ animationDelay: '0.8s' }}></div>
        <div className="absolute top-60 left-24 w-1 h-1 bg-purple-300/40 rounded-full animate-pulse" style={{ animationDelay: '1.2s' }}></div>
        <div className="absolute top-72 left-40 w-1.5 h-1.5 bg-indigo-400/40 rounded-full animate-bounce" style={{ animationDelay: '1.8s' }}></div>
        <div className="absolute top-80 right-28 w-1 h-1 bg-blue-400/40 rounded-full animate-pulse" style={{ animationDelay: '0.7s' }}></div>
        <div className="absolute top-96 right-12 w-2 h-2 bg-purple-400/40 rounded-full animate-bounce" style={{ animationDelay: '1.3s' }}></div>
        <div className="absolute bottom-32 left-12 w-1.5 h-1.5 bg-indigo-300/40 rounded-full animate-pulse" style={{ animationDelay: '1.7s' }}></div>
        <div className="absolute bottom-40 left-28 w-1 h-1 bg-blue-300/40 rounded-full animate-bounce" style={{ animationDelay: '0.9s' }}></div>
        <div className="absolute bottom-48 right-20 w-1 h-1 bg-purple-300/40 rounded-full animate-pulse" style={{ animationDelay: '1.4s' }}></div>
        <div className="absolute bottom-24 right-36 w-2 h-2 bg-indigo-400/40 rounded-full animate-bounce" style={{ animationDelay: '1.9s' }}></div>
        
        {/* Additional scattered animated dots */}
        <div className="absolute top-24 left-1/2 w-1 h-1 bg-blue-400/30 rounded-full animate-pulse" style={{ animationDelay: '0.6s' }}></div>
        <div className="absolute top-52 left-1/3 w-1.5 h-1.5 bg-purple-400/30 rounded-full animate-bounce" style={{ animationDelay: '1.1s' }}></div>
        <div className="absolute top-64 right-1/3 w-1 h-1 bg-indigo-400/30 rounded-full animate-pulse" style={{ animationDelay: '1.6s' }}></div>
        <div className="absolute bottom-60 left-1/4 w-2 h-2 bg-blue-300/30 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
        <div className="absolute bottom-72 right-1/4 w-1.5 h-1.5 bg-purple-300/30 rounded-full animate-pulse" style={{ animationDelay: '2.1s' }}></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8 md:py-12">
        {/* Header Section */}
        <div className="mb-12 md:mb-16 animate-fade-in">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6 md:mb-8">
            <button className="text-blue-600 hover:text-blue-700 font-medium text-sm transition-all duration-200 hover:scale-105 order-2 sm:order-1">
              Learn more
            </button>
            <span className="bg-white/80 backdrop-blur-sm px-3 md:px-4 py-2 rounded-full text-xs md:text-sm font-medium text-gray-700 border border-white/30 animate-pulse order-1 sm:order-2">
              WHAT WE DO
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 leading-tight animate-slide-up">
            Solutions at <span className="text-gray-800">TAK Devs</span>
          </h1>
        </div>

        {/* First 6 Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-8 md:mb-12">
          {services.map((service, index) => (
            <div key={index} className="animate-fade-in group" style={{ animationDelay: `${index * 0.1}s` }}>
              <ServiceCard
                icon={service.icon}
                title={service.title}
                description={service.description}
              />
            </div>
          ))}
        </div>

        {/* Bottom Row: Cloud & DevOps, Digital Marketing, and CTA Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          {bottomRowServices.map((service, index) => (
            <div key={index} className="animate-fade-in group" style={{ animationDelay: `${0.6 + index * 0.1}s` }}>
              <ServiceCard
                icon={service.icon}
                title={service.title}
                description={service.description}
              />
            </div>
          ))}
          <div className="animate-fade-in" style={{ animationDelay: '0.8s' }}>
            <CTASection />
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }

        .animate-slide-up {
          animation: slide-up 0.8s ease-out forwards;
        }

        .group:hover .w-6,
        .group:hover .w-8 {
          animation: bounce 1s infinite;
        }
      `}</style>
    </div>
  );
};

export default Solutions;