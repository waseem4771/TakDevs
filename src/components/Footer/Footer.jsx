



// import { Send } from "lucide-react";
// import Image from "next/image";

// const Footer = () => {
//   const solutions = [
//     "Web App Development",
//     "Mobile App Development", 
//     "Cloud & DevOps",
//     "UI/UX Design",
//     "QA & Software Testing Services"
//   ];

//   const company = [
//     "About us",
//     "Why us", 
//     "Team",
//     "Careers",
//     "Reviews & Awards",
//     "Blog",
//     "Case studies",
//     "FAQ"
//   ];

//   // Decorative circles positions
//   const circles = [
//     { size: "w-4 h-4", position: "top-8 right-20" },
//     { size: "w-6 h-6", position: "top-16 right-40" },
//     { size: "w-3 h-3", position: "top-24 right-60" },
//     { size: "w-5 h-5", position: "top-32 right-80" },
//     { size: "w-8 h-8", position: "top-40 right-32" },
//     { size: "w-4 h-4", position: "top-48 right-64" },
//     { size: "w-6 h-6", position: "top-56 right-16" },
//     { size: "w-3 h-3", position: "top-64 right-48" },
//     { size: "w-5 h-5", position: "top-72 right-28" },
//     { size: "w-4 h-4", position: "top-80 right-56" },
//     { size: "w-7 h-7", position: "top-20 left-96" },
//     { size: "w-5 h-5", position: "top-36 left-80" },
//     { size: "w-3 h-3", position: "top-52 left-72" },
//     { size: "w-6 h-6", position: "top-68 left-88" },
//     { size: "w-4 h-4", position: "bottom-20 right-20" },
//     { size: "w-8 h-8", position: "bottom-32 right-44" },
//     { size: "w-3 h-3", position: "bottom-44 right-68" },
//     { size: "w-5 h-5", position: "bottom-56 right-24" }
//   ];

//   return (
//     <footer className="relative bg-gray-900 text-white py-20 px-6 overflow-hidden min-h-screen">
//       {/* Decorative circles */}
//       {circles.map((circle, index) => (
//         <div
//           key={index}
//           className={`absolute ${circle.size} ${circle.position} bg-white rounded-full opacity-80`}
//         />
//       ))}

//       <div className="max-w-7xl mx-auto relative z-10">
//         <div className="grid lg:grid-cols-2 gap-16">
//           {/* Left side - Navigation and Form */}
//           <div className="space-y-12">
//             {/* Navigation Links */}
//             <div className="grid md:grid-cols-2 gap-12">
//               {/* Solutions Column */}
//               <div className="space-y-6">
//                 <h3 className="text-2xl font-bold text-white">Solutions</h3>
//                 <ul className="space-y-4">
//                   {solutions.map((item, index) => (
//                     <li key={index}>
//                       <a 
//                         href="#" 
//                         className="text-gray-300 hover:text-white transition-colors text-base"
//                       >
//                         {item}
//                       </a>
//                     </li>
//                   ))}
//                 </ul>
//               </div>

//               {/* Company Column */}
//               <div className="space-y-6">
//                 <h3 className="text-2xl font-bold text-white">Company</h3>
//                 <ul className="space-y-4">
//                   {company.map((item, index) => (
//                     <li key={index}>
//                       <a 
//                         href="#" 
//                         className="text-gray-300 hover:text-white transition-colors text-base"
//                       >
//                         {item}
//                       </a>
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             </div>

//             {/* Email Signup Form */}
//             <div className="space-y-6 max-w-md">
//               <div className="relative">
//                 <input
//                   type="email"
//                   placeholder="Don't miss out updates"
//                   className="w-full bg-transparent border border-gray-600 text-white placeholder:text-gray-400 px-4 py-3 text-base rounded-md"
//                 />
//               </div>
              
