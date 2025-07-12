// // components/CoreValuesBanner.jsx
// "use client";

// import { useEffect, useState } from 'react';
// import Image from 'next/image';

// export default function CoreValuesBanner() {
//   const [loaded, setLoaded] = useState(false);

//   useEffect(() => {
//     setLoaded(true);
//   }, []);

//   return (
//     <div className="relative w-full h-[400px] md:h-[500px] overflow-hidden">
//       {/* Background Image - Replace with your actual image */}
//       <div className="absolute inset-0 bg-gray-800">
//         <Image
//           src="/images/AnimatedHome/background.jpg" // Replace with your image path
//           alt="Core Values Background"
//           fill
//           className="object-cover opacity-80"
//           priority
//         />
//       </div>
      
//       {/* Overlay Content with Animations */}
//       <div className={`relative z-10 h-full flex flex-col justify-center items-center text-center px-4 transition-all duration-1000 ${loaded ? 'opacity-100' : 'opacity-0 translate-y-10'}`}>
//         <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 tracking-wider">
//           CORE VALUES
//         </h1>
//         <div className={`h-1 w-24 bg-white mb-6 transition-all duration-700 delay-300 ${loaded ? 'scale-x-100' : 'scale-x-0'}`}></div>
//         <p className="text-xl md:text-2xl text-white font-light italic">
//           At the Heart of it All
//         </p>
//       </div>
//     </div>
//   );
// }









// components/CoreValuesBanner.jsx
"use client";

import { useEffect, useState } from 'react';
import Image from 'next/image';

export default function CoreValuesBanner() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <div className="relative w-full h-[400px] md:h-[500px] overflow-hidden">
      {/* Container for the image with reduced height */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative w-full h-[60%]"> {/* Reduced height container */}
          <Image
            src="/images/AnimatedHome/background.jpg"
            alt="Core Values Background"
            fill
            className="object-cover opacity-80"
            priority
          />
        </div>
      </div>
      
      {/* Left-aligned content */}
      <div className={`relative z-10 h-full flex flex-col justify-center items-start text-left px-8 md:px-16 transition-all duration-1000 ${loaded ? 'opacity-100' : 'opacity-0 translate-y-10'}`}>
        <p className="text-xl md:text-2xl text-white font-light mb-2">
          CORE VALUES
        </p>
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 tracking-wider">
          At the Heart of it All
        </h1>
        <div className={`h-1 w-24 bg-white mb-6 transition-all duration-700 delay-300 ${loaded ? 'scale-x-100' : 'scale-x-0'}`}></div>
      </div>
    </div>
  );
}








