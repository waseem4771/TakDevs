// import React, { useState } from 'react';
// import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

// interface Testimonial {
//   id: number;
//   content: string;
//   author: string;
//   position: string;
//   company: string;
// }

// const testimonials = [
//   {
//     id: 1,
//     content: "I'm happy with TAK Devs Pvt Ltd's work quality. Our engagement with TAK Devs Pvt Ltd is a huge success. Our project is very complex and has many engineering metrics and variables, and the team delivers high-quality work.",
//     author: "Kevin M",
//     position: "CTO",
//     company: "Bridge Engineering Company"
//   },
//   {
//     id: 2,
//     content: "TAK Devs Pvt Ltd delivered a robust system designed to handle 2 million daily users, achieving a seamless integration of PDF creation as part of the authentication process. The team consistently met deadlines and was highly responsive, flexible, transparent, understanding, and proactive.",
//     author: "Nigel van der Laan",
//     position: "Former CTO",
//     company: "NFT Aggregation Platform"
//   },
//   {
//     id: 3,
//     content: "Thanks to TAK Devs Pvt Ltd, the client can seamlessly track session duration, user engagement, and login metrics. They also can efficiently monitor appointment bookings, assess client-therapist match rates, and collect feedback. The service provider's knowledge and quality delivery are exemplary.",
//     author: "Earl Mamaril",
//     position: "Occupational Therapist",
//     company: "Upliftcare USA"
//   },
//   {
//     id: 4,
//     content: "TAK Devs Pvt Ltd exceeded our expectations with their innovative approach to solving complex technical challenges. Their team's expertise in modern web technologies and commitment to quality made our project a tremendous success.",
//     author: "Sarah Johnson",
//     position: "Technical Director",
//     company: "InnovateTech Solutions"
//   },
//   {
//     id: 5,
//     content: "Working with TAK Devs Pvt Ltd was a game-changer for our business. They delivered a scalable solution that handles our growing user base efficiently. Their attention to detail and proactive communication set them apart.",
//     author: "Michael Chen",
//     position: "Product Manager",
//     company: "Digital Dynamics Inc"
//   },
//   {
//     id: 6,
//     content: "The team at TAK Devs Pvt Ltd demonstrated exceptional technical skills and project management capabilities. They delivered on time, within budget, and the quality of work was outstanding. Highly recommended!",
//     author: "Lisa Rodriguez",
//     position: "Engineering Lead",
//     company: "TechFlow Systems"
//   }
// ];

// const Testimonials = () => {
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const testimonialsPerView = 3;

//   const nextTestimonial = () => {
//     setCurrentIndex((prev) => {
//       const maxIndex = testimonials.length - testimonialsPerView;
//       return prev >= maxIndex ? 0 : prev + 1;
//     });
//   };

//   const prevTestimonial = () => {
//     setCurrentIndex((prev) => {
//       const maxIndex = testimonials.length - testimonialsPerView;
//       return prev <= 0 ? maxIndex : prev - 1;
//     });
//   };

//   return (
//     <section className="py-16 px-4 max-w-7xl mx-auto">
//       {/* Header */}
//       <div className="mb-12">
//         <p className="text-sm text-gray-500 uppercase tracking-wider mb-2">HOW WAS IT</p>
//         <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">Testimonials</h2>
//       </div>

