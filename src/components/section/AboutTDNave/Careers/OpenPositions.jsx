// import React from 'react';

// export default function OpenPositions() {
//   return (
//     <div className="min-h-screen bg-white p-6">
//       <h1 className="text-4xl font-bold text-gray-800 mb-4">Open Positions</h1>
//       <p className="text-gray-600 mb-6">
//         Join us to experience a supportive environment where your contributions are valued and your career can flourish. Be part of a team that puts its people first.
//       </p>
//       <div className="space-y-6">
//         <div className="bg-white rounded-lg shadow-md p-4 relative">
//           <div className="absolute top-0 left-0 transform -translate-y-1/2">
//             <span className="bg-blue-600 text-white text-xs font-semibold px-2 py-1 rounded-full rotate-45 transform translate-x-4 -translate-y-2">Full Time | Remote</span>
//           </div>
//           <div className="ml-12">
//             <h2 className="text-xl font-semibold text-gray-800">Front-End Developer</h2>
//             <p className="text-gray-600">
//               In this role you will be responsible for developing and maintaining user interfaces for web applications using HTML, CSS, and JavaScript frameworks.
//             </p>
//           </div>
//           <button className="bg-blue-600 text-white px-4 py-2 rounded absolute top-4 right-4">Apply Now</button>
//         </div>
//         <div className="bg-white rounded-lg shadow-md p-4 relative">
//           <div className="absolute top-0 left-0 transform -translate-y-1/2">
//             <span className="bg-blue-600 text-white text-xs font-semibold px-2 py-1 rounded-full rotate-45 transform translate-x-4 -translate-y-2">Full Time | On-site</span>
//           </div>
//           <div className="ml-12">
//             <h2 className="text-xl font-semibold text-gray-800">Senior Software Engineer</h2>
//             <p className="text-gray-600">
//               Seeking a Senior Software Engineer to join our dynamic team who will be responsible for integrating complex software systems & ensuring seamless functionality.
//             </p>
//           </div>
//           <button className="bg-blue-600 text-white px-4 py-2 rounded absolute top-4 right-4">Apply Now</button>
//         </div>
//       </div>
//     </div>
//   );
// }









// import React from 'react';

// // Job Tag Component
// const JobTag = ({ type, location }) => (
//   // Is div mein ab 'job-tag-arrow' class hai jo neeche style tag mein define hai.
//   <div className="absolute top-0 left-0 transform -translate-y-1/2 z-10">
//     <div className="relative bg-indigo-700 text-white flex items-center text-sm font-semibold py-2.5 pl-4 pr-6 rounded-r-md job-tag-arrow">
//       <span className="w-2 h-2 bg-white rounded-full mr-2"></span>
//       {type} | {location}
//     </div>
//   </div>
// );

// // Job Card Component
// const JobCard = ({ title, description, type, location }) => {
//   return (
//     <div className="relative bg-white rounded-2xl p-8 pt-14 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.08)]">
//       <JobTag type={type} location={location} />
//       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
//         <div className='flex-grow'>
//           <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
//           <p className="text-gray-600 mt-2 max-w-xl">
//             {description}
//           </p>
//         </div>
//         <div className="flex-shrink-0 mt-4 md:mt-0">
//           <button className="bg-indigo-600 text-white font-bold px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors duration-300 whitespace-nowrap">
//             Apply Now
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// // Main Page Component
// export default function OpenPositions() {
//   const jobs = [
//     {
//       title: 'Front-End Developer',
//       description: 'In this role you will be responsible for developing and maintaining user interfaces for web applications using HTML, CSS, and JavaScript frameworks.',
//       type: 'Full Time',
//       location: 'Remote',
//     },
//     {
//       title: 'Senior Software Engineer',
//       description: 'Seeking a Senior Software Engineer to join our dynamic team who will be responsible for integrating complex software systems & ensuring seamless functionality.',
//       type: 'Full Time',
//       location: 'On-site',
//     }
//   ];

//   return (
//     // <> Fragment ka istemal kiya hai taake style tag aur main div ko wrap kar sakein
//     <>
//       {/* === CHANGE: CSS ko ab isi file mein <style> tag ke zariye daal diya gaya hai === */}
//       <style>
//         {`
//           .job-tag-arrow::after {
//             content: '';
//             position: absolute;
//             top: 0;
//             right: -14px;
//             width: 0;
//             height: 0;
//             border-top: 19px solid transparent;
//             border-bottom: 19px solid transparent;
//             border-left: 14px solid #4338ca;
//           }
//         `}
//       </style>

