// 'use client'

// import React, { useState, useEffect } from 'react';
// import { Button } from "@/components/ui/button";

// const CultureBanner = () => {
//   // Images array for rotation
//   const images = [
//     "/images/AboutTD/journey1.jpg",
//     "/images/AboutTD/journey2.jpg", 
//     "/images/AboutTD/journey3.jpg",
//     "/images/Hero/hero1.jpg"
//   ];

//   const [currentImageIndex, setCurrentImageIndex] = useState(0);

//   // Rotate images every 3 seconds
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentImageIndex((prevIndex) => 
//         prevIndex === images.length - 1 ? 0 : prevIndex + 1
//       );
//     }, 3000);

//     return () => clearInterval(interval);
//   }, [images.length]);

//   return (
//     <div className="flex min-h-screen">
//       {/* Left Side - Content */}
//       <div className="flex-1 bg-slate-900 text-white flex flex-col justify-center px-8 lg:px-16">
//         <div className="max-w-xl">
//           <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight mb-6">
//             A Sneak Peak into Our
//             <br />
//             <span className="text-white">Vibrant Culture</span>
//           </h1>
          
//           <p className="text-gray-300 text-lg mb-8 leading-relaxed">
//             Stay updated with the latest news and achievements from TAK Devs. 
//             Explore our press releases, media coverage and company 
//             announcements.
//           </p>
          
//           <Button 
//             className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg font-semibold rounded-md transition-colors duration-200"
//           >
//             Join Us
//           </Button>
//         </div>
//       </div>

//       {/* Right Side - Rotating Image */}
//       <div className="flex-1 relative overflow-hidden">
//         <div className="absolute inset-0">
//           <img
//             src={images[currentImageIndex]}
//             alt="Team Culture"
//             className="w-full h-full object-cover transition-opacity duration-500"
//             key={currentImageIndex}
//           />
//         </div>
        
//         {/* Overlay for smooth transitions */}
//         <div className="absolute inset-0 bg-black bg-opacity-10"></div>
        
//         {/* Dots indicator */}
//         <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
//           {images.map((_, index) => (
//             <div
//               key={index}
//               className={`w-3 h-3 rounded-full transition-colors duration-300 ${
//                 index === currentImageIndex ? 'bg-white' : 'bg-white bg-opacity-50'
//               }`}
//             />
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CultureBanner;









// 'use client'
// import React, { useState, useEffect } from 'react';
// import { Button } from "@/components/ui/button";

// const CultureBanner = () => {
//   // Images array for rotation
//   const images = [
//     "/images/AboutTD/journey1.jpg",
//     "/images/AboutTD/journey2.jpg", 
//     "/images/AboutTD/journey3.jpg",
//     "/images/Hero/hero1.jpg"
//   ];

//   const [currentImageIndex, setCurrentImageIndex] = useState(0);

//   // Rotate images every 3 seconds
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentImageIndex((prevIndex) => 
//         prevIndex === images.length - 1 ? 0 : prevIndex + 1
//       );
//     }, 3000);

//     return () => clearInterval(interval);
//   }, [images.length]);

//   return (
//     <div className="flex h-[80vh] py-16">
//       {/* Left Side - Content */}
//       <div className="flex-1 bg-white text-black flex flex-col justify-center px-8 lg:px-16">
//         <div className="max-w-xl">
//           <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight mb-6">
//             A Sneak Peak into Our
//             <br />
//             <span className="text-black">Vibrant Culture</span>
//           </h1>
          
//           <p className="text-gray-700 text-lg mb-8 leading-relaxed">
//             Stay updated with the latest news and achievements from TAK Devs. 
//             Explore our press releases, media coverage and company 
//             announcements.
//           </p>
          
//           <Button 
//             className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg font-semibold rounded-md transition-colors duration-200"
//           >
//             Join Us
//           </Button>
//         </div>
//       </div>

//       {/* Right Side - Rotating Image */}
//       <div className="flex-1 relative overflow-hidden">
//         <div className="absolute inset-0">
//           <img
//             src={images[currentImageIndex]}
//             alt="Team Culture"
//             className="w-full h-full object-cover transition-all duration-1000 ease-in-out"
//             key={currentImageIndex}
//           />
//         </div>
        
//         {/* Overlay for smooth transitions */}
//         <div className="absolute inset-0 bg-black bg-opacity-10"></div>
        
//         {/* Dots indicator */}
//         <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
//           {images.map((_, index) => (
//             <div
//               key={index}
//               className={`w-3 h-3 rounded-full transition-colors duration-300 ${
//                 index === currentImageIndex ? 'bg-white' : 'bg-white bg-opacity-50'
//               }`}
//             />
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CultureBanner;
















// 'use client'
// import React, { useState, useEffect } from 'react';
// import { Button } from "@/components/ui/button";

// const CultureBanner = () => {
//   // Images array for rotation
//   const images = [
//     "/images/AboutTD/journey1.jpg",
//     "/images/AboutTD/journey2.jpg", 
//     "/images/AboutTD/journey3.jpg",
//     "/images/Hero/hero1.jpg"
//   ];

//   const [currentImageIndex, setCurrentImageIndex] = useState(0);

//   // Rotate images every 3 seconds
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentImageIndex((prevIndex) => 
//         prevIndex === images.length - 1 ? 0 : prevIndex + 1
//       );
//     }, 3000);

//     return () => clearInterval(interval);
//   }, [images.length]);

//   return (
//     <div className="flex flex-col lg:flex-row h-auto min-h-[500px] lg:h-[80vh] py-8 lg:py-16">
//       {/* Left Side - Content - moves below on mobile */}
//       <div className="flex-1 bg-white text-black flex flex-col justify-center px-6 lg:px-16 order-2 lg:order-1">
//         <div className="max-w-xl">
//           <h1 className="text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-bold leading-tight mb-4 lg:mb-6">
//             A Sneak Peak into Our
//             <br />
//             <span className="text-black">Vibrant Culture</span>
//           </h1>
          
//           <p className="text-gray-700 text-base lg:text-lg mb-6 lg:mb-8 leading-relaxed">
//             Stay updated with the latest news and achievements from TAK Devs. 
//             Explore our press releases, media coverage and company 
//             announcements.
//           </p>
          
//           <Button 
//             className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 lg:px-8 text-base lg:text-lg font-semibold rounded-md transition-colors duration-200 w-full lg:w-auto"
//           >
//             Join Us
//           </Button>
//         </div>
//       </div>

//       {/* Right Side - Rotating Image - appears first on mobile */}
//       <div className="flex-1 relative overflow-hidden h-64 sm:h-80 md:h-96 lg:h-full order-1 lg:order-2">
//         <div className="absolute inset-0">
//           <img
//             src={images[currentImageIndex]}
//             alt="Team Culture"
//             className="w-full h-full object-cover transition-all duration-1000 ease-in-out"
//             key={currentImageIndex}
//           />
//         </div>
        
//         {/* Overlay for smooth transitions */}
//         <div className="absolute inset-0 bg-black bg-opacity-10"></div>
        
//         {/* Dots indicator */}
//         <div className="absolute bottom-4 lg:bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
//           {images.map((_, index) => (
//             <div
//               key={index}
//               className={`w-2 h-2 lg:w-3 lg:h-3 rounded-full transition-colors duration-300 ${
//                 index === currentImageIndex ? 'bg-white' : 'bg-white bg-opacity-50'
//               }`}
//             />
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CultureBanner;










'use client'
import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";

const CultureBanner = () => {
  // Images array for rotation
  const images = [
    "/images/AboutTD/journey1.jpg",
    "/images/AboutTD/journey2.jpg", 
    "/images/AboutTD/journey3.jpg",
    "/images/Hero/hero1.jpg"
  ];

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Rotate images every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }, 3000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="flex flex-col lg:flex-row h-auto min-h-[500px] lg:h-[80vh] py-8 lg:py-16">
      {/* Left Side - Content - moves below on mobile */}
      <div className="flex-1 bg-white text-black flex flex-col justify-center px-6 lg:px-16 order-2 lg:order-1">
        <div className="max-w-xl">
          <h1 className="text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-bold leading-tight mb-4 lg:mb-6">
            A Sneak Peak into Our
            <br />
            <span className="text-black">Vibrant Culture</span>
          </h1>
          
          <p className="text-gray-700 text-base lg:text-lg mb-6 lg:mb-8 leading-relaxed">
            Stay updated with the latest news and achievements from TAK Devs. 
            Explore our press releases, media coverage and company 
            announcements.
          </p>
          
          <Button 
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 lg:px-8 text-base lg:text-lg font-semibold rounded-md transition-colors duration-200 w-full lg:w-auto"
          >
            Join Us
          </Button>
        </div>
      </div>

      {/* Right Side - Rotating Image - appears first on mobile */}
      <div className="flex-1 relative overflow-hidden h-[40vh] min-h-[300px] sm:h-[50vh] md:h-[60vh] lg:h-full order-1 lg:order-2 mx-4 lg:mx-0 rounded-lg lg:rounded-none shadow-sm lg:shadow-none">
        <div className="absolute inset-0">
          <img
            src={images[currentImageIndex]}
            alt="Team Culture"
            className="w-full h-full object-cover transition-all duration-1000 ease-in-out"
            key={currentImageIndex}
          />
        </div>
        
        {/* Overlay for smooth transitions */}
        <div className="absolute inset-0 bg-black bg-opacity-10"></div>
        
        {/* Dots indicator */}
        <div className="absolute bottom-4 lg:bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {images.map((_, index) => (
            <div
              key={index}
              className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                index === currentImageIndex ? 'bg-white' : 'bg-white bg-opacity-50'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CultureBanner;