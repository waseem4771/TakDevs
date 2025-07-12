// 'use client';
// import { useRef, useState } from 'react';
// import ServicesCard from './ServicesCard';

// const ServicesCarousel = () => {
//   const services = [
//     {
//       title: "Software/Product Development",
//       description: "Our team specializes in delivering scalable, high-performance software solutions tailored to your business needs.",
//       checked: false
//     },
//     {
//       title: "UX/UI Design",
//       description: "Your digital product needs to stand out. Our designers craft visually stunning and user-friendly interfaces that drive engagement.",
//       checked: true
//     },
//     {
//       title: "Quality Assurance",
//       description: "We are committed to delivering exceptional software solutions. Each project is assigned a dedicated QA specialist.",
//       checked: false
//     },
//     {
//       title: "Cloud Solutions",
//       description: "Modern cloud infrastructure designed for scalability, security, and performance to support your growing business.",
//       checked: false
//     },
//     {
//       title: "DevOps Services",
//       description: "Streamline your development pipeline with our CI/CD solutions and infrastructure automation expertise.",
//       checked: false
//     },
//     {
//       title: "AI & Machine Learning",
//       description: "Leverage cutting-edge AI technologies to gain competitive advantage and automate complex processes.",
//       checked: false
//     }
//   ];

//   const containerRef = useRef(null);
//   const [activeIndex, setActiveIndex] = useState(0);

//   const handleDotClick = (index) => {
//     setActiveIndex(index);
//     if (containerRef.current) {
//       const cardWidth = containerRef.current.children[0]?.offsetWidth || 320;
//       containerRef.current.scrollTo({
//         left: index * cardWidth * 3,
//         behavior: 'smooth'
//       });
//     }
//   };

//   return (
//     <div className="relative">
//       {/* Services Row - Hidden scrollbar */}
//       <div 
//         ref={containerRef}
//         className="flex overflow-x-hidden gap-8 pb-8 scrollbar-hide"
//       >
//         {services.map((service, index) => (
//           <div 
//             key={index} 
//             className="flex-shrink-0 w-full sm:w-1/2 md:w-1/3 px-2"
//           >
//             <ServicesCard 
//               title={service.title}
//               description={service.description}
//               checked={service.checked}
//             />
//           </div>
//         ))}
//       </div>

//       {/* Dots Navigation Only */}
//       <div className="flex justify-center gap-2 mt-8">
//         {Array.from({ length: Math.ceil(services.length / 3) }).map((_, index) => (
//           <button
//             key={index}
//             onClick={() => handleDotClick(index)}
//             className={`w-3 h-3 rounded-full transition-all ${index === activeIndex ? 'bg-white w-6' : 'bg-gray-500'}`}
//             aria-label={`Go to slide ${index + 1}`}
//           />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default ServicesCarousel;









// 'use client';
// import { useRef, useState } from 'react';
// import ServicesCard from './ServicesCard';

// const ServicesCarousel = () => {
//   const services = [
//     {
//             title: "Software/Product Development",
//             description: "Our team specializes in delivering scalable, high-performance software solutions tailored to your business needs.",
//             checked: false
//           },
//           {
//             title: "QA Services",
//             description: "We ensure excellence in every release through dedicated QA specialists and rigorous testing protocols.",
//             checked: false
//           },
//           {
//             title: "Cloud Setup",
//             description: "Modern cloud solutions built for performance, security, and seamless growth to support your business evolution.",
//             checked: false
//           },
//           {
//             title: "DevOps",
//             description: "Optimize your development lifecycle with efficient CI/CD pipelines and automated infrastructure management.",
//             checked: false
//           },
          
//           {
//             title: "UX/UI Design",
//             description: "Your digital product needs to stand out. Our designers craft visually stunning and user-friendly interfaces that drive engagement.",
//             checked: true
//           },
//           {
//             title: "Quality Assurance",
//             description: "We are committed to delivering exceptional software solutions. Each project is assigned a dedicated QA specialist.",
//             checked: false
//           },
//           {
//             title: "Cloud Solutions",
//             description: "Modern cloud infrastructure designed for scalability, security, and performance to support your growing business.",
//             checked: false
//           },
//           {
//             title: "DevOps Services",
//             description: "Streamline your development pipeline with our CI/CD solutions and infrastructure automation expertise.",
//             checked: false
//           },
//           {
//             title: "AI & Machine Learning",
//             description: "Leverage cutting-edge AI technologies to gain competitive advantage and automate complex processes.",
//             checked: false
//           },
//           {
//             title: "QA Services",
//             description: "We ensure excellence in every release through dedicated QA specialists and rigorous testing protocols.",
//             checked: false
//           },
//           {
//             title: "Cloud Setup",
//             description: "Modern cloud solutions built for performance, security, and seamless growth to support your business evolution.",
//             checked: false
//           },
//           {
//             title: "DevOps",
//             description: "Optimize your development lifecycle with efficient CI/CD pipelines and automated infrastructure management.",
//             checked: false
//           }
          