//       <div className="min-h-screen bg-gray-50">
//         <div className="container mx-auto px-4 py-16 sm:py-24">
          
//           {/* === CHANGE: Header Section ko wapas left-aligned kar diya gaya hai === */}
//           <div className="max-w-5xl mx-auto text-left mb-16">
//             <h1 className="text-4xl md:text-5xl font-extrabold text-[#1e2958] mb-4">
//               Open Positions
//             </h1>
//             <p className="text-lg text-gray-600">
//               Join us to experience a supportive environment where your contributions are valued and your career can flourish. Be part of a team that puts its people first.
//             </p>
//           </div>

//           <div className="max-w-5xl mx-auto space-y-12">
//             {jobs.map((job, index) => (
//               <JobCard
//                 key={index}
//                 title={job.title}
//                 description={job.description}
//                 type={job.type}
//                 location={job.location}
//               />
//             ))}
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }







import React from 'react';

// Job Tag Component with arrow styling
const JobTag = ({ type, location }) => (
  <div className="absolute top-0 left-0 transform -translate-y-1/2 z-10">
    <div className="relative bg-indigo-700 text-white flex items-center text-xs sm:text-sm font-semibold py-2 sm:py-2.5 pl-3 sm:pl-4 pr-5 sm:pr-6 rounded-r-md">
      <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white rounded-full mr-1.5 sm:mr-2"></span>
      {type} | {location}
      <div className="absolute top-0 right-[-12px] sm:right-[-14px] w-0 h-0 border-t-[16px] sm:border-t-[19px] border-t-transparent border-b-[16px] sm:border-b-[19px] border-b-transparent border-l-[12px] sm:border-l-[14px] border-l-indigo-800"></div>
    </div>
  </div>
);

// Job Card Component
const JobCard = ({ title, description, type, location }) => {
  return (
    <div className="relative bg-white rounded-xl sm:rounded-2xl p-5 sm:p-8 pt-12 sm:pt-14 shadow-[0_5px_20px_-10px_rgba(0,0,0,0.08)] sm:shadow-[0_10px_40px_-15px_rgba(0,0,0,0.08)]">
      <JobTag type={type} location={location} />
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 sm:gap-6">
        <div className='flex-grow'>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900">{title}</h2>
          <p className="text-sm sm:text-base text-gray-600 mt-1 sm:mt-2 max-w-xl">
            {description}
          </p>
        </div>
        <div className="flex-shrink-0 mt-3 sm:mt-4 md:mt-0 w-full sm:w-auto">
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-4 py-2 sm:px-6 sm:py-3 rounded-lg transition-colors duration-300 whitespace-nowrap w-full sm:w-auto text-sm sm:text-base">
            Apply Now
          </button>
        </div>
      </div>
    </div>
  );
};

// Main Page Component
export default function OpenPositions() {
  const jobs = [
    {
      title: 'Front-End Developer',
      description: 'In this role you will be responsible for developing and maintaining user interfaces for web applications using HTML, CSS, and JavaScript frameworks.',
      type: 'Full Time',
      location: 'Remote',
    },
    {
      title: 'Senior Software Engineer',
      description: 'Seeking a Senior Software Engineer to join our dynamic team who will be responsible for integrating complex software systems & ensuring seamless functionality.',
      type: 'Full Time',
      location: 'On-site',
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Expanded container with negative margins */}
      <div className="mx-[-4vw] sm:mx-[-5vw] md:mx-[-8vw] lg:mx-[-10vw] xl:mx-[-12vw] 2xl:mx-[-14vw]">
        <div className="container mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-20 lg:py-24">
          {/* Header Section */}
          <div className="max-w-5xl mx-auto text-left mb-12 sm:mb-16">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-3 sm:mb-4">
              Open Positions
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-gray-600">
              Join us to experience a supportive environment where your contributions are valued and your career can flourish. Be part of a team that puts its people first.
            </p>
          </div>

          {/* Job Listings */}
          <div className="max-w-5xl mx-auto space-y-8 sm:space-y-10 md:space-y-12">
            {jobs.map((job, index) => (
              <JobCard
                key={index}
                title={job.title}
                description={job.description}
                type={job.type}
                location={job.location}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}