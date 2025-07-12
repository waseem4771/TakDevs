// import React from 'react';
// import Image from 'next/image';

// const HeroSection = () => {
//   return (
//     <div className="relative h-[80vh] min-h-[400px] bg-gray-900 overflow-hidden">
//       {/* Background Image */}
//       <Image
//         src="/images/Solutions/services/heros1.jpg"
//         alt="Background"
//         layout="fill"
//         objectFit="cover"
//         className="opacity-50"
//         priority
//       />

//       {/* Content */}
//       <div className="relative z-10 h-full flex items-center py-4 sm:py-8">
//         <div className="pl-4 pr-4 sm:pl-6 md:pl-8 lg:pl-10 xl:pl-12">
//           {/* Solutions Tag - Only changed mobile size */}
//           <p className="text-sm sm:text-base md:text-lg font-medium text-white mb-1 sm:mb-2 px-2 py-1 bg-blue-800 inline-block rounded">
//             Solutions
//           </p>
          
//           {/* Main Heading - Only changed mobile size */}
//           <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-2 sm:mb-4 mt-1 sm:mt-2">
//             Web App Development
//           </h1>
          
//           {/* Description - Only changed mobile size */}
//           <p className="text-base sm:text-xl md:text-2xl text-gray-300 mb-4 sm:mb-6 max-w-xs sm:max-w-2xl">
//             Outsource web app development and unlock a world of possibilities for your business
//           </p>
          
//           {/* Button - Only changed mobile size */}
//           <button className="bg-white hover:bg-gray-100 text-blue-800 font-semibold py-2 sm:py-3 px-6 sm:px-8 rounded-lg text-sm sm:text-base md:text-lg transition duration-300">
//             Schedule a Free Consultation
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default HeroSection;







import React from 'react';
import Image from 'next/image';

const HeroSection = () => {
  return (
    <div className="relative h-[80vh] min-h-[400px] bg-gray-900 overflow-hidden">
      {/* Background Image */}
      <Image
        src="/images/Solutions/services/heros1.jpg"
        alt="Background"
        layout="fill"
        objectFit="cover"
        className="opacity-50"
        priority
      />

      {/* Content */}
      <div className="relative z-10 h-full flex items-center py-4 sm:py-8">
        <div className="pl-4 pr-4 sm:pl-6 md:pl-8 lg:pl-10 xl:pl-12">
          {/* Solutions Tag - Unchanged */}
          <p className="text-sm sm:text-base md:text-lg font-medium text-white mb-1 sm:mb-2 px-2 py-1 bg-blue-800 inline-block rounded">
            Solutions
          </p>
          
          {/* Main Heading - Changed to lighter white */}
          <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-100 mb-2 sm:mb-4 mt-1 sm:mt-2">
            Web App Development
          </h1>
          
          {/* Description - Changed to lighter gray */}
          <p className="text-base sm:text-xl md:text-2xl text-gray-200 mb-4 sm:mb-6 max-w-xs sm:max-w-2xl">
            Outsource web app development and unlock a world of possibilities for your business
          </p>
          
          {/* Button - Unchanged */}
          <button className="bg-white hover:bg-gray-100 text-blue-800 font-semibold py-2 sm:py-3 px-6 sm:px-8 rounded-lg text-sm sm:text-base md:text-lg transition duration-300">
            Schedule a Free Consultation
          </button>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;