//       {/* Testimonials Carousel */}
//       <div className="relative mb-12">
//         <div className="overflow-hidden">
//           <div 
//             className="flex transition-transform duration-500 ease-in-out"
//             style={{ transform: `translateX(-${currentIndex * (100 / testimonialsPerView)}%)` }}
//           >
//             {testimonials.map((testimonial) => (
//               <div
//                 key={testimonial.id}
//                 className="w-1/3 flex-shrink-0 px-4"
//               >
//                 <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 h-full">
//                   <p className="text-gray-700 leading-relaxed mb-6 text-sm">
//                     {testimonial.content}
//                   </p>
//                   <div>
//                     <h4 className="font-semibold text-gray-900 text-sm">
//                       {testimonial.author}
//                     </h4>
//                     <p className="text-gray-500 text-xs">
//                       {testimonial.position}, {testimonial.company}
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Navigation Arrows */}
//       <div className="flex justify-start gap-4 mb-16">
//         <button
//           onClick={prevTestimonial}
//           className="p-2 rounded-full border border-gray-300 hover:bg-gray-50 transition-colors"
//           aria-label="Previous testimonials"
//         >
//           <ChevronLeft className="w-5 h-5 text-gray-600" />
//         </button>
//         <button
//           onClick={nextTestimonial}
//           className="p-2 rounded-full border border-gray-300 hover:bg-gray-50 transition-colors"
//           aria-label="Next testimonials"
//         >
//           <ChevronRight className="w-5 h-5 text-gray-600" />
//         </button>
//       </div>

//       {/* Clutch Rating Section */}
//       <div className="flex items-center justify-between bg-gray-50 p-6 rounded-lg">
//         <div className="flex items-center gap-4">
//           <div className="text-right">
//             <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">REVIEWED ON</p>
//             <div className="text-2xl font-bold text-gray-900">Clutch</div>
//           </div>
//           <div className="flex items-center gap-2">
//             <div className="flex">
//               {[...Array(5)].map((_, i) => (
//                 <Star key={i} className="w-5 h-5 fill-red-500 text-red-500" />
//               ))}
//             </div>
//             <span className="text-xs text-gray-500 uppercase tracking-wider">5 REVIEWS</span>
//           </div>
//         </div>
//         <div className="flex items-center gap-3">
//           <div className="text-3xl font-bold text-gray-900">4.9</div>
//           <div className="flex">
//             {[...Array(5)].map((_, i) => (
//               <Star key={i} className={`w-4 h-4 ${i < 4 ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
//             ))}
//           </div>
//           <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-red-500 rounded-sm flex items-center justify-center">
//             <span className="text-white font-bold text-sm">G</span>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Testimonials;








"use client";
import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
    {
      id: 1,
      content: "I'm happy with TAK Devs Pvt Ltd's work quality. Our engagement with TAK Devs Pvt Ltd is a huge success. Our project is very complex and has many engineering metrics and variables, and the team delivers high-quality work.",
      author: "Kevin M",
      position: "CTO",
      company: "Bridge Engineering Company"
    },
    {
      id: 2,
      content: "TAK Devs Pvt Ltd delivered a robust system designed to handle 2 million daily users, achieving a seamless integration of PDF creation as part of the authentication process. The team consistently met deadlines and was highly responsive, flexible, transparent, understanding, and proactive.",
      author: "Nigel van der Laan",
      position: "Former CTO",
      company: "NFT Aggregation Platform"
    },
    {
      id: 3,
      content: "Thanks to TAK Devs Pvt Ltd, the client can seamlessly track session duration, user engagement, and login metrics. They also can efficiently monitor appointment bookings, assess client-therapist match rates, and collect feedback. The service provider's knowledge and quality delivery are exemplary.",
      author: "Earl Mamaril",
      position: "Occupational Therapist",
      company: "Upliftcare USA"
    },
    {
      id: 4,
      content: "TAK Devs Pvt Ltd exceeded our expectations with their innovative approach to solving complex technical challenges. Their team's expertise in modern web technologies and commitment to quality made our project a tremendous success.",
      author: "Sarah Johnson",
      position: "Technical Director",
      company: "InnovateTech Solutions"
    },
    {
      id: 5,
      content: "Working with TAK Devs Pvt Ltd was a game-changer for our business. They delivered a scalable solution that handles our growing user base efficiently. Their attention to detail and proactive communication set them apart.",
      author: "Michael Chen",
      position: "Product Manager",
      company: "Digital Dynamics Inc"
    },
    {
      id: 6,
      content: "The team at TAK Devs Pvt Ltd demonstrated exceptional technical skills and project management capabilities. They delivered on time, within budget, and the quality of work was outstanding. Highly recommended!",
      author: "Lisa Rodriguez",
      position: "Engineering Lead",
      company: "TechFlow Systems"
    }
  ];
const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [testimonialsPerView, setTestimonialsPerView] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setTestimonialsPerView(1);
      } else if (window.innerWidth < 1024) {
        setTestimonialsPerView(2);
      } else {
        setTestimonialsPerView(3);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => {
      const maxIndex = testimonials.length - testimonialsPerView;
      return prev >= maxIndex ? 0 : prev + 1;
    });
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => {
      const maxIndex = testimonials.length - testimonialsPerView;
      return prev <= 0 ? maxIndex : prev - 1;
    });
  };

  return (
    <section className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header - Aligned left */}
      <div className="mb-8 md:mb-12 text-left">
        <p className="text-xs sm:text-sm text-gray-500 uppercase tracking-wider mb-2">HOW WAS IT</p>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900">Testimonials</h2>
      </div>

      {/* Testimonials Carousel */}
      <div className="relative mb-8 md:mb-12">
        <div className="overflow-hidden px-2">
          <div 
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * (100 / testimonialsPerView)}%)` }}
          >
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className={`flex-shrink-0 px-2 ${testimonialsPerView === 1 ? 'w-full' : testimonialsPerView === 2 ? 'w-1/2' : 'w-1/3'}`}
              >
                <div className="bg-white p-4 sm:p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 h-full">
                  <p className="text-gray-700 leading-relaxed mb-4 sm:mb-6 text-sm sm:text-base">
                    {testimonial.content}
                  </p>
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm sm:text-base">
                      {testimonial.author}
                    </h4>
                    <p className="text-gray-500 text-xs sm:text-sm">
                      {testimonial.position}, {testimonial.company}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Navigation Arrows - Aligned left */}
      <div className="flex justify-start gap-4 mb-12 md:mb-16">
        <button
          onClick={prevTestimonial}
          className="p-2 sm:p-3 rounded-full border border-gray-300 hover:bg-gray-50 transition-colors shadow-sm"
          aria-label="Previous testimonials"
        >
          <ChevronLeft className="w-5 h-5 text-gray-600" />
        </button>
        <button
          onClick={nextTestimonial}
          className="p-2 sm:p-3 rounded-full border border-gray-300 hover:bg-gray-50 transition-colors shadow-sm"
          aria-label="Next testimonials"
        >
          <ChevronRight className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      {/* Clutch Rating Section - Aligned right and responsive */}
      <div className="flex justify-end">
        <div className="bg-gray-50 p-4 sm:p-6 rounded-lg w-full sm:w-auto">
          <div className="flex flex-col sm:flex-row items-end sm:items-center justify-end gap-4 sm:gap-6">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="text-right">
                <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">REVIEWED ON</p>
                <div className="text-xl sm:text-2xl font-bold text-gray-900">Clutch</div>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-red-500 text-red-500" />
                  ))}
                </div>
                <span className="text-xs text-gray-500 uppercase tracking-wider">5 REVIEWS</span>
              </div>
            </div>
            
            <div className="h-px sm:h-8 sm:w-px bg-gray-200 mx-2"></div>
            
            <div className="flex items-center gap-3">
              <div className="text-2xl sm:text-3xl font-bold text-gray-900">4.9</div>
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-3 h-3 sm:w-4 sm:h-4 ${i < 4 ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
                ))}
              </div>
              <div className="w-7 h-7 sm:w-8 sm:h-8 bg-gradient-to-r from-blue-500 to-red-500 rounded-sm flex items-center justify-center">
                <span className="text-white font-bold text-xs sm:text-sm">G</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;