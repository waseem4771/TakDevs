// import React from 'react';

// const StatsCard = () => {
//   return (
//     <div className="w-full bg-white py-6 px-12 rounded-lg shadow-sm border border-gray-100">
//       {/* Combined Row - Review Section + Stats */}
//       <div className="flex flex-wrap items-center justify-between gap-8">
//         {/* Clutch Review Section - Now in row with stats */}
//         <div className="min-w-[200px]">
//           <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">REVIEWED ON</p>
//           <div className="space-y-1">
//             <p className="text-base font-bold text-gray-900">Clutch</p>
//             <div className="flex items-center gap-1">
//               <div className="flex">
//                 {[...Array(5)].map((_, i) => (
//                   <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
//                     <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                   </svg>
//                 ))}
//               </div>
//               <span className="text-xs text-gray-500">5 REVIEWS</span>
//             </div>
//           </div>
//         </div>

//         {/* Stats Items */}
//         <div className="flex flex-1 flex-wrap justify-between items-center gap-6">
//           {/* Founded */}
//           <div className="text-center space-y-1 min-w-[140px]">
//             <p className="text-xl font-bold text-gray-900">2022</p>
//             <p className="text-xs text-gray-500">We are Founded</p>
//           </div>

//           {/* Clients */}
//           <div className="text-center space-y-1 min-w-[140px]">
//             <p className="text-xl font-bold text-gray-900">49 +</p>
//             <p className="text-xs text-gray-500">Clients Trust Us</p>
//           </div>

//           {/* Projects */}
//           <div className="text-center space-y-1 min-w-[140px]">
//             <p className="text-xl font-bold text-gray-900">93</p>
//             <p className="text-xs text-gray-500">Projects We Have Completed</p>
//           </div>

//           {/* Recognition */}
//           <div className="text-center space-y-1 min-w-[140px]">
//             <p className="text-xl font-bold text-gray-900">Recognized</p>
//             <p className="text-xs text-gray-500">Industry Leader</p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default StatsCard;










import React from 'react';

const StatsCard = () => {
  // Fix hydration by ensuring consistent rendering between server and client
  const stars = Array(5).fill(null);

  return (
    <div className="w-full bg-white pt-4 pb-6 px-4 sm:px-12 rounded-lg shadow-sm border border-gray-100">
      {/* Combined Row - Review Section + Stats */}
      <div className="flex flex-col sm:flex-row flex-wrap items-center justify-between gap-4 sm:gap-8">
        {/* Clutch Review Section - Now in row with stats */}
        <div className="min-w-[200px] w-full sm:w-auto">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">REVIEWED ON</p>
          <div className="space-y-1">
            <p className="text-base font-bold text-gray-900">Clutch</p>
            <div className="flex items-center gap-1">
              <div className="flex">
                {stars.map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-xs text-gray-500">5 REVIEWS</span>
            </div>
          </div>
        </div>

        {/* Stats Items */}
        <div className="flex flex-1 flex-wrap justify-center sm:justify-between items-center gap-4 sm:gap-6 w-full sm:w-auto">
          {/* Founded */}
          <div className="text-center space-y-1 min-w-[120px] sm:min-w-[140px]">
            <p className="text-lg sm:text-xl font-bold text-gray-900">2022</p>
            <p className="text-xs text-gray-500">We are Founded</p>
          </div>

          {/* Clients */}
          <div className="text-center space-y-1 min-w-[120px] sm:min-w-[140px]">
            <p className="text-lg sm:text-xl font-bold text-gray-900">49 +</p>
            <p className="text-xs text-gray-500">Clients Trust Us</p>
          </div>

          {/* Projects */}
          <div className="text-center space-y-1 min-w-[120px] sm:min-w-[140px]">
            <p className="text-lg sm:text-xl font-bold text-gray-900">93</p>
            <p className="text-xs text-gray-500">Projects We Have Completed</p>
          </div>

          {/* Recognition */}
          <div className="text-center space-y-1 min-w-[120px] sm:min-w-[140px]">
            <p className="text-lg sm:text-xl font-bold text-gray-900">Recognized</p>
            <p className="text-xs text-gray-500">Industry Leader</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsCard;




