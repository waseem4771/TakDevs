
// "use client";

// import Image from "next/image";
// import { useRouter } from "next/navigation";

// export default function HeroSection() {
//   const router = useRouter();

//   const handleConsultationClick = () => {
//     console.log("Schedule consultation clicked");
//     // router.push('/consultation');
//   };

//   const handleServicesClick = () => {
//     console.log("Services clicked");
//     // router.push('/services');
//   };

//   return (
//     <section className="bg-white py-16 lg:py-24">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
//           {/* Left Content */}
//           <div className="space-y-8 lg:pr-8">
//             {/* Main Heading */}
//             <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
//               <span className="text-slate-900 block">Coding Beyond</span>
//               <span className="text-slate-900 block">Possibilities!</span>
//             </h1>

//             {/* Description */}
//             <p className="text-lg sm:text-xl text-gray-700 leading-relaxed max-w-xl">
//               At TAK Devs, we push the boundaries of what's possible with technology. Our mission is to transform your
//               vision into a ground-breaking reality.
//             </p>

//             {/* Buttons */}
//             <div className="flex flex-col sm:flex-row gap-4 pt-4">
//               <button
//                 onClick={handleConsultationClick}
//                 className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-base transition-all duration-300 cursor-pointer shadow-lg hover:shadow-xl"
//                 aria-label="Schedule a free consultation"
//               >
//                 Schedule a Free Consultation
//               </button>

//               <button
//                 onClick={handleServicesClick}
//                 className="bg-purple-200 hover:bg-purple-300 text-purple-900 px-8 py-4 rounded-lg font-semibold text-base transition-all duration-300 cursor-pointer"
//                 aria-label="View our services"
//               >
//                 Services
//               </button>
//             </div>
//           </div>

//           {/* Right Image with Polygon Clip Path */}
//           <div className="relative lg:ml-8">
//             <div 
//               className="relative overflow-hidden shadow-2xl bg-gradient-to-br from-gray-100 to-gray-200"
//               style={{
//                 clipPath: 'polygon(0 0, 100% 0, 100% 100%, 10% 100%, 0 50%, 10% 0)',
//                 borderRadius: '1.5rem' // Match your rounded-3xl
//               }}
//             >
//               <Image
//                 src="/images/Hero/hero1.jpg"
//                 alt="Developer working at computer - TAK Devs team"
//                 width={600}
//                 height={500}
//                 className="w-full h-full object-cover"
//                 priority
//               />

//               {/* Subtle overlay for professional look */}
//               <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent"></div>
//             </div>

//             {/* Background decoration */}
//             <div 
//               className="absolute -inset-4 bg-gradient-to-r from-blue-50 to-purple-50 -z-10 opacity-30"
//               style={{
//                 clipPath: 'polygon(0 0, 100% 0, 100% 100%, 10% 100%, 0 50%, 10% 0)'
//               }}
//             ></div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }











// "use client"

// import Image from "next/image"
// import { useRouter } from "next/navigation"

// export default function HeroSection() {
//   const router = useRouter()

//   const handleConsultationClick = () => {
//     console.log("Schedule consultation clicked")
//     // router.push('/consultation');
//   }

//   const handleServicesClick = () => {
//     console.log("Services clicked")
//     // router.push('/services');
//   }

//   // Final clip-path definition
//   const imageClipPath = "polygon(100% 0, 100% 43%, 100% 100%, 0 100%, 40% 38%, 40% 0)"

//   return (
//     <section className="bg-gradient-to-br from-blue-50 to-purple-50 py-16 lg:py-24">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
//           {/* Left Content */}
//           <div className="space-y-8 lg:pr-8">
//             <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
//               <span className="text-slate-900 block">Coding Beyond</span>
//               <span className="text-slate-900 block">Possibilities!</span>
//             </h1>

//             <p className="text-lg sm:text-xl text-gray-700 leading-relaxed max-w-xl">
//               At TAK Devs, we push the boundaries of what's possible with technology. Our mission is to transform your
//               vision into a ground-breaking reality.
//             </p>

//             <div className="flex flex-col sm:flex-row gap-4 pt-4">
//               <button
//                 onClick={handleConsultationClick}
//                 className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-base transition-all duration-300 cursor-pointer shadow-lg hover:shadow-xl transform hover:scale-105"
//                 aria-label="Schedule a free consultation"
//               >
//                 Schedule a Free Consultation
//               </button>

