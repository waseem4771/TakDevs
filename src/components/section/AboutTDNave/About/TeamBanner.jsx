// "use client";

// import { useEffect, useState } from 'react';
// import Image from 'next/image';

// export default function TeamBanner() {
//   const [loaded, setLoaded] = useState(false);

//   useEffect(() => {
//     setLoaded(true);
//   }, []);

//   return (
//     <div className="relative w-full h-[350px] md:h-[450px] overflow-hidden">
//       {/* Background image container with increased cropping */}
//       <div className="absolute inset-0 -top-32 -bottom-32">
//         <Image
//           src="/images/Awards/award2.jpeg"
//           alt="Team background"
//           fill
//           className="object-cover"
//           priority
//         />
//         {/* Lighter overlay to maintain black text visibility */}
//         <div className="absolute inset-0 bg-black bg-opacity-10"></div>
//       </div>

//       {/* Centered content container with black text */}
//       <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-4 sm:px-8 md:px-16 text-black">
//         <div className={`max-w-3xl w-full space-y-3 sm:space-y-4 transition-all duration-1000 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
//           {/* Main heading */}
//           <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">
//             Experienced minds, fresh perspectives.
//           </h1>

//           {/* Description paragraph */}
//           <p className="text-sm sm:text-base md:text-lg font-medium max-w-2xl mx-auto">
//             We are proud of our team, our TAKs comprising software engineers, full-stack developers, UI/UX designers, SQA engineers and DevOps specialists. We work together as a force to streamline operations and deliver the best advanced software solutions.
//           </p>

//           {/* Divider line - now black */}
//           <div className={`h-px w-20 bg-black my-4 sm:my-6 mx-auto transition-all duration-700 delay-300 ${loaded ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'}`}></div>

//           {/* "Meet the team" button */}
//           <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-md text-base md:text-lg transition-colors duration-300">
//             Meet the team
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }











"use client";

import { useEffect, useState } from 'react';
import Image from 'next/image';

export default function TeamBanner() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <div className="relative w-full h-[300px] sm:h-[350px] md:h-[400px] lg:h-[450px] overflow-hidden">
      {/* Background image container with shadow effect */}
      <div className="absolute inset-0 -top-24 sm:-top-28 md:-top-32 lg:-top-36 -bottom-24 sm:-bottom-28 md:-bottom-32 lg:-bottom-36">
        <div className="relative w-full h-full shadow-[inset_0_0_30px_10px_rgba(0,0,0,0.2)]">
          <Image
            src="/images/AboutTD/banner1.jpg"
            alt="Team background"
            fill
            className="object-cover"
            priority
            quality={90}
          />
        </div>
        {/* Lighter overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-10"></div>
      </div>

      {/* Responsive content container */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-4 xs:px-6 sm:px-8 md:px-12 lg:px-16 text-black">
        <div className={`max-w-[90%] sm:max-w-3xl w-full space-y-2 xs:space-y-3 sm:space-y-4 transition-all duration-1000 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Responsive heading */}
          <h1 className="text-xl xs:text-2xl sm:text-3xl md:text-[2.5rem] lg:text-4xl font-bold leading-tight">
            Experienced minds, fresh perspectives.
          </h1>

          {/* Responsive paragraph */}
          <p className="text-xs xs:text-sm sm:text-base md:text-lg font-medium max-w-2xl mx-auto leading-snug">
            We are proud of our team, our TAKs comprising software engineers, full-stack developers, UI/UX designers, SQA engineers and DevOps specialists. We work together as a force to streamline operations and deliver the best advanced software solutions.
          </p>

          {/* Responsive divider */}
          <div className={`h-px w-16 sm:w-20 bg-black my-3 xs:my-4 sm:my-5 md:my-6 mx-auto transition-all duration-700 delay-300 ${loaded ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'}`}></div>

          {/* Responsive button */}
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-1.5 xs:py-2 px-5 sm:px-6 rounded-md text-sm xs:text-base sm:text-lg md:text-lg transition-all duration-300 transform hover:scale-105">
            Meet the team
          </button>
        </div>
      </div>
    </div>
  );
}