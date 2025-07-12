// 'use client'
// import React, { useState } from 'react';

// interface TeamMember {
//   id: string;
//   name: string;
//   position: string;
//   normalImage: string;
//   hoverImage: string;
// }

// const teamMembers: TeamMember[] = [
//   {
//     id: 'shaheryar',
//     name: 'Shaheryar Tariq Khan',
//     position: 'CEO & Co-Founder',
//     normalImage: '/images/AboutTD/fteam3.png', // Replace with your actual image path
//     hoverImage: '/images/AboutTD/fteam4.png', // Replace with your actual image path
//   },
//   {
//     id: 'salman',
//     name: 'Salman Tariq Khan',
//     position: 'CTO & Co-Founder',
//     normalImage: '/images/AboutTD/fteam1.png', // Replace with your actual image path
//     hoverImage: '/images/AboutTD/fteam2.png', // Replace with your actual image path
//   },
//   {
//     id: 'shakeel',
//     name: 'Shakeel Afzal Khan',
//     position: 'Head of HR & Admin',
//     normalImage: '/images/AboutTD/fteam5.png', // Replace with your actual image path
//     hoverImage: '/images/AboutTD/fteam6.png', // Replace with your actual image path
//   },
// ];

// const ExecutiveManagement = () => {
//   const [hoveredMember, setHoveredMember] = useState<string | null>(null);

//   return (
//     <div className="bg-gray-100 min-h-screen py-16 px-4">
//       <div className="max-w-6xl mx-auto">
//         {/* Header */}
//         <div className="text-center mb-16">
//           <h1 className="text-5xl font-bold text-blue-800 mb-4">
//             Executive Management
//           </h1>
//           <p className="text-blue-600 text-lg font-medium">
//             Explore our team
//           </p>
//         </div>

//         {/* Team Members Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
//           {teamMembers.map((member) => (
//             <div
//               key={member.id}
//               className="text-center group cursor-pointer"
//               onMouseEnter={() => setHoveredMember(member.id)}
//               onMouseLeave={() => setHoveredMember(null)}
//             >
//               {/* Photo Container */}
//               <div className="relative mb-6 overflow-hidden rounded-lg shadow-lg">
//                 <div className="aspect-square bg-gray-200">
//                   <img
//                     src={hoveredMember === member.id ? member.hoverImage : member.normalImage}
//                     alt={member.name}
//                     className="w-full h-full object-cover transition-all duration-300 ease-in-out transform group-hover:scale-105"
//                   />
//                 </div>
//               </div>

//               {/* Member Info */}
//               <div className="space-y-2">
//                 <h3 className="text-xl font-bold text-blue-800">
//                   {member.name}
//                 </h3>
//                 <p className="text-gray-700 font-medium">
//                   {member.position}
//                 </p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ExecutiveManagement;








// 'use client'
// import React, { useState } from 'react';

// const teamMembers = [
//   {
//     id: 'shaheryar',
//     name: 'Shaheryar Tariq Khan',
//     position: 'CEO & Co-Founder',
//     normalImage: '/images/AboutTD/fteam3.png',
//     hoverImage: '/images/AboutTD/fteam4.png',
//   },
//   {
//     id: 'salman',
//     name: 'Salman Tariq Khan',
//     position: 'CTO & Co-Founder',
//     normalImage: '/images/AboutTD/fteam1.png',
//     hoverImage: '/images/AboutTD/fteam2.png',
//   },
//   {
//     id: 'shakeel',
//     name: 'Shakeel Afzal Khan',
//     position: 'Head of HR & Admin',
//     normalImage: '/images/AboutTD/fteam5.png',
//     hoverImage: '/images/AboutTD/fteam6.png',
//   },
// ];

// const ExecutiveManagement = () => {
//   const [hoveredMember, setHoveredMember] = useState(null);

//   return (
//     <div className="bg-gray-100 min-h-screen py-16 px-4">
//       <div className="max-w-6xl mx-auto">
//         {/* Header */}
//         <div className="text-center mb-16">
//           <h1 className="text-5xl font-bold text-blue-800 mb-4">
//             Executive Management
//           </h1>
//           <p className="text-blue-600 text-lg font-medium">
//             Explore our team
//           </p>
//         </div>

//         {/* Team Members Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
//           {teamMembers.map((member) => (
//             <div
//               key={member.id}
//               className="text-center group cursor-pointer"
//               onMouseEnter={() => setHoveredMember(member.id)}
//               onMouseLeave={() => setHoveredMember(null)}
//             >
//               {/* Photo Container */}
//               <div className="relative mb-6 overflow-hidden rounded-lg shadow-lg">
//                 <div className="aspect-square bg-gray-200">
//                   <img
//                     src={hoveredMember === member.id ? member.hoverImage : member.normalImage}
//                     alt={member.name}
//                     className="w-full h-full object-cover transition-all duration-300 ease-in-out transform group-hover:scale-105"
//                   />
//                 </div>
//               </div>

//               {/* Member Info */}
//               <div className="space-y-2">
//                 <h3 className="text-xl font-bold text-blue-800">
//                   {member.name}
//                 </h3>
//                 <p className="text-gray-700 font-medium">
//                   {member.position}
//                 </p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ExecutiveManagement;













'use client'
import React, { useState } from 'react';

const teamMembers = [
  {
    id: 'shaheryar',
    name: 'Shaheryar Tariq Khan',
    position: 'CEO & Co-Founder',
    normalImage: '/images/AboutTD/fteam3.png',
    hoverImage: '/images/AboutTD/fteam4.png',
  },
  {
    id: 'salman',
    name: 'Salman Tariq Khan',
    position: 'CTO & Co-Founder',
    normalImage: '/images/AboutTD/fteam1.png',
    hoverImage: '/images/AboutTD/fteam2.png',
  },
  {
    id: 'shakeel',
    name: 'Shakeel Afzal Khan',
    position: 'Head of HR & Admin',
    normalImage: '/images/AboutTD/fteam5.png',
    hoverImage: '/images/AboutTD/fteam6.png',
  },
];

const ExecutiveManagement = () => {
  const [hoveredMember, setHoveredMember] = useState(null);

  return (
    <div className="py-8 px-4 sm:py-12 sm:px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-blue-800 mb-3 sm:mb-4">
            Executive Management
          </h1>
          <p className="text-blue-600 text-base sm:text-lg font-medium">
            Explore our team
          </p>
        </div>

        {/* Team Members Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="text-center group cursor-pointer"
              onMouseEnter={() => setHoveredMember(member.id)}
              onMouseLeave={() => setHoveredMember(null)}
            >
              {/* Photo Container */}
              <div className="relative mb-4 overflow-hidden rounded-lg shadow-lg">
                <div className="aspect-square bg-gray-200">
                  <img
                    src={hoveredMember === member.id ? member.hoverImage : member.normalImage}
                    alt={member.name}
                    className="w-full h-full object-cover transition-all duration-300 ease-in-out transform group-hover:scale-105"
                  />
                </div>
              </div>

              {/* Member Info */}
              <div className="space-y-1">
                <h3 className="text-xl font-bold text-blue-800">
                  {member.name}
                </h3>
                <p className="text-gray-700 font-medium">
                  {member.position}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExecutiveManagement;