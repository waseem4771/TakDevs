// "use client";

// import { useEffect, useState } from 'react';
// import Image from 'next/image';

// export default function QualityBanner() {
//   const [loaded, setLoaded] = useState(false);

//   useEffect(() => {
//     setLoaded(true);
//   }, []);

//   return (
//     <div className="relative w-full h-[400px] md:h-[500px] overflow-hidden">
//       {/* Container for the image with reduced height */}
//       <div className="absolute inset-0 flex items-center justify-center">
//         <div className="relative w-full h-[60%]"> {/* Reduced height container */}
//           <Image
//             src="/images/AnimatedHome/background.jpg"
//             alt="Core Values Background"
//             fill
//             className="object-cover opacity-80"
//             priority
//           />
//         </div>
//       </div>
      
//       {/* Left-aligned content */}
//       <div className={`relative z-10 h-full flex flex-col justify-center items-start text-left px-8 md:px-16 transition-all duration-1000 ${loaded ? 'opacity-100' : 'opacity-0 translate-y-10'}`}>
//         <p className="text-xl md:text-2xl text-white font-light mb-2">
//           CORE VALUES
//         </p>
//         <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 tracking-wider">
//         Quality that Endures.
//         </h1>
//         <div className={`h-1 w-24 bg-white mb-6 transition-all duration-700 delay-300 ${loaded ? 'scale-x-100' : 'scale-x-0'}`}></div>
        
//         {/* Added p tag section */}
//         <p className="text-white text-lg md:text-xl max-w-2xl mt-4"> 
//           Our services span custom software development, seamless software integration,<br />
//           comprehensive maintenance & support.
//         </p>
//       </div>
//     </div>
//   );
// }







"use client";

import { useEffect, useState } from 'react';
import Image from 'next/image';

export default function QualityBanner() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <div className="relative w-full h-[300px] sm:h-[350px] md:h-[500px] overflow-hidden">
      {/* Container for the image with responsive height */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative w-full h-[70%] sm:h-[60%]"> {/* Responsive height container */}
          <Image
            src="/images/AnimatedHome/background.jpg"
            alt="Core Values Background"
            fill
            className="object-cover opacity-80"
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </div>
      
      {/* Responsive content */}
      <div className={`relative z-10 h-full flex flex-col justify-center items-start text-left px-4 sm:px-6 md:px-16 transition-all duration-1000 ${loaded ? 'opacity-100' : 'opacity-0 translate-y-10'}`}>
        <p className="text-lg sm:text-xl md:text-2xl text-white font-light mb-1 sm:mb-2">
          CORE VALUES
        </p>
        <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-2 sm:mb-4 tracking-wider">
          Quality that Endures.
        </h1>
        <div className={`h-1 w-16 sm:w-20 md:w-24 bg-white mb-4 sm:mb-6 transition-all duration-700 delay-300 ${loaded ? 'scale-x-100' : 'scale-x-0'}`}></div>
        
        {/* Responsive paragraph with line breaks only on larger screens */}
        <p className="text-white text-base sm:text-lg md:text-xl max-w-md sm:max-w-xl md:max-w-2xl mt-2 sm:mt-4">
          <span className="block sm:inline">Our services span custom software development,</span>
          <span className="block sm:inline">seamless software integration,</span>
          <span className="block sm:inline">comprehensive maintenance & support.</span>
        </p>
      </div>
    </div>
  );
}