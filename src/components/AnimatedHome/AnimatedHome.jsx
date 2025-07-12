// "use client"

// import Image from "next/image"
// import { useEffect, useState } from "react"

// export default function AnimatedHome() {
//   const [isClient, setIsClient] = useState(false)

//   // Company logos data
//   const logos = [
//     {
//       id: 1,
//       name: "Nexity Network",
//       src: "/images/AnimatedHome/ahome1.jpg",
//       alt: "Nexity Network Logo",
//     },
//     {
//       id: 2,
//       name: "BERD",
//       src: "/images/AnimatedHome/ahome2.jpg",
//       alt: "BERD - One Bridge One Solution",
//     },
//     {
//       id: 3,
//       name: "Volumebilling",
//       src: "/images/AnimatedHome/ahome3.jpg",
//       alt: "Volumebilling Logo",
//     },
//     {
//       id: 4,
//       name: "Infomotion",
//       src: "/images/AnimatedHome/ahome4.jpg",
//       alt: "Infomotion Logo",
//     },
//     {
//       id: 5,
//       name: "Holiday Horse",
//       src: "/images/AnimatedHome/ahome5.jpg",
//       alt: "Holiday Horse Logo",
//     },
//   ]

//   useEffect(() => {
//     setIsClient(true)
//   }, [])

//   if (!isClient) {
//     return (
//       <section className="py-12 bg-white">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-12">
//             <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Trusted by Leading Companies</h2>
//             <p className="text-gray-600 max-w-2xl mx-auto">
//               We're proud to work with innovative companies across various industries
//             </p>
//           </div>
//           <div className="flex justify-center items-center space-x-8">
//             {logos.slice(0, 3).map((logo) => (
//               <div key={logo.id} className="w-40 h-20 flex items-center justify-center">
//                 <Image
//                   src={logo.src || "/placeholder.svg"}
//                   alt={logo.alt}
//                   width={160}
//                   height={80}
//                   className="max-w-full max-h-full object-contain opacity-70"
//                 />
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>
//     )
//   }

//   return (
//     <section className="py-12 bg-white overflow-hidden">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Section Title */}
//         <div className="text-center mb-12">
//           <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Trusted by Leading Companies</h2>
//           <p className="text-gray-600 max-w-2xl mx-auto">
//             We're proud to work with innovative companies across various industries
//           </p>
//         </div>

//         {/* Animated Logo Container */}
//         <div className="relative">
//           {/* Gradient Overlays for smooth fade effect */}
//           <div className="absolute left-0 top-0 w-20 h-full bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
//           <div className="absolute right-0 top-0 w-20 h-full bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

//           {/* Scrolling Container */}
//           <div className="flex overflow-hidden">
//             {/* First set of logos */}
//             <div className="flex animate-scroll space-x-12 sm:space-x-16 lg:space-x-20">
//               {logos.map((logo) => (
//                 <div
//                   key={`first-${logo.id}`}
//                   className="flex-shrink-0 flex items-center justify-center w-40 sm:w-48 lg:w-56 h-20 sm:h-24 lg:h-28"
//                 >
//                   <Image
//                     src={logo.src || "/placeholder.svg"}
//                     alt={logo.alt}
//                     width={200}
//                     height={80}
//                     className="max-w-full max-h-full object-contain opacity-70 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0"
//                     priority={false}
//                   />
//                 </div>
//               ))}
//             </div>

//             {/* Duplicate set for seamless loop */}
//             <div className="flex animate-scroll space-x-12 sm:space-x-16 lg:space-x-20">
//               {logos.map((logo) => (
//                 <div
//                   key={`second-${logo.id}`}
//                   className="flex-shrink-0 flex items-center justify-center w-40 sm:w-48 lg:w-56 h-20 sm:h-24 lg:h-28"
//                 >
//                   <Image
//                     src={logo.src || "/placeholder.svg"}
//                     alt={logo.alt}
//                     width={200}
//                     height={80}
//                     className="max-w-full max-h-full object-contain opacity-70 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0"
//                     priority={false}
//                   />
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }








// "use client"

// import Image from "next/image"
// import styles from "./AnimatedHome.module.css"

// export default function AnimatedHome() {
//   // Company logos data - 8 images total
//   const logos = [
//     {
//       id: 1,
//       name: "Nexity Network",
//       src: "/images/AnimatedHome/h1.webp",
//       alt: "Nexity Network Logo",
//     },
//     {
//       id: 2,
//       name: "BERD",
//       src: "/images/AnimatedHome/h2.webp",
//       alt: "BERD - One Bridge One Solution",
//     },
//     {
//       id: 3,
//       name: "Volumebilling",
//       src: "/images/AnimatedHome/h3.jpg",
//       alt: "Volumebilling Logo",
//     },
//     {
//       id: 4,
//       name: "Infomotion",
//       src: "/images/AnimatedHome/h5.webp",
//       alt: "Infomotion Logo",
//     },
//     {
//       id: 5,
//       name: "Holiday Horse",
//       src: "/images/AnimatedHome/h6.webp",
//       alt: "Holiday Horse Logo",
//     },
//     {
//       id: 6,
//       name: "Tech Solutions",
//       src: "/images/AnimatedHome/h8.webp",
//       alt: "Tech Solutions Logo",
//     },
//     {
//       id: 7,
//       name: "Digital Agency",
//       src: "/images/AnimatedHome/h9.jpg",
//       alt: "Digital Agency Logo",
//     },
//     {
//       id: 8,
//       name: "Innovation Hub",
//       src: "/images/AnimatedHome/4.webp",
//       alt: "Innovation Hub Logo",
//     },
//   ]

//   return (
//     <section className="py-6 sm:py-8 lg:py-12 bg-white overflow-hidden">
//       <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8">
//         {/* Animated Logo Container */}
//         <div className="relative">
//           {/* Gradient Overlays for smooth fade effect */}
//           <div className="absolute left-0 top-0 w-8 sm:w-12 lg:w-20 h-full bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
//           <div className="absolute right-0 top-0 w-8 sm:w-12 lg:w-20 h-full bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

//           {/* Scrolling Container */}
//           <div className="flex overflow-hidden">
//             {/* First set of logos */}
//             <div className={`${styles.animateScroll} ${styles.scrollContainer}`}>
//               {logos.map((logo) => (
//                 <div
//                   key={`first-${logo.id}`}
//                   className={`${styles.logoContainer} w-28 sm:w-36 md:w-44 lg:w-52 xl:w-60 h-14 sm:h-18 md:h-22 lg:h-26 xl:h-30`}
//                 >
//                   <Image
//                     src={logo.src || "/placeholder.svg?height=100&width=200"}
//                     alt={logo.alt}
//                     width={240}
//                     height={120}
//                     className={styles.logoImage}
//                     unoptimized
//                   />
//                 </div>
//               ))}
//             </div>

//             {/* Duplicate set for seamless loop */}
//             <div className={`${styles.animateScroll} ${styles.scrollContainer}`}>
//               {logos.map((logo) => (
//                 <div
//                   key={`second-${logo.id}`}
//                   className={`${styles.logoContainer} w-28 sm:w-36 md:w-44 lg:w-52 xl:w-60 h-14 sm:h-18 md:h-22 lg:h-26 xl:h-30`}
//                 >
//                   <Image
//                     src={logo.src || "/placeholder.svg?height=100&width=200"}
//                     alt={logo.alt}
//                     width={240}
//                     height={120}
//                     className={styles.logoImage}
//                     unoptimized
//                   />
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }













"use client"

import Image from "next/image"
import styles from "./AnimatedHome.module.css"

export default function AnimatedHome() {
  // Company logos data - 8 images total
  const logos = [
    {
      id: 1,
      name: "Nexity Network",
      src: "/images/AnimatedHome/h1-removebg-preview.png",
      alt: "Nexity Network Logo",
    },
    {
      id: 2,
      name: "BERD",
      src: "/images/AnimatedHome/h2-removebg-preview.png",
      alt: "BERD - One Bridge One Solution",
    },
    {
      id: 3,
      name: "Volumebilling",
      src: "/images/AnimatedHome/h3-removebg-preview.png",
      alt: "Volumebilling Logo",
    },
    {
      id: 4,
      name: "Infomotion",
      src: "/images/AnimatedHome/h5-removebg-preview.png",
      alt: "Infomotion Logo",
    },
    {
      id: 5,
      name: "Holiday Horse",
      src: "/images/AnimatedHome/h6-removebg-preview.png",
      alt: "Holiday Horse Logo",
    },
    {
      id: 6,
      name: "Tech Solutions",
      src: "/images/AnimatedHome/h8-removebg-preview.png",
      alt: "Tech Solutions Logo",
    },
    {
      id: 7,
      name: "Digital Agency",
      src: "/images/AnimatedHome/h9-removebg-preview.png",
      alt: "Digital Agency Logo",
    },
    {
      id: 8,
      name: "Innovation Hub",
      src: "/images/AnimatedHome/4-removebg-preview.png",
      alt: "Innovation Hub Logo",
    },
  ]

  return (
    <section className="py-6 sm:py-8 lg:py-12 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8">
        {/* Animated Logo Container */}
        <div className="relative">
          {/* Gradient Overlays for smooth fade effect */}
          <div className="absolute left-0 top-0 w-8 sm:w-12 lg:w-20 h-full bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 w-8 sm:w-12 lg:w-20 h-full bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

          {/* Scrolling Container */}
          <div className="flex overflow-hidden">
            {/* First set of logos */}
            <div className={`${styles.animateScroll} ${styles.scrollContainer}`}>
              {logos.map((logo) => (
                <div
                  key={`first-${logo.id}`}
                  className={`${styles.logoContainer} w-28 sm:w-36 md:w-44 lg:w-52 xl:w-60 h-14 sm:h-18 md:h-22 lg:h-26 xl:h-30`}
                >
                  <Image
                    src={logo.src || "/placeholder.svg?height=100&width=200"}
                    alt={logo.alt}
                    width={240}
                    height={120}
                    className={styles.logoImage}
                    unoptimized
                  />
                </div>
              ))}
            </div>

            {/* Duplicate set for seamless loop */}
            <div className={`${styles.animateScroll} ${styles.scrollContainer}`}>
              {logos.map((logo) => (
                <div
                  key={`second-${logo.id}`}
                  className={`${styles.logoContainer} w-28 sm:w-36 md:w-44 lg:w-52 xl:w-60 h-14 sm:h-18 md:h-22 lg:h-26 xl:h-30`}
                >
                  <Image
                    src={logo.src || "/placeholder.svg?height=100&width=200"}
                    alt={logo.alt}
                    width={240}
                    height={120}
                    className={styles.logoImage}
                    unoptimized
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
