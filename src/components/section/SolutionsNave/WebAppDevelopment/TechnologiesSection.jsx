

// 'use client'
// import React from 'react';
// import { 
//   Code2,
//   Globe,
//   Palette
// } from 'lucide-react';

// const TechnologiesSection = () => {
//   const technologies = [
//     {
//       name: 'React JS',
//       icon: Code2,
//       color: 'text-cyan-400'
//     },
//     {
//       name: 'Angular',
//       icon: Globe,
//       color: 'text-red-600'
//     },
//     {
//       name: 'Tailwind CSS',
//       icon: Palette,
//       color: 'text-cyan-500'
//     },
//     {
//       name: 'Bootstrap',
//       icon: 'B',
//       color: 'text-purple-600',
//       isText: true
//     },
//     {
//       name: 'Node JS',
//       icon: 'JS',
//       color: 'text-green-600',
//       isText: true
//     },
//     {
//       name: 'PHP',
//       icon: 'php',
//       color: 'text-indigo-600',
//       isText: true
//     },
//     {
//       name: 'Laravel',
//       icon: 'L',
//       color: 'text-red-500',
//       isText: true
//     },
//     {
//       name: '.NET',
//       icon: '.NET',
//       color: 'text-blue-600',
//       isText: true
//     }
//   ];

//   // Create decorative pattern elements
//   const decorativePattern = Array.from({ length: 50 }, (_, index) => ({
//     id: index,
//     x: Math.random() * 100,
//     y: Math.random() * 100,
//     size: Math.random() * 3 + 2,
//   }));

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-purple-100 via-blue-50 to-purple-200 py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
//       {/* Decorative Pattern Background */}
//       <div className="absolute inset-0 pointer-events-none opacity-30">
//         {decorativePattern.map((item) => (
//           <div
//             key={item.id}
//             className="absolute bg-purple-400 rounded-full"
//             style={{
//               left: `${item.x}%`,
//               top: `${item.y}%`,
//               width: `${item.size}px`,
//               height: `${item.size}px`,
//             }}
//           />
//         ))}
//       </div>

//       <div className="max-w-6xl mx-auto relative z-10">
//         {/* Header */}
//         <div className="text-center mb-16">
//           <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
//             The Technologies <span className="text-blue-600">TAK Devs</span>
//           </h1>
//           <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
//             uses for <span className="text-blue-600">Web Development</span>
//           </h2>
//         </div>

//         {/* Technologies Grid */}
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
//           {technologies.map((tech, index) => (
//             <div
//               key={index}
//               className="bg-white rounded-2xl p-8 md:p-12 shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col items-center justify-center min-h-[200px] md:min-h-[250px]"
//             >
//               {/* Icon */}
//               <div className="mb-6 flex items-center justify-center">
//                 {tech.isText ? (
//                   <div className={`text-4xl md:text-5xl font-bold ${tech.color} flex items-center justify-center w-16 h-16 md:w-20 md:h-20`}>
//                     {tech.icon === 'B' ? (
//                       <div className="bg-purple-600 text-white rounded-lg w-12 h-12 md:w-16 md:h-16 flex items-center justify-center text-2xl md:text-3xl font-bold">
//                         B
//                       </div>
//                     ) : tech.icon === 'JS' ? (
//                       <div className="bg-green-600 text-white rounded-lg w-12 h-12 md:w-16 md:h-16 flex items-center justify-center text-xl md:text-2xl font-bold">
//                         JS
//                       </div>
//                     ) : tech.icon === 'php' ? (
//                       <div className="bg-indigo-600 text-white rounded-full px-3 py-2 md:px-4 md:py-3 text-xl md:text-2xl font-bold">
//                         php
//                       </div>
//                     ) : tech.icon === 'L' ? (
//                       <div className="text-red-500 text-4xl md:text-5xl font-bold">
//                         🔴
//                       </div>
//                     ) : (
//                       <div className="bg-blue-600 text-white rounded-lg px-2 py-1 md:px-3 md:py-2 text-lg md:text-xl font-bold">
//                         .NET
//                       </div>
//                     )}
//                   </div>
//                 ) : (
//                   <tech.icon className={`w-12 h-12 md:w-16 md:h-16 ${tech.color}`} />
//                 )}
//               </div>
              
//               {/* Technology Name */}
//               <h3 className="text-lg md:text-xl font-semibold text-gray-900 text-center">
//                 {tech.name}
//               </h3>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default TechnologiesSection;








// 'use client'
// import React from 'react';
// import { 
//   Code2,
//   Globe,
//   Palette
// } from 'lucide-react';

