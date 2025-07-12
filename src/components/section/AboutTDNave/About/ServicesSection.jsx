

'use client'
import { useState } from 'react'
import { FiCode, FiSmartphone, FiCheckCircle, FiCpu, FiDatabase, FiLayout, FiCloud, FiTrendingUp } from 'react-icons/fi'

const ServiceCard = ({ icon: Icon, title, description, isHovered, onHover }) => {
  return (
    <div 
      className={`p-5 sm:p-6 rounded-xl border transition-all duration-500 ${isHovered ? 'border-blue-500 bg-blue-600 text-white' : 'border-blue-200'}`}
      onMouseEnter={onHover}
      onMouseLeave={onHover}
    >
      <div className="flex items-center justify-center mb-3 sm:mb-4">
        <div className={`p-1.5 sm:p-2 rounded-full animate-[spin_8s_linear_infinite] ${isHovered ? 'animate-[spin_3s_linear_infinite]' : ''}`}>
          <Icon className={`w-7 h-7 sm:w-8 sm:h-8 ${isHovered ? 'text-white' : 'text-blue-600'}`} />
        </div>
      </div>
      <h3 className="text-lg sm:text-xl font-bold mb-2">{title}</h3>
      <p className={`mb-3 sm:mb-4 text-sm sm:text-base ${isHovered ? 'text-blue-100' : 'text-gray-600'}`}>{description}</p>
      <a href="#" className={`inline-flex items-center text-sm sm:text-base font-medium ${isHovered ? 'text-white' : 'text-blue-600'} transition-colors duration-300`}>
        Learn More
        <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 ml-1.5 sm:ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
        </svg>
      </a>
    </div>
  )
}

const ServicesSection = () => {
  const [hoveredCard, setHoveredCard] = useState(null)

  const services = [
    {
      icon: FiCode,
      title: "Web App Development",
      description: "User-friendly custom web applications"
    },
    {
      icon: FiSmartphone,
      title: "App Development",
      description: "iOS, Android and cross-platform solutions"
    },
    {
      icon: FiCheckCircle,
      title: "Quality Assurance",
      description: "Rigorous software testing services"
    },
    {
      icon: FiCpu,
      title: "AI Solutions",
      description: "Enhance business with AI"
    },
    {
      icon: FiDatabase,
      title: "Machine Learning",
      description: "Pattern analysis and automation"
    },
    {
      icon: FiLayout,
      title: "UI/UX Design",
      description: "Aesthetic and functional designs"
    },
    {
      icon: FiCloud,
      title: "Cloud & DevOps",
      description: "Modern cloud services"
    },
    {
      icon: FiTrendingUp,
      title: "Digital Marketing",
      description: "Traffic and conversion strategies"
    }
  ]

  return (
    <div className="py-6 sm:py-8 px-3 sm:px-6 bg-white">
      <div className="max-w-6xl sm:max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              icon={service.icon}
              title={service.title}
              description={service.description}
              isHovered={hoveredCard === index}
              onHover={() => setHoveredCard(hoveredCard === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default ServicesSection