//   ];

//   const containerRef = useRef(null);
//   const [activeIndex, setActiveIndex] = useState(0);

//   const handleDotClick = (index) => {
//     setActiveIndex(index);
//     if (containerRef.current) {
//       const cardWidth = containerRef.current.children[0]?.offsetWidth || 320;
//       containerRef.current.scrollTo({
//         left: index * cardWidth * 3,
//         behavior: 'smooth'
//       });
//     }
//   };

//   return (
//     <div className="relative">
//       <div 
//         ref={containerRef}
//         className="services-container flex overflow-x-hidden gap-8 pb-8 scrollbar-hide"
//       >
//         {services.map((service, index) => (
//           <div 
//             key={index} 
//             className="flex-shrink-0 w-full sm:w-1/2 md:w-1/3 px-2"
//           >
//             <ServicesCard {...service} />
//           </div>
//         ))}
//       </div>

//       <div className="flex justify-center gap-2 mt-8">
//         {Array.from({ length: Math.ceil(services.length / 3) }).map((_, index) => (
//           <button
//             key={index}
//             onClick={() => handleDotClick(index)}
//             className={`w-3 h-3 rounded-full transition-all ${index === activeIndex ? 'bg-white w-6' : 'bg-gray-500'}`}
//           />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default ServicesCarousel;









'use client';
import { useRef, useState } from 'react';
import ServicesCard from './ServicesCard';

const ServicesCarousel = () => {
  const services = [
    {
      title: "Software/Product Development",
      description: "Our team specializes in delivering scalable, high-performance software solutions tailored to your business needs.",
      checked: false
    },
    {
      title: "QA Services",
      description: "We ensure excellence in every release through dedicated QA specialists and rigorous testing protocols.",
      checked: true
    },
    {
      title: "Cloud Setup",
      description: "Modern cloud solutions built for performance, security, and seamless growth to support your business evolution.",
      checked: false
    },
    {
      title: "DevOps",
      description: "Optimize your development lifecycle with efficient CI/CD pipelines and automated infrastructure management.",
      checked: false
    },
    {
      title: "UX/UI Design",
      description: "Your digital product needs to stand out. Our designers craft visually stunning and user-friendly interfaces that drive engagement.",
      checked: true
    },
    {
      title: "Quality Assurance",
      description: "We are committed to delivering exceptional software solutions. Each project is assigned a dedicated QA specialist.",
      checked: false
    },
    {
      title: "Cloud Solutions",
      description: "Modern cloud infrastructure designed for scalability, security, and performance to support your growing business.",
      checked: false
    },
    {
      title: "DevOps Services",
      description: "Streamline your development pipeline with our CI/CD solutions and infrastructure automation expertise.",
      checked: false
    },
    {
      title: "AI & Machine Learning",
      description: "Leverage cutting-edge AI technologies to gain competitive advantage and automate complex processes.",
      checked: false
    }
  ];

  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleDotClick = (index) => {
    setActiveIndex(index);
    if (containerRef.current) {
      const cardWidth = containerRef.current.children[0]?.offsetWidth || 320;
      containerRef.current.scrollTo({
        left: index * cardWidth * 3,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="relative">
      <div 
        ref={containerRef}
        className="flex overflow-x-hidden gap-4 pb-8 px-4"
      >
        {services.map((service, index) => (
          <div 
            key={index} 
            className="flex-shrink-0 w-[85vw] sm:w-[45vw] md:w-[30vw] px-2"
          >
            <ServicesCard {...service} />
          </div>
        ))}
      </div>

      <div className="flex justify-center gap-2 mt-8">
        {Array.from({ length: Math.ceil(services.length / 3) }).map((_, index) => (
          <button
            key={index}
            onClick={() => handleDotClick(index)}
            className={`w-3 h-3 rounded-full transition-all ${index === activeIndex ? 'bg-white w-6' : 'bg-gray-500'}`}
          />
        ))}
      </div>
    </div>
  );
};

export default ServicesCarousel;