// const TechnologiesSection = () => {
//   const technologies = [
//     {
//       name: 'React JS',
//       icon: Code2,
//       color: 'text-cyan-400'
//     },
//     {
//       name: 'Angular',
//       icon: Globe,
//       color: 'text-red-600'
//     },
//     {
//       name: 'Tailwind CSS',
//       icon: Palette,
//       color: 'text-cyan-500'
//     },
//     {
//       name: 'Bootstrap',
//       icon: 'B',
//       color: 'text-purple-600',
//       isText: true
//     },
//     {
//       name: 'Node JS',
//       icon: 'JS',
//       color: 'text-green-600',
//       isText: true
//     },
//     {
//       name: 'PHP',
//       icon: 'php',
//       color: 'text-indigo-600',
//       isText: true
//     },
//     {
//       name: 'Laravel',
//       icon: 'L',
//       color: 'text-red-500',
//       isText: true
//     },
//     {
//       name: '.NET',
//       icon: '.NET',
//       color: 'text-blue-600',
//       isText: true
//     }
//   ];

//   // Fixed decorative pattern with consistent values
//   const decorativePattern = [
//     { id: 1, x: 10, y: 15, size: 3 },
//     { id: 2, x: 25, y: 30, size: 4 },
//     { id: 3, x: 40, y: 20, size: 2.5 },
//     { id: 4, x: 60, y: 45, size: 3.5 },
//     { id: 5, x: 75, y: 35, size: 4 },
//     { id: 6, x: 85, y: 60, size: 3 },
//     { id: 7, x: 15, y: 70, size: 4.5 },
//     { id: 8, x: 30, y: 85, size: 3 },
//     { id: 9, x: 50, y: 75, size: 4 },
//     { id: 10, x: 70, y: 90, size: 3.5 }
//   ];

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-purple-100 via-blue-50 to-purple-200 py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
//       {/* Decorative Pattern Background */}
//       <div className="absolute inset-0 pointer-events-none opacity-30">
//         {decorativePattern.map((item) => (
//           <div
//             key={item.id}
//             className="absolute bg-purple-400 rounded-full"
//             style={{
//               left: `${item.x}%`,
//               top: `${item.y}%`,
//               width: `${item.size}px`,
//               height: `${item.size}px`,
//             }}
//           />
//         ))}
//       </div>

//       <div className="max-w-6xl mx-auto relative z-10">
//         {/* Header */}
//         <div className="text-center mb-16">
//           <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
//             The Technologies <span className="text-blue-600">TAK Devs</span>
//           </h1>
//           <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
//             uses for <span className="text-blue-600">Web Development</span>
//           </h2>
//         </div>

//         {/* Technologies Grid */}
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
//           {technologies.map((tech, index) => (
//             <div
//               key={index}
//               className="bg-white rounded-2xl p-8 md:p-12 shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col items-center justify-center min-h-[200px] md:min-h-[250px]"
//             >
//               {/* Icon */}
//               <div className="mb-6 flex items-center justify-center">
//                 {tech.isText ? (
//                   <div className={`text-4xl md:text-5xl font-bold ${tech.color} flex items-center justify-center w-16 h-16 md:w-20 md:h-20`}>
//                     {tech.icon === 'B' ? (
//                       <div className="bg-purple-600 text-white rounded-lg w-12 h-12 md:w-16 md:h-16 flex items-center justify-center text-2xl md:text-3xl font-bold">
//                         B
//                       </div>
//                     ) : tech.icon === 'JS' ? (
//                       <div className="bg-green-600 text-white rounded-lg w-12 h-12 md:w-16 md:h-16 flex items-center justify-center text-xl md:text-2xl font-bold">
//                         JS
//                       </div>
//                     ) : tech.icon === 'php' ? (
//                       <div className="bg-indigo-600 text-white rounded-full px-3 py-2 md:px-4 md:py-3 text-xl md:text-2xl font-bold">
//                         php
//                       </div>
//                     ) : tech.icon === 'L' ? (
//                       <div className="text-red-500 text-4xl md:text-5xl font-bold">
//                         🔴
//                       </div>
//                     ) : (
//                       <div className="bg-blue-600 text-white rounded-lg px-2 py-1 md:px-3 md:py-2 text-lg md:text-xl font-bold">
//                         .NET
//                       </div>
//                     )}
//                   </div>
//                 ) : (
//                   <tech.icon className={`w-12 h-12 md:w-16 md:h-16 ${tech.color}`} />
//                 )}
//               </div>
              
//               {/* Technology Name */}
//               <h3 className="text-lg md:text-xl font-semibold text-gray-900 text-center">
//                 {tech.name}
//               </h3>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default TechnologiesSection;











// 'use client'
// import React from 'react';
// import { 
//   Code2,
//   Globe,
//   Palette
// } from 'lucide-react';

// const TechnologiesSection = () => {
//   const technologies = [
//     {
//       name: 'React JS',
//       icon: Code2,
//       color: 'text-cyan-400'
//     },
//     {
//       name: 'Angular',
//       icon: Globe,
//       color: 'text-red-600'
//     },
//     {
//       name: 'Tailwind CSS',
//       icon: Palette,
//       color: 'text-cyan-500'
//     },
//     {
//       name: 'Bootstrap',
//       icon: 'B',
//       color: 'text-purple-600',
//       isText: true
//     },
//     {
//       name: 'Node JS',
//       icon: 'JS',
//       color: 'text-green-600',
//       isText: true
//     },
//     {
//       name: 'PHP',
//       icon: 'php',
//       color: 'text-indigo-600',
//       isText: true
//     },
//     {
//       name: 'Laravel',
//       icon: 'L',
//       color: 'text-red-500',
//       isText: true
//     },
//     {
//       name: '.NET',
//       icon: '.NET',
//       color: 'text-blue-600',
//       isText: true
//     }
//   ];

//   // Fixed decorative pattern with consistent values
//   const decorativePattern = [
//     { id: 1, x: 10, y: 15, size: 3 },
//     { id: 2, x: 25, y: 30, size: 4 },
//     { id: 3, x: 40, y: 20, size: 2.5 },
//     { id: 4, x: 60, y: 45, size: 3.5 },
//     { id: 5, x: 75, y: 35, size: 4 },
//     { id: 6, x: 85, y: 60, size: 3 },
//     { id: 7, x: 15, y: 70, size: 4.5 },
//     { id: 8, x: 30, y: 85, size: 3 },
//     { id: 9, x: 50, y: 75, size: 4 },
//     { id: 10, x: 70, y: 90, size: 3.5 }
//   ];

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-purple-100 via-blue-50 to-purple-200 py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
//       {/* Decorative Pattern Background */}
//       <div className="absolute inset-0 pointer-events-none opacity-30">
//         {decorativePattern.map((item) => (
//           <div
//             key={item.id}
//             className="absolute bg-purple-400 rounded-full"
//             style={{
//               left: `${item.x}%`,
//               top: `${item.y}%`,
//               width: `${item.size}px`,
//               height: `${item.size}px`,
//             }}
//           />
//         ))}
//       </div>

//       <div className="max-w-6xl mx-auto relative z-10">
//         {/* Header */}
//         <div className="text-center mb-12">
//           <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
//             The Technologies <span className="text-blue-600">TAK Devs</span>
//           </h1>
//           <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
//             uses for <span className="text-blue-600">Web Development</span>
//           </h2>
//         </div>

//         {/* Technologies Grid */}
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
//           {technologies.map((tech, index) => (
//             <div
//               key={index}
//               className="bg-white rounded-2xl p-8 md:p-12 shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col items-center justify-center min-h-[200px] md:min-h-[250px]"
//             >
//               {/* Icon */}
//               <div className="mb-6 flex items-center justify-center">
//                 {tech.isText ? (
//                   <div className={`text-4xl md:text-5xl font-bold ${tech.color} flex items-center justify-center w-16 h-16 md:w-20 md:h-20`}>
//                     {tech.icon === 'B' ? (
//                       <div className="bg-purple-600 text-white rounded-lg w-12 h-12 md:w-16 md:h-16 flex items-center justify-center text-2xl md:text-3xl font-bold">
//                         B
//                       </div>
//                     ) : tech.icon === 'JS' ? (
//                       <div className="bg-green-600 text-white rounded-lg w-12 h-12 md:w-16 md:h-16 flex items-center justify-center text-xl md:text-2xl font-bold">
//                         JS
//                       </div>
//                     ) : tech.icon === 'php' ? (
//                       <div className="bg-indigo-600 text-white rounded-full px-3 py-2 md:px-4 md:py-3 text-xl md:text-2xl font-bold">
//                         php
//                       </div>
//                     ) : tech.icon === 'L' ? (
//                       <div className="text-red-500 text-4xl md:text-5xl font-bold">
//                         🔴
//                       </div>
//                     ) : (
//                       <div className="bg-blue-600 text-white rounded-lg px-2 py-1 md:px-3 md:py-2 text-lg md:text-xl font-bold">
//                         .NET
//                       </div>
//                     )}
//                   </div>
//                 ) : (
//                   <tech.icon className={`w-12 h-12 md:w-16 md:h-16 ${tech.color}`} />
//                 )}
//               </div>
              