//               <button
//                 onClick={handleServicesClick}
//                 className="bg-purple-200 hover:bg-purple-300 text-purple-900 px-8 py-4 rounded-lg font-semibold text-base transition-all duration-300 cursor-pointer transform hover:scale-105"
//                 aria-label="View our services"
//               >
//                 Services
//               </button>
//             </div>
//           </div>

//           {/* Right Image Section */}
//           <div className="relative lg:ml-8">
//             <div className="relative group">
//               {/* Main Image Container with Final Clip Path */}
//               <div
//                 className="relative overflow-hidden shadow-2xl bg-white transition-all duration-500"
//                 style={{
//                   clipPath: imageClipPath,
//                   height: "500px",
//                   width: "100%"
//                 }}
//               >
//                 <Image
//                   src="/images/Hero/hero1.jpg"
//                   alt="Developer working at computer - TAK Devs team"
//                   width={600}
//                   height={500}
//                   className="w-full h-full object-cover"
//                   priority
//                 />
//               </div>
              
//               {/* Subtle Background Effect */}
//               <div className="absolute -inset-4 bg-gradient-to-r from-blue-100/30 to-purple-100/30 rounded-xl blur-md opacity-50 -z-10"></div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }













"use client"

import Image from "next/image"
import { useRouter } from "next/navigation"

export default function HeroSection() {
  const router = useRouter()

  const handleConsultationClick = () => {
    console.log("Schedule consultation clicked")
    // router.push('/consultation');
  }

  const handleServicesClick = () => {
    console.log("Services clicked")
    // router.push('/services');
  }

  // Responsive clip-path definitions
  const mobileClipPath = "polygon(100% 0, 100% 85%, 85% 100%, 0 100%, 0 15%, 15% 0)"
  const desktopClipPath = "polygon(100% 0, 100% 43%, 100% 100%, 0 100%, 40% 38%, 40% 0)"

  return (
    <section className="bg-gradient-to-br from-blue-50 to-purple-50 py-8 sm:py-12 lg:py-16 xl:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-6 items-center">
          {/* Left Content */}
          <div className="space-y-6 sm:space-y-8 lg:pr-0 order-2 lg:order-1">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
              <span className="text-slate-900 block">Coding Beyond</span>
              <span className="text-slate-900 block">Possibilities!</span>
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-gray-700 leading-relaxed max-w-xl">
              At TAK Devs, we push the boundaries of what's possible with technology. Our mission is to transform your
              vision into a ground-breaking reality.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2 sm:pt-4">
              <button
                onClick={handleConsultationClick}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold text-sm sm:text-base transition-all duration-300 cursor-pointer shadow-lg hover:shadow-xl transform hover:scale-105 w-full sm:w-auto"
                aria-label="Schedule a free consultation"
              >
                Schedule a Free Consultation
              </button>

              <button
                onClick={handleServicesClick}
                className="bg-purple-200 hover:bg-purple-300 text-purple-900 px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold text-sm sm:text-base transition-all duration-300 cursor-pointer transform hover:scale-105 w-full sm:w-auto"
                aria-label="View our services"
              >
                Services
              </button>
            </div>
          </div>

          {/* Right Image Section */}
          <div className="relative order-1 lg:order-2 lg:-ml-8">
            <div className="relative group">
              {/* Mobile Image Container */}
              <div className="block lg:hidden">
                <div
                  className="relative overflow-hidden shadow-xl bg-white transition-all duration-500 mx-auto"
                  style={{
                    clipPath: mobileClipPath,
                    height: "280px",
                    width: "100%",
                    maxWidth: "400px",
                  }}
                >
                  <Image
                    src="/images/Hero/hero1.jpg"
                    alt="Developer working at computer - TAK Devs team"
                    width={400}
                    height={280}
                    className="w-full h-full object-cover"
                    priority
                  />
                </div>
              </div>

              {/* Desktop Image Container */}
              <div className="hidden lg:block">
                <div
                  className="relative overflow-hidden shadow-2xl bg-white transition-all duration-500"
                  style={{
                    clipPath: desktopClipPath,
                    height: "550px",
                    width: "140%",
                    marginLeft: "-20%",
                  }}
                >
                  <Image
                    src="/images/Hero/hero1.jpg"
                    alt="Developer working at computer - TAK Devs team"
                    width={800}
                    height={550}
                    className="w-full h-full object-cover"
                    priority
                  />
                </div>
              </div>

              {/* Subtle Background Effect */}
              <div className="absolute -inset-2 sm:-inset-4 bg-gradient-to-r from-blue-100/30 to-purple-100/30 rounded-xl blur-md opacity-50 -z-10"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

