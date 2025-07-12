


// 'use client'
// import React from 'react';
// import { Button } from "@/components/ui/button";

// const CultureBanner = () => {
//   return (
//     <div className="flex flex-col lg:flex-row h-auto min-h-[500px] lg:h-[80vh]">
//       {/* Left Side - Content */}
//       <div className="flex-1 bg-white text-black flex flex-col justify-center px-6 lg:px-16 py-12 lg:py-0 order-2 lg:order-1">
//         <div className="max-w-xl">
//           <h1 className="text-3xl lg:text-4xl xl:text-5xl font-bold leading-tight mb-4 lg:mb-6">
//             Work with a Partner, Not Agency
//           </h1>
          
//           <p className="text-gray-700 text-base lg:text-lg mb-4 leading-relaxed">
//             Choosing the right partner for IT services is crucial for your success. At TAK Devs, we strive to set ourselves apart and you'd second it, the moment you meet us.
//           </p>
          
//           <p className="text-gray-700 text-base lg:text-lg mb-6 lg:mb-8 leading-relaxed">
//             <span className="font-semibold">At TAK Devs, you're not just another client; you're a partner.</span> We're not just looking to complete a project, we're looking to build a long-term partnership. From strategy to launch and beyond, we're with you every step of the way, providing the support and expertise you need to succeed.
//           </p>
          
//           <Button 
//             className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-base lg:text-lg font-semibold rounded-md transition-colors duration-200 w-full sm:w-auto"
//           >
//             Explore our services
//           </Button>
//         </div>
//       </div>

//       {/* Right Side - Static Image */}
//       <div className="flex-1 relative h-[50vh] sm:h-[60vh] lg:h-full order-1 lg:order-2">
//         <div className="absolute inset-0 overflow-hidden">
//           <img
//             src="/images/AboutTD/journey2.jpg"
//             alt="Team partnership"
//             className="w-full h-full object-cover"
//             loading="lazy"
//           />
//         </div>
        
//         {/* Overlay */}
//         <div className="absolute inset-0 bg-black bg-opacity-10"></div>
//       </div>
//     </div>
//   );
// };

// export default CultureBanner;







'use client'
import React from 'react';
import { Button } from "@/components/ui/button";

const CultureBanner = () => {
  return (
    <div className="flex flex-col lg:flex-row h-auto min-h-[500px] lg:h-[80vh]">
      {/* Left Side - Content (unchanged) */}
      <div className="flex-1 bg-white text-black flex flex-col justify-center px-6 lg:px-16 py-12 lg:py-0 order-2 lg:order-1">
        <div className="max-w-xl">
          <h1 className="text-3xl lg:text-4xl xl:text-5xl font-bold leading-tight mb-4 lg:mb-6">
            Work with a Partner, Not Agency
          </h1>
          
          <p className="text-gray-700 text-base lg:text-lg mb-4 leading-relaxed">
            Choosing the right partner for IT services is crucial for your success. At TAK Devs, we strive to set ourselves apart and you'd second it, the moment you meet us.
          </p>
          
          <p className="text-gray-700 text-base lg:text-lg mb-6 lg:mb-8 leading-relaxed">
            <span className="font-semibold">At TAK Devs, you're not just another client; you're a partner.</span> We're not just looking to complete a project, we're looking to build a long-term partnership. From strategy to launch and beyond, we're with you every step of the way, providing the support and expertise you need to succeed.
          </p>
          
          <Button 
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-base lg:text-lg font-semibold rounded-md transition-colors duration-200 w-full sm:w-auto"
          >
            Explore our services
          </Button>
        </div>
      </div>

      {/* Right Side - Image (mobile adjustments only) */}
      <div className="flex-1 relative h-[40vh] min-h-[250px] sm:h-[50vh] md:h-[60vh] lg:h-full order-1 lg:order-2">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/images/AboutTD/journey2.jpg"
            alt="Team partnership"
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-10"></div>
      </div>
    </div>
  );
};

export default CultureBanner;