//               {/* Technology Name */}
//               <h3 className="text-lg md:text-xl font-semibold text-gray-900 text-center">
//                 {tech.name}
//               </h3>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default TechnologiesSection;











'use client'
import React from 'react';
import { 
  Code2,
  Globe,
  Palette
} from 'lucide-react';
import Image from 'next/image';

const TechnologiesSection = () => {
  const technologies = [
    {
      name: 'React JS',
      icon: Code2,
      color: 'text-cyan-400'
    },
    {
      name: 'Angular',
      icon: Globe,
      color: 'text-red-600'
    },
    {
      name: 'Tailwind CSS',
      icon: Palette,
      color: 'text-cyan-500'
    },
    {
      name: 'Bootstrap',
      icon: 'B',
      color: 'text-purple-600',
      isText: true
    },
    {
      name: 'Node JS',
      icon: 'JS',
      color: 'text-green-600',
      isText: true
    },
    {
      name: 'PHP',
      icon: 'php',
      color: 'text-indigo-600',
      isText: true
    },
    {
      name: 'Laravel',
      icon: 'L',
      color: 'text-red-500',
      isText: true
    },
    {
      name: '.NET',
      icon: '.NET',
      color: 'text-blue-600',
      isText: true
    }
  ];

  // Fixed decorative pattern with consistent values
  const decorativePattern = [
    { id: 1, x: 10, y: 15, size: 3 },
    { id: 2, x: 25, y: 30, size: 4 },
    { id: 3, x: 40, y: 20, size: 2.5 },
    { id: 4, x: 60, y: 45, size: 3.5 },
    { id: 5, x: 75, y: 35, size: 4 },
    { id: 6, x: 85, y: 60, size: 3 },
    { id: 7, x: 15, y: 70, size: 4.5 },
    { id: 8, x: 30, y: 85, size: 3 },
    { id: 9, x: 50, y: 75, size: 4 },
    { id: 10, x: 70, y: 90, size: 3.5 }
  ];

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/Solutions/solu1.jpg" // Replace with your image path
          alt="Technology background"
          layout="fill"
          objectFit="cover"
          className="opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-purple-100/80 via-blue-50/80 to-purple-200/80"></div>
      </div>

      {/* Decorative Pattern Background */}
      <div className="absolute inset-0 pointer-events-none opacity-30">
        {decorativePattern.map((item) => (
          <div
            key={item.id}
            className="absolute bg-purple-400 rounded-full"
            style={{
              left: `${item.x}%`,
              top: `${item.y}%`,
              width: `${item.size}px`,
              height: `${item.size}px`,
            }}
          />
        ))}
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            The Technologies <span className="text-blue-600">TAK Devs</span>
          </h1>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            uses for <span className="text-blue-600">Web Development</span>
          </h2>
        </div>

        {/* Technologies Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {technologies.map((tech, index) => (
            <div
              key={index}
              className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col items-center justify-center min-h-[200px] md:min-h-[250px]"
            >
              {/* Icon */}
              <div className="mb-6 flex items-center justify-center">
                {tech.isText ? (
                  <div className={`text-4xl md:text-5xl font-bold ${tech.color} flex items-center justify-center w-16 h-16 md:w-20 md:h-20`}>
                    {tech.icon === 'B' ? (
                      <div className="bg-purple-600 text-white rounded-lg w-12 h-12 md:w-16 md:h-16 flex items-center justify-center text-2xl md:text-3xl font-bold">
                        B
                      </div>
                    ) : tech.icon === 'JS' ? (
                      <div className="bg-green-600 text-white rounded-lg w-12 h-12 md:w-16 md:h-16 flex items-center justify-center text-xl md:text-2xl font-bold">
                        JS
                      </div>
                    ) : tech.icon === 'php' ? (
                      <div className="bg-indigo-600 text-white rounded-full px-3 py-2 md:px-4 md:py-3 text-xl md:text-2xl font-bold">
                        php
                      </div>
                    ) : tech.icon === 'L' ? (
                      <div className="text-red-500 text-4xl md:text-5xl font-bold">
                        🔴
                      </div>
                    ) : (
                      <div className="bg-blue-600 text-white rounded-lg px-2 py-1 md:px-3 md:py-2 text-lg md:text-xl font-bold">
                        .NET
                      </div>
                    )}
                  </div>
                ) : (
                  <tech.icon className={`w-12 h-12 md:w-16 md:h-16 ${tech.color}`} />
                )}
              </div>
              
              {/* Technology Name */}
              <h3 className="text-lg md:text-xl font-semibold text-gray-900 text-center">
                {tech.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TechnologiesSection;