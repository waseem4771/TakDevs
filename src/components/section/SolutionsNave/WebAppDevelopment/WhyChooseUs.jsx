// import React from 'react';

// const WhyChooseUs = () => {
//   const benefits = [
//     {
//       title: 'Tailored to Your Needs',
//       description: 'We understand that every business is unique. Our custom web development services are designed to address your specific requirements and challenges creating a perfect fit for your operations.'
//     },
//     {
//       title: 'Boosted Efficiency',
//       description: 'Our solutions streamline processes, automate tasks and eliminate inefficiencies, boosting productivity and reducing manual work.'
//     },
//     {
//       title: 'Scalability',
//       description: 'As your business grows, our web applications can easily adapt and scale to accommodate increased data, users and functionality.'
//     },
//     {
//       title: 'Seamless Integration',
//       description: 'Our web applications integrate seamlessly with your existing systems, optimizing data flow and reducing data silos.'
//     },
//     {
//       title: 'Cost Savings',
//       description: 'While the initial investment may be higher, our custom solutions often lead to long-term cost savings by reducing the need for multiple third-party applications and licenses.'
//     },
//     {
//       title: 'Competitive Advantage',
//       description: 'Our innovative solutions provide a competitive edge by enabling quicker responses to market changes and differentiation from competitors.'
//     },
//     {
//       title: 'Data Security',
//       description: 'We prioritize the security of your data, implementing robust measures to ensure your sensitive information is protected according to your organization\'s standards and compliance requirements.'
//     },
//     {
//       title: 'Ongoing Maintenance and Support',
//       description: 'We offer flexible maintenance and support options to ensure your web applications remain up-to-date and fully functional.'
//     }
//   ];

//   return (
//     <div className="min-h-screen bg-gray-50 py-8 md:py-16 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-7xl mx-auto">
//         {/* Mobile Header */}
//         <div className="block lg:hidden mb-8">
//           <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
//             Why Choose TAK Devs
//           </h1>
//           <p className="text-lg text-gray-600 mt-4">
//             Just as every restaurant has one signature dish, web app development is our speciality at TAK Devs.
//           </p>
//         </div>

//         <div className="flex flex-col lg:flex-row gap-6 md:gap-12">
//           {/* Left Side - Sticky Header (desktop only) */}
//           <div className="hidden lg:block lg:w-1/3 lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)]">
//             <h1 className="text-4xl md:text-5xl font-bold text-gray-900 sticky top-16 bg-gray-50">
//               Why Choose<br />TAK Devs
//             </h1>
//             <p className="text-xl text-gray-600 mt-6">
//               Just as every restaurant has one signature dish, web app development is our speciality at TAK Devs.
//             </p>
//           </div>

//           {/* Right Side - Scrollable Benefits */}
//           <div className="w-full lg:w-2/3 space-y-6 md:space-y-8">
//             {benefits.map((benefit, index) => (
//               <div 
//                 key={index} 
//                 className="group bg-white p-6 md:p-8 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300"
//               >
//                 <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-3 md:mb-4">
//                   {benefit.title}
//                 </h2>
//                 <p className="text-base md:text-lg text-gray-600 leading-relaxed">
//                   {benefit.description}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default WhyChooseUs;







'use client'

import React from 'react';

const WhyChooseUs = () => {
  const benefits = [
    {
      title: 'Tailored to Your Needs',
      description: 'We understand that every business is unique. Our custom web development services are designed to address your specific requirements and challenges creating a perfect fit for your operations.'
    },
    {
      title: 'Boosted Efficiency',
      description: 'Our solutions streamline processes, automate tasks and eliminate inefficiencies, boosting productivity and reducing manual work.'
    },
    {
      title: 'Scalability',
      description: 'As your business grows, our web applications can easily adapt and scale to accommodate increased data, users and functionality.'
    },
    {
      title: 'Seamless Integration',
      description: 'Our web applications integrate seamlessly with your existing systems, optimizing data flow and reducing data silos.'
    },
    {
      title: 'Cost Savings',
      description: 'While the initial investment may be higher, our custom solutions often lead to long-term cost savings by reducing the need for multiple third-party applications and licenses.'
    },
    {
      title: 'Competitive Advantage',
      description: 'Our innovative solutions provide a competitive edge by enabling quicker responses to market changes and differentiation from competitors.'
    },
    {
      title: 'Data Security',
      description: 'We prioritize the security of your data, implementing robust measures to ensure your sensitive information is protected according to your organization\'s standards and compliance requirements.'
    },
    {
      title: 'Ongoing Maintenance and Support',
      description: 'We offer flexible maintenance and support options to ensure your web applications remain up-to-date and fully functional.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8 md:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Mobile Header */}
        <div className="block lg:hidden mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
            Why Choose TAK Devs
          </h1>
          <p className="text-base text-gray-600 mt-3">
            Just as every restaurant has one signature dish, web app development is our speciality at TAK Devs.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6 md:gap-12">
          {/* Left Side - Sticky Header (desktop only) */}
          <div className="hidden lg:block lg:w-1/3 lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)]">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 sticky top-16 bg-gray-50">
              Why Choose<br />TAK Devs
            </h1>
            <p className="text-lg text-gray-600 mt-4">
              Just as every restaurant has one signature dish, web app development is our speciality at TAK Devs.
            </p>
          </div>

          {/* Right Side - Scrollable Benefits */}
          <div className="w-full lg:w-2/3 space-y-5 md:space-y-6">
            {benefits.map((benefit, index) => (
              <div 
                key={index} 
                className="group bg-white p-5 md:p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <h2 className="text-lg md:text-xl font-semibold text-gray-900 mb-2 md:mb-3">
                  {benefit.title}
                </h2>
                <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhyChooseUs;