//               <div className="flex items-start space-x-3">
//                 <input
//                   type="checkbox"
//                   id="privacy" 
//                   className="mt-1 w-4 h-4 border-gray-600 rounded focus:ring-white focus:ring-offset-gray-900"
//                 />
//                 <label 
//                   htmlFor="privacy" 
//                   className="text-sm text-gray-400 leading-relaxed"
//                 >
//                   I agree to the Privacy Policy and give my permission to process my personal data for the purposes specified in the Privacy Policy.
//                 </label>
//               </div>

//               <button className="flex items-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-medium">
//                 Send
//                 <Send className="w-4 h-4 ml-2" />
//               </button>
//             </div>
//           </div>

//           {/* Right side - Logo and CTA */}
//           <div className="flex flex-col items-center justify-center space-y-8">
//             {/* TAK DEVS Logo - Replaced with Image */}
//             <div className="text-center">
//               <div className="w-48 h-32 border-4 border-white rounded-lg flex items-center justify-center bg-transparent">
//                 {/* Replace this with your actual image path */}
//                 <Image 
//                   src="/images/Logo/footer1.png" 
//                   alt="TAK DEVS Logo"
//                   width={192}
//                   height={128}
//                   className="object-contain p-2"
//                 />
//               </div>
//             </div>

//             {/* Schedule Consultation Button */}
//             <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-md font-medium text-lg">
//               Schedule Consultation
//             </button>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;














"use client"

import { Send } from "lucide-react"

