

// import React, { useState, useEffect } from 'react';

// const WhyUsSection = () => {
//   const adjectives = [
//      "Dynamic", "Impactful",
//     "Influential", "Advanced", "Innovative", "Revolutionary"
//   ];
//   const [currentAdjective, setCurrentAdjective] = useState(0);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentAdjective((prev) => (prev + 1) % adjectives.length);
//     }, 2000);
//     return () => clearInterval(interval);
//   }, [adjectives.length]);

//   return (
//     <div className="relative min-h-screen">
//       {/* Background overlay */}
//       <div className="absolute inset-0 bg-white/90"></div>
      
//       {/* Content */}
//       <div className="relative z-10 container mx-auto px-6 py-20">
//         {/* WHY US Header */}
//         <div className="text-center mb-8">
//           <span className="text-sm font-medium text-gray-600 tracking-wider uppercase">
//             WHY US
//           </span>
//         </div>
        
//         {/* Main Heading */}
//         <div className="text-center mb-16">
//           <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
//             Your go-to team for{' '}
//             <span className="text-blue-600 inline-block relative">
//               <span className="opacity-100 transition-opacity duration-500">
//                 {adjectives[currentAdjective]}
//               </span>
//             </span>{' '}
//             software solutions.
//           </h1>
//         </div>
        
//         {/* Meeting Image */}
//         <div className="flex justify-center mb-16">
//           <div className="w-full max-w-4xl">
//             <img
//               src="/images/AboutTD/journey2.jpg"
//               alt="Team meeting"
//               className="w-full h-[400px] object-cover rounded-lg shadow-lg"
//             />
//           </div>
//         </div>
        
//         {/* Description Text */}
//         <div className="max-w-4xl mx-auto text-center">
//           <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
//             We thrive on understanding and fulfilling the unique needs of each client. At TAK Devs, we 
//             guarantee that every solution we deliver is tried-tested and client-centric. From initial 
//             concept to final deployment, we collaborate closely with our clients to surpass their 
//             expectations.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default WhyUsSection;











// import React, { useState, useEffect } from 'react';

// const WhyUsSection = () => {
//   const adjectives = [
//     "Dynamic", "Impactful",
//     "Influential", "Advanced", "Innovative", "Revolutionary"
//   ];
//   const [currentAdjective, setCurrentAdjective] = useState(0);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentAdjective((prev) => (prev + 1) % adjectives.length);
//     }, 2000);
//     return () => clearInterval(interval);
//   }, [adjectives.length]);

//   return (
//     <div className="relative min-h-screen">
//       {/* Background overlay */}
//       <div className="absolute inset-0 bg-white/90"></div>
      
//       {/* Content */}
//       <div className="relative z-10 container mx-auto px-6 py-20">
//         {/* WHY US Header */}
//         <div className="text-center mb-8">
//           <span className="text-sm font-medium text-gray-600 tracking-wider uppercase">
//             WHY US
//           </span>
//         </div>
        
//         {/* Main Heading */}
//         <div className="text-center mb-16">
//           <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
//             Your go-to team for{' '}
//             <span className="text-blue-600 inline-block relative">
//               <span className="opacity-100 transition-opacity duration-500">
//                 {adjectives[currentAdjective]}
//               </span>
//             </span>{' '}
//             software solutions.
//           </h1>
//         </div>
        
//         {/* Empty Space with subtle border */}
//         <div className="flex justify-center mb-16">
//           <div className="w-full max-w-4xl h-[400px] border-2 border-gray-200/50 rounded-lg"></div>
//         </div>
        
//         {/* Description Text */}
//         <div className="max-w-4xl mx-auto text-center">
//           <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
//             We thrive on understanding and fulfilling the unique needs of each client. At TAK Devs, we 
//             guarantee that every solution we deliver is tried-tested and client-centric. From initial 
//             concept to final deployment, we collaborate closely with our clients to surpass their 
//             expectations.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default WhyUsSection;















// import React, { useState, useEffect } from 'react';

// const WhyUsSection = () => {
//   const adjectives = [
//     "Dynamic", "Impactful",
//     "Influential", "Advanced", "Innovative", "Revolutionary"
//   ];
//   const [currentAdjective, setCurrentAdjective] = useState(0);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentAdjective((prev) => (prev + 1) % adjectives.length);
//     }, 2000);
//     return () => clearInterval(interval);
//   }, [adjectives.length]);

//   return (
//     <div className="relative min-h-screen">
//       {/* White background for entire section */}
//       <div className="absolute inset-0 bg-white"></div>
      
//       <div className="relative z-10 container mx-auto px-6 py-20">
//         {/* WHY US Header */}
//         <div className="text-center mb-8">
//           <span className="text-sm font-medium text-gray-600 tracking-wider uppercase">
//             WHY US
//           </span>
//         </div>
        
//         {/* Main Heading */}
//         <div className="text-center mb-16">
//           <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
//             Your go-to team for{' '}
//             <span className="text-blue-600 inline-block relative">
//               <span className="opacity-100 transition-opacity duration-500">
//                 {adjectives[currentAdjective]}
//               </span>
//             </span>{' '}
//             software solutions.
//           </h1>
//         </div>
        
//         {/* Container for the image-backed box */}
//         <div className="flex justify-center mb-16 relative">
//           {/* Background image ONLY for this box */}
//           <div 
//             className="absolute inset-0 w-full max-w-4xl mx-auto h-[400px] rounded-lg"
//             style={{
//               backgroundImage: "url('/images/AboutTD/journey2.jpg')",
//               backgroundSize: 'cover',
//               backgroundPosition: 'center',
//               filter: 'brightness(0.7)' // Optional: darken image for better text visibility
//             }}
//           ></div>
          
//           {/* Your bordered box (now transparent) */}
//           <div className="w-full max-w-4xl h-[400px] border-2 border-gray-200/50 rounded-lg relative z-10 bg-transparent">
//             {/* You can add content here that will appear over the image */}
//           </div>
//         </div>
        
//         {/* Description Text */}
//         <div className="max-w-4xl mx-auto text-center">
//           <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
//             We thrive on understanding and fulfilling the unique needs of each client. At TAK Devs, we 
//             guarantee that every solution we deliver is tried-tested and client-centric. From initial 
//             concept to final deployment, we collaborate closely with our clients to surpass their 
//             expectations.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default WhyUsSection;











// import React, { useState, useEffect } from 'react';

// const WhyUsSection = () => {
//   const adjectives = [
//     "Dynamic", "Impactful",
//     "Influential", "Advanced", "Innovative", "Revolutionary"
//   ];
//   const [currentAdjective, setCurrentAdjective] = useState(0);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentAdjective((prev) => (prev + 1) % adjectives.length);
//     }, 2000);
//     return () => clearInterval(interval);
//   }, [adjectives.length]);

//   return (
//     <div className="container mx-auto px-6 py-20">
//       {/* WHY US Header */}
//       <div className="text-center mb-8">
//         <span className="text-sm font-medium text-gray-600 tracking-wider uppercase">
//           WHY US
//         </span>
//       </div>
      
//       {/* Main Heading */}
//       <div className="text-center mb-16">
//         <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
//           Your go-to team for{' '}
//           <span className="text-blue-600 inline-block relative">
//             <span className="opacity-100 transition-opacity duration-500">
//               {adjectives[currentAdjective]}
//             </span>
//           </span>{' '}
//           software solutions.
//         </h1>
//       </div>
      
//       {/* Image Box - Only place where background appears */}
//       <div className="flex justify-center mb-16">
//         <div className="relative w-full max-w-4xl h-[400px]">
//           {/* Background Image Container */}
//           <div 
//             className="absolute inset-0 rounded-lg border-2 border-gray-200/50 overflow-hidden bg-[url('/images/AboutTD/journey2.jpg')] bg-cover bg-center bg-no-repeat bg-fixed"
//           ></div>
//         </div>
//       </div>
      
//       {/* Description Text */}
//       <div className="max-w-4xl mx-auto text-center">
//         <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
//           We thrive on understanding and fulfilling the unique needs of each client. At TAK Devs, we 
//           guarantee that every solution we deliver is tried-tested and client-centric. From initial 
//           concept to final deployment, we collaborate closely with our clients to surpass their 
//           expectations.
//         </p>
//       </div>
//     </div>
//   );
// };

// export default WhyUsSection;



import React, { useState, useEffect } from 'react';

const WhyUsSection = () => {
  const adjectives = [
    "Dynamic", "Impactful",
    "Influential", "Advanced", "Innovative", "Revolutionary"
  ];
  const [currentAdjective, setCurrentAdjective] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentAdjective((prev) => (prev + 1) % adjectives.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [adjectives.length]);

  return (
    <div className="container mx-auto px-6 py-20">
      {/* WHY US Header */}
      <div className="text-center mb-8 mx-auto max-w-2xl">
        <span className="text-sm font-medium text-gray-600 tracking-wider uppercase">
          WHY US
        </span>
      </div>
      
      {/* Main Heading */}
      <div className="text-center mb-16 mx-auto max-w-2xl">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
          Your go-to team for{' '}
          <span className="text-blue-600 inline-block relative">
            <span className="opacity-100 transition-opacity duration-500">
              {adjectives[currentAdjective]}
            </span>
          </span>{' '}
          software solutions.
        </h1>
      </div>
      
      {/* Image Box - made extremely wide */}
      <div className="flex justify-center mb-16">
        <div className="relative w-screen h-[400px] -mx-[10%]"> {/* Full viewport width with negative margins */}
          <div className="absolute inset-0 rounded-lg border-2 border-gray-200/50 overflow-hidden">
            <div 
              className="absolute inset-0 rounded-md overflow-hidden"
              style={{
                backgroundImage: "url('/images/AboutTD/journey1.jpg')",
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundAttachment: 'fixed',
                left: '-15%',    /* Extend further left */
                right: '-15%',   /* Extend further right */
                width: '130%'    /* Make even wider */
              }}
            ></div>
          </div>
        </div>
      </div>
      
      {/* Description Text */}
      <div className="mx-auto text-center max-w-2xl">
        <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
          We thrive on understanding and fulfilling the unique needs of each client. At TAK Devs, we 
          guarantee that every solution we deliver is tried-tested and client-centric. From initial 
          concept to final deployment, we collaborate closely with our clients to surpass their 
          expectations.
        </p>
      </div>
    </div>
  );
};

export default WhyUsSection;