// 'use client'
// import React from 'react';
// import { Check } from 'lucide-react';
// import ContactForm from './ContactForm';

// const ContactSection = () => {
//   const benefits = [
//     { text: 'Client-oriented' },
//     { text: 'Results-driven' },
//     { text: 'Independent' },
//     { text: 'Problem-solving' },
//     { text: 'Competent' },
//     { text: 'Transparent' }
//   ];

//   const processSteps = [
//     {
//       number: '1',
//       title: 'We Schedule a call at your convenience'
//     },
//     {
//       number: '2', 
//       title: 'We do a discovery and consulting meeting'
//     },
//     {
//       number: '3',
//       title: 'We prepare a proposal'
//     }
//   ];

//   return (
//     <section className="relative min-h-screen">
//       {/* Header with black background */}
//       <div className="bg-black text-white py-3 px-4">
//         <p className="text-sm font-medium">CONTACT US</p>
//       </div>

//       {/* Main content with background image */}
//       <div 
//         className="relative min-h-screen"
//         style={{
//           backgroundImage: `url('https://images.unsplash.com/photo-1470813740244-df37b8c1edcb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')`,
//           backgroundSize: 'cover',
//           backgroundPosition: 'center',
//           backgroundRepeat: 'no-repeat'
//         }}
//       >
//         {/* Overlay for better text readability */}
//         <div className="absolute inset-0 bg-black bg-opacity-30"></div>
        
//         <div className="relative z-10">
//           {/* Black header section */}
//           <div className="bg-black text-white py-12">
//             <div className="container mx-auto px-4">
//               <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
//                 Partner with us to<br />
//                 Rise Above the Rest
//               </h1>
//             </div>
//           </div>

//           {/* Main content area */}
//           <div className="container mx-auto px-4 py-8 lg:py-16">
//             <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-start">
              
//               {/* Left Content */}
//               <div className="text-white space-y-8">
//                 <div>
//                   <p className="text-lg md:text-xl text-white mb-8">
//                     We're happy to answer any questions you may have and help you determine which of our services best fit your needs.
//                   </p>

//                   <div className="mb-8">
//                     <p className="text-xl font-semibold">
//                       Call us at: <span className="text-blue-300">+92 300 421 2395</span>
//                     </p>
//                   </div>
//                 </div>

//                 {/* Benefits */}
//                 <div>
//                   <h3 className="text-2xl font-bold mb-6">Your benefits:</h3>
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                     {benefits.map((benefit, index) => (
//                       <div key={index} className="flex items-center space-x-3">
//                         <div className="flex-shrink-0 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
//                           <Check className="w-4 h-4 text-white" />
//                         </div>
//                         <span className="text-lg">{benefit.text}</span>
//                       </div>
//                     ))}
//                   </div>
//                 </div>

//                 {/* What happens next */}
//                 <div>
//                   <h3 className="text-2xl font-bold mb-6">What happens next?</h3>
//                   <div className="space-y-6">
//                     {processSteps.map((step, index) => (
//                       <div key={index} className="flex items-start space-x-4">
//                         <div className="flex-shrink-0 w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
//                           <span className="text-xl font-bold text-white">{step.number}</span>
//                         </div>
//                         <div className="pt-2">
//                           <p className="text-lg">{step.title}</p>
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               </div>

//               {/* Right Form */}
//               <ContactForm/>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ContactSection;







"use client"

import { Check } from "lucide-react"
import ContactForm from "./ContactForm"

const ContactSection = () => {
  const benefits = [
    { text: "Client-oriented" },
    { text: "Results-driven" },
    { text: "Independent" },
    { text: "Problem-solving" },
    { text: "Competent" },
    { text: "Transparent" },
  ]

  const processSteps = [
    {
      number: "1",
      title: "We Schedule a call at your convenience",
    },
    {
      number: "2",
      title: "We do a discovery and consulting meeting",
    },
    {
      number: "3",
      title: "We prepare a proposal",
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Complete Layout - One continuous design */}
      <div className="flex flex-col lg:grid lg:grid-cols-2 min-h-screen">
        {/* Left Column */}
        <div className="flex flex-col">
          {/* Top Left - Black section with heading */}
          <div className="bg-gray-800 flex-1 flex flex-col">
            {/* Header */}
            <div className="bg-gray-900 py-3 px-6">
              <p className="text-sm font-medium tracking-wider text-white">CONTACT US</p>
            </div>

            {/* Heading */}
            <div className="flex-1 flex items-center px-4 sm:px-6 py-8 sm:py-12">
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight text-white">
                Partner with us to
                <br />
                Rise Above the Rest
              </h1>
            </div>
          </div>

          {/* Bottom Left - Light section with content */}
          <div
            className="bg-gray-100 flex-1 px-4 sm:px-6 py-8 sm:py-16 relative"
            style={{
              backgroundImage: `url('/images/Awards/award4.jpeg')`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
          >
            {/* Overlay for better text readability */}
            <div className="absolute inset-0 bg-white bg-opacity-80"></div>

            <div className="relative z-10 text-gray-800 space-y-8 max-w-lg">
              {/* Description */}
              <div>
                <p className="text-base sm:text-lg text-gray-700 mb-6 sm:mb-8">
                  We're happy to answer any questions you may have and help you determine which of our services best fit
                  your needs.
                </p>
                <p className="text-lg sm:text-xl font-semibold text-gray-800">
                  Call us at: <span className="text-blue-600">+92 300 421 2395</span>
                </p>
              </div>

              {/* Benefits */}
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4 sm:mb-6">Your benefits:</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className="flex-shrink-0 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-base font-medium text-gray-800">{benefit.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* What happens next */}
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4 sm:mb-6">What happens next?</h3>
                <div className="space-y-6">
                  {processSteps.map((step, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-lg font-bold text-white">{step.number}</span>
                      </div>
                      <p className="text-base font-medium text-gray-800 pt-2">{step.title}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Complete Form */}
        <div
          className="bg-gray-100 flex items-center justify-center p-4 sm:p-6 relative"
          style={{
            backgroundImage: `url('/images/Awards/award6.jpeg')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          {/* Overlay for better form visibility */}
          <div className="absolute inset-0 bg-white bg-opacity-80"></div>

          <div className="relative z-10">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContactSection
