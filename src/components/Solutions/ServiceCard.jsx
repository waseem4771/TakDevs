// import React from 'react';

// const ServiceCard = ({ icon: Icon, title, description }) => {
//   return (
//     <div className="bg-white/90 backdrop-blur-sm rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border border-white/20">
//       <div className="mb-6">
//         <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
//           <Icon className="w-8 h-8 text-blue-600" />
//         </div>
//         <h3 className="text-xl font-bold text-gray-800 mb-3">{title}</h3>
//         <p className="text-gray-600 text-sm leading-relaxed mb-6">{description}</p>
//       </div>
//       <button className="text-blue-600 hover:text-blue-700 font-medium text-sm transition-colors duration-200">
//         Learn more
//       </button>
//     </div>
//   );
// };

// export default ServiceCard;






// 'use client';
// import React from 'react';

// const ServiceCard = ({ icon: IconComponent, title, description }) => {
//     return (
//       <div className="bg-white/90 backdrop-blur-sm rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border border-white/20">
//         <div className="mb-6">
//           <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-200 transition-colors duration-300">
//             <IconComponent className="w-8 h-8 text-blue-600 transition-all duration-500 group-hover:scale-125 group-hover:rotate-12 animate-pulse hover:animate-bounce" />
//           </div>
//           <h3 className="text-xl font-bold text-gray-800 mb-3">{title}</h3>
//           <p className="text-gray-600 text-sm leading-relaxed mb-6">{description}</p>
//         </div>
//         <button className="text-blue-600 hover:text-blue-700 font-medium text-sm transition-all duration-200 hover:translate-x-1 transform hover:scale-105">
//           Learn more
//         </button>
//       </div>
//     );
//   };
  
//   export default ServiceCard;






'use client';
import React from 'react';

const ServiceCard = ({ icon: IconComponent, title, description }) => {
    return (
      <div className="bg-white/90 backdrop-blur-sm rounded-xl p-6 md:p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border border-white/20 h-full">
        <div className="mb-6">
          <div className="w-12 h-12 md:w-16 md:h-16 flex items-center justify-center mb-4 group">
            <IconComponent className="w-6 h-6 md:w-8 md:h-8 text-blue-600 transition-all duration-500 hover:scale-125 hover:rotate-12 animate-pulse group-hover:animate-bounce" />
          </div>
          <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-3">{title}</h3>
          <p className="text-gray-600 text-sm leading-relaxed mb-4 md:mb-6">{description}</p>
        </div>
        <button className="text-blue-600 hover:text-blue-700 font-medium text-sm transition-all duration-200 hover:translate-x-1 transform hover:scale-105">
          Learn more
        </button>
      </div>
    );
  };
  
  export default ServiceCard;
