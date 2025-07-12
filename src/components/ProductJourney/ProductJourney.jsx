// 'use client';
// import ServicesCarousel from './ServicesCarousel';

// const ProductJourney = () => {
//   return (
//     <section 
//       className="relative py-20 px-4 sm:px-6 lg:px-8 bg-black text-white overflow-hidden"
//       style={{
//         backgroundImage: "url('/images/Solutions/solu1.jpg')",
//         backgroundSize: "cover",
//         backgroundPosition: "center",
//         backgroundRepeat: "no-repeat"
//       }}
//     >
//       <div className="absolute inset-0 bg-black/70"></div>
      
//       <div className="relative max-w-7xl mx-auto z-10">
//         <div className="text-center mb-16">
//           <h1 className="text-4xl md:text-5xl font-bold mb-6">
//             From Idea to Launch to Support
//           </h1>
//           <p className="text-xl max-w-3xl mx-auto">
//             Working only with the best to provide exquisite services and to bring state-of-the-art technology to those who need it.
//           </p>
//         </div>

//         <div className="mb-12">
//           <h2 className="text-2xl font-semibold mb-8 text-center">Product Development Journey</h2>
//           <ServicesCarousel />
//         </div>

//         <div className="text-center text-sm text-gray-400">
//           {/* <p>Activate Windows</p>
//           <p>Go to Settings to activate Windows.</p> */}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ProductJourney;










'use client';
import React, { useState } from 'react';

import { useEffect, useRef } from 'react';
import ServicesCarousel from './ServicesCarousel';

const ProductJourney = () => {
  const sectionRef = useRef(null);
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasScrolled) {
          // Auto-scroll just once when section comes into view
          setTimeout(() => {
            const container = document.querySelector('.services-container');
            if (container) {
              container.scrollBy({ left: 320, behavior: 'smooth' });
              setHasScrolled(true);
            }
          }, 1000);
        }
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, [hasScrolled]);

  return (
    <section 
      ref={sectionRef}
      className="relative py-20 px-4 sm:px-6 lg:px-8 bg-black text-white overflow-hidden"
      style={{
        backgroundImage: "url('/images/Solutions/solu5.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat"
      }}
    >
      <div className="absolute inset-0 bg-black/70"></div>
      
      <div className="relative max-w-7xl mx-auto z-10">
        <div className="text-left mb-16"> {/* Changed to text-left */}
          <h6 className=" font-semibold mb-2">How we do</h6>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            From Idea to Launch to Support
          </h1>
          <p className="text-xl max-w-3xl">
            Working only with the best to provide exquisite services and to bring state-of-the-art technology to those who need it.
          </p>
        </div>

        <div className="mb-12">
          <h2 className="text-2xl font-semibold mb-8 text-left">Product Development Journey</h2>
          <ServicesCarousel />
        </div>

        <div className="text-center text-sm text-gray-400">
          {/* <p>Activate Windows</p>
          <p>Go to Settings to activate Windows.</p> */}
        </div>
      </div>
    </section>
  );
};

export default ProductJourney;