// import React from 'react';

// const BeTakDev = () => {
//   return (
//     <div className="container mx-auto px-6 py-20">
//       {/* WHY US Header */}
//       <div className="text-center mb-8 mx-auto max-w-2xl">
//         <span className="text-sm font-medium text-gray-600 tracking-wider uppercase">
//           WHY US
//         </span>
//       </div>
      
//       {/* Main Heading */}
//       <div className="text-center mb-8 mx-auto max-w-2xl">
//         <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
//         Be a TAK Devs
//         </h1>
//       </div>
      
//       {/* Be a TAK Devs heading */}
//       <div className="text-center mb-4">
//         <h6 className="text-xl font-light text-gray-600">
//           Discover your potential with TAK Devs.
//         </h6>
//       </div>
      
//       {/* Skyblue Button */}
//       <div className="text-center mb-16">
//         <button className="bg-sky-500 hover:bg-sky-600 text-white font-medium py-3 px-8 rounded-lg transition-colors duration-300">
//           Explore Open Positions
//         </button>
//       </div>
      
//       {/* Image Box - made extremely wide */}
//       <div className="flex justify-center mb-16">
//         <div className="relative w-screen h-[400px] -mx-[10%]">
//           <div className="absolute inset-0 rounded-lg border-2 border-gray-200/50 overflow-hidden">
//             <div 
//               className="absolute inset-0 rounded-md overflow-hidden"
//               style={{
//                 backgroundImage: "url('/images/AboutTD/journey1.jpg')",
//                 backgroundSize: 'cover',
//                 backgroundPosition: 'center',
//                 backgroundAttachment: 'fixed',
//                 left: '-15%',
//                 right: '-15%',
//                 width: '130%'
//               }}
//             ></div>
//           </div>
//         </div>
//       </div>
      
//       {/* Description Text */}
//       <div className="mx-auto text-center max-w-2xl">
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

// export default BeTakDev;










// import React from 'react';

// const BeTakDev = () => {
//   return (
//     <div className="container mx-auto px-6 py-20 bg-gray-50"> {/* Added light gray background */}
//       {/* WHY US Header - made smaller */}
//       <div className="text-center mb-6 mx-auto max-w-2xl"> {/* Reduced margin-bottom */}
//         <span className="text-xs font-medium text-gray-500 tracking-wider uppercase"> {/* Smaller text */}
//           WHY US
//         </span>
//       </div>
      
//       {/* Main Heading - made slightly smaller */}
//       <div className="text-center mb-6 mx-auto max-w-2xl"> {/* Reduced margin-bottom */}
//         <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight"> {/* Reduced sizes */}
//           Be a TAK Devs
//         </h1>
//       </div>
      
//       {/* Subheading - made smaller */}
//       <div className="text-center mb-3"> {/* Reduced margin-bottom */}
//         <h6 className="text-lg font-light text-gray-500"> {/* Smaller and lighter text */}
//           Discover your potential with TAK Devs.
//         </h6>
//       </div>
      
//       {/* Skyblue Button - made slightly smaller */}
//       <div className="text-center mb-12"> {/* Reduced margin-bottom */}
//         <button className="bg-sky-500 hover:bg-sky-600 text-white font-medium py-2 px-6 rounded-lg transition-colors duration-300 text-sm"> {/* Smaller padding and text */}
//           Explore Open Positions
//         </button>
//       </div>
      
//       {/* Image Box (unchanged) */}
//       <div className="flex justify-center mb-16">
//         <div className="relative w-screen h-[400px] -mx-[10%]">
//           <div className="absolute inset-0 rounded-lg border-2 border-gray-200/50 overflow-hidden">
//             <div 
//               className="absolute inset-0 rounded-md overflow-hidden"
//               style={{
//                 backgroundImage: "url('/images/AboutTD/journey1.jpg')",
//                 backgroundSize: 'cover',
//                 backgroundPosition: 'center',
//                 backgroundAttachment: 'fixed',
//                 left: '-15%',
//                 right: '-15%',
//                 width: '130%'
//               }}
//             ></div>
//           </div>
//         </div>
//       </div>
      
//       {/* Description Text (unchanged) */}
//       <div className="mx-auto text-center max-w-2xl">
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

// export default BeTakDev;











import React from 'react';

const BeTakDev = () => {
  return (
    <div className="container mx-auto px-6 py-20"> {/* Removed bg-gray-50 */}
      {/* WHY US Header */}
      <div className="text-center mb-6 mx-auto max-w-2xl">
        <span className="text-xs font-medium text-gray-500 tracking-wider uppercase">
          WHY US
        </span>
      </div>
      
      {/* Main Heading */}
      <div className="text-center mb-6 mx-auto max-w-2xl">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
          Be a TAK Devs
        </h1>
      </div>
      
      {/* Subheading */}
      <div className="text-center mb-3">
        <h6 className="text-lg font-light text-gray-500">
          Discover your potential with TAK Devs.
        </h6>
      </div>
      
      {/* Skyblue Button */}
      <div className="text-center mb-12">
        <button className="bg-sky-500 hover:bg-sky-600 text-white font-medium py-2 px-6 rounded-lg transition-colors duration-300 text-sm">
          Explore Open Positions
        </button>
      </div>
      
      {/* Image Box */}
      <div className="flex justify-center mb-16">
        <div className="relative w-screen h-[400px] -mx-[10%]">
          <div className="absolute inset-0 rounded-lg border-2 border-gray-200/50 overflow-hidden">
            <div 
              className="absolute inset-0 rounded-md overflow-hidden"
              style={{
                backgroundImage: "url('/images/AboutTD/team1.jpg')",
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundAttachment: 'fixed',
                left: '-15%',
                right: '-15%',
                width: '130%'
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

export default BeTakDev;