const Footer = () => {
  const solutions = [
    "Web App Development",
    "Mobile App Development",
    "Cloud & DevOps",
    "UI/UX Design",
    "QA & Software Testing Services",
  ]

  const company = ["About us", "Why us", "Team", "Careers", "Reviews & Awards", "Blog", "Case studies", "FAQ"]

  // Animated circles spread around the image area and below the button
  const imageCircles = [
    // Top area dots - well above the image, more spread
    { size: "w-3 h-3", position: "top-0 left-8", delay: "0s" },
    { size: "w-4 h-4", position: "top-0 left-24", delay: "0.5s" },
    { size: "w-3 h-3", position: "top-0 left-40", delay: "1s" },
    { size: "w-4 h-4", position: "top-0 right-40", delay: "1.5s" },
    { size: "w-3 h-3", position: "top-0 right-24", delay: "2s" },
    { size: "w-4 h-4", position: "top-0 right-8", delay: "2.5s" },

    // Upper side dots - beside but above image level, more spread
    { size: "w-2 h-2", position: "top-8 left-0", delay: "3s" },
    { size: "w-5 h-5", position: "top-8 left-16", delay: "3.5s" },
    { size: "w-6 h-6", position: "top-8 left-32", delay: "4s" },
    { size: "w-6 h-6", position: "top-8 right-32", delay: "4.5s" },
    { size: "w-5 h-5", position: "top-8 right-16", delay: "5s" },
    { size: "w-2 h-2", position: "top-8 right-0", delay: "5.5s" },

    // Middle level dots - at image level but far to sides
    { size: "w-3 h-3", position: "top-20 left-2", delay: "6s" },
    { size: "w-4 h-4", position: "top-20 left-12", delay: "6.5s" },
    { size: "w-4 h-4", position: "top-20 right-12", delay: "7s" },
    { size: "w-3 h-3", position: "top-20 right-2", delay: "7.5s" },

    { size: "w-5 h-5", position: "top-32 left-4", delay: "8s" },
    { size: "w-5 h-5", position: "top-32 right-4", delay: "8.5s" },

    // Lower side dots - beside but below image level
    { size: "w-2 h-2", position: "top-44 left-0", delay: "9s" },
    { size: "w-4 h-4", position: "top-44 left-16", delay: "9.5s" },
    { size: "w-4 h-4", position: "top-44 right-16", delay: "10s" },
    { size: "w-2 h-2", position: "top-44 right-0", delay: "10.5s" },

    // Around button area - below the button
    { size: "w-3 h-3", position: "bottom-16 left-8", delay: "11s" },
    { size: "w-4 h-4", position: "bottom-16 left-24", delay: "11.5s" },
    { size: "w-3 h-3", position: "bottom-16 right-24", delay: "12s" },
    { size: "w-4 h-4", position: "bottom-16 right-8", delay: "12.5s" },

    // Bottom area dots - well below the button
    { size: "w-2 h-2", position: "bottom-8 left-4", delay: "13s" },
    { size: "w-5 h-5", position: "bottom-8 left-20", delay: "13.5s" },
    { size: "w-6 h-6", position: "bottom-8 left-36", delay: "14s" },
    { size: "w-6 h-6", position: "bottom-8 right-36", delay: "14.5s" },
    { size: "w-5 h-5", position: "bottom-8 right-20", delay: "15s" },
    { size: "w-2 h-2", position: "bottom-8 right-4", delay: "15.5s" },

    // Very bottom dots
    { size: "w-3 h-3", position: "bottom-0 left-12", delay: "16s" },
    { size: "w-4 h-4", position: "bottom-0 left-28", delay: "16.5s" },
    { size: "w-3 h-3", position: "bottom-0 right-28", delay: "17s" },
    { size: "w-4 h-4", position: "bottom-0 right-12", delay: "17.5s" },
  ]

  return (
    <footer className="relative bg-gray-900 text-white py-12 md:py-20 px-4 md:px-6 overflow-hidden min-h-screen">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-16">
          {/* Left side - Navigation and Form */}
          <div className="space-y-8 md:space-y-12">
            {/* Navigation Links */}
            <div className="grid sm:grid-cols-2 gap-6 md:gap-12">
              {/* Solutions Column */}
              <div className="space-y-4 md:space-y-6">
                <h3 className="text-xl md:text-2xl font-bold text-white">Solutions</h3>
                <ul className="space-y-3 md:space-y-4">
                  {solutions.map((item, index) => (
                    <li key={index}>
                      <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm md:text-base">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Company Column */}
              <div className="space-y-4 md:space-y-6">
                <h3 className="text-xl md:text-2xl font-bold text-white">Company</h3>
                <ul className="space-y-3 md:space-y-4">
                  {company.map((item, index) => (
                    <li key={index}>
                      <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm md:text-base">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Email Signup Form */}
            <div className="space-y-4 md:space-y-6 max-w-md">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Don't miss out updates"
                  className="w-full bg-transparent border border-gray-600 text-white placeholder:text-gray-400 px-3 md:px-4 py-2 md:py-3 text-sm md:text-base rounded-md focus:border-white focus:outline-none"
                />
              </div>

              <div className="flex items-start space-x-3">
                <input
                  type="checkbox"
                  id="privacy"
                  className="mt-1 w-4 h-4 border-gray-600 rounded focus:ring-white focus:ring-offset-gray-900 flex-shrink-0"
                />
                <label htmlFor="privacy" className="text-xs sm:text-sm md:text-sm text-gray-400 leading-relaxed">
                  <span className="block sm:inline">I agree to the </span>
                  <a href="#" className="text-gray-300 hover:text-white underline">
                    Privacy Policy
                  </a>
                  <span className="block sm:inline"> and give my permission to process my personal data</span>
                  <span className="block sm:inline"> for the purposes specified in the Privacy Policy.</span>
                </label>
              </div>
              <button className="flex items-center bg-blue-600 hover:bg-blue-700 text-white px-4 md:px-6 py-2 md:py-3 rounded-md font-medium text-sm md:text-base transition-colors">
                Send
                <Send className="w-3 h-3 md:w-4 md:h-4 ml-2" />
              </button>
            </div>
          </div>

          {/* Right side - Logo and CTA */}
          <div className="flex flex-col items-center justify-center space-y-6 md:space-y-8 mt-8 lg:mt-0">
            {/* TAK DEVS Logo with animated dots around it and below button */}
            <div className="relative text-center w-80 md:w-96 h-64 md:h-80">
              {/* Logo Container - positioned higher to make room for dots below button */}
              <div className="absolute top-8 md:top-12 left-1/2 transform -translate-x-1/2 w-40 h-24 md:w-48 md:h-32 border-4 border-white rounded-lg flex items-center justify-center bg-transparent overflow-hidden">
                <img src="/images/Logo/footer1.png" alt="TAK DEVS Logo" className="object-contain w-full h-full p-2" />
              </div>

              {/* Schedule Consultation Button - positioned within the dot container */}
              <div className="absolute top-44 md:top-56 left-1/2 transform -translate-x-1/2">
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 md:px-6 py-2 md:py-3 rounded-md font-medium text-sm md:text-base transition-colors whitespace-nowrap">
                  Schedule Consultation
                </button>
              </div>

              {/* Animated circles spread around the image and below button */}
              {imageCircles.map((circle, index) => (
                <div
                  key={index}
                  className={`absolute ${circle.size} ${circle.position} bg-white rounded-full opacity-80 hidden md:block`}
                  style={{
                    animation: `floatUp 3s ease-in-out infinite`,
                    animationDelay: circle.delay,
                  }}
                />
              ))}

              {/* Mobile dots - including dots below button */}
              <div className="md:hidden">
                {/* Mobile specific dots around logo */}
                <div
                  className="absolute w-2 h-2 top-2 left-6 bg-white rounded-full opacity-80"
                  style={{ animation: `floatUp 3s ease-in-out infinite`, animationDelay: "0s" }}
                />
                <div
                  className="absolute w-3 h-3 top-2 right-6 bg-white rounded-full opacity-80"
                  style={{ animation: `floatUp 3s ease-in-out infinite`, animationDelay: "1s" }}
                />
                <div
                  className="absolute w-2 h-2 top-12 left-2 bg-white rounded-full opacity-80"
                  style={{ animation: `floatUp 3s ease-in-out infinite`, animationDelay: "2s" }}
                />
                <div
                  className="absolute w-3 h-3 top-12 right-2 bg-white rounded-full opacity-80"
                  style={{ animation: `floatUp 3s ease-in-out infinite`, animationDelay: "3s" }}
                />
                <div
                  className="absolute w-4 h-4 top-20 left-0 bg-white rounded-full opacity-80"
                  style={{ animation: `floatUp 3s ease-in-out infinite`, animationDelay: "4s" }}
                />
                <div
                  className="absolute w-4 h-4 top-20 right-0 bg-white rounded-full opacity-80"
                  style={{ animation: `floatUp 3s ease-in-out infinite`, animationDelay: "5s" }}
                />

                {/* Mobile dots below button area */}
                <div
                  className="absolute w-2 h-2 bottom-12 left-4 bg-white rounded-full opacity-80"
                  style={{ animation: `floatUp 3s ease-in-out infinite`, animationDelay: "6s" }}
                />
                <div
                  className="absolute w-3 h-3 bottom-12 right-4 bg-white rounded-full opacity-80"
                  style={{ animation: `floatUp 3s ease-in-out infinite`, animationDelay: "7s" }}
                />
                <div
                  className="absolute w-2 h-2 bottom-4 left-8 bg-white rounded-full opacity-80"
                  style={{ animation: `floatUp 3s ease-in-out infinite`, animationDelay: "8s" }}
                />
                <div
                  className="absolute w-3 h-3 bottom-4 right-8 bg-white rounded-full opacity-80"
                  style={{ animation: `floatUp 3s ease-in-out infinite`, animationDelay: "9s" }}
                />
                <div
                  className="absolute w-4 h-4 bottom-0 left-12 bg-white rounded-full opacity-80"
                  style={{ animation: `floatUp 3s ease-in-out infinite`, animationDelay: "10s" }}
                />
                <div
                  className="absolute w-4 h-4 bottom-0 right-12 bg-white rounded-full opacity-80"
                  style={{ animation: `floatUp 3s ease-in-out infinite`, animationDelay: "11s" }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom CSS for subtle floating animation */}
      <style jsx>{`
        @keyframes floatUp {
          0%, 100% {
            transform: translateY(0px);
            opacity: 0.8;
          }
          50% {
            transform: translateY(-8px);
            opacity: 0.6;
          }
        }
      `}</style>
    </footer>
  )
}

export default Footer