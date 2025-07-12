
// "use client"

// import Image from "next/image"
// import styles from "@/components/AnimatedHome/AnimatedHome.module.css"


// export default function AnimatedAboutHome() {
//   // Company logos data - 8 images total
//   const logos = [
//     {
//       id: 1,
//       name: "Nexity Network",
//       src: "/images/Awards/clutch3.png",
//       alt: "Nexity Network Logo",
//     },
//     {
//       id: 2,
//       name: "BERD",
//       src: "/images/Awards/clutch4.png",
//       alt: "BERD - One Bridge One Solution",
//     },
//     {
//       id: 3,
//       name: "Volumebilling",
//       src: "/images/Awards/clutch5.jpeg",
//       alt: "Volumebilling Logo",
//     },
//     {
//       id: 4,
//       name: "Infomotion",
//       src: "/images/Awards/clutch6.png",
//       alt: "Infomotion Logo",
//     },
//     {
//       id: 5,
//       name: "Holiday Horse",
//       src: "/images/Awards/clutch3.png",
//       alt: "Holiday Horse Logo",
//     },
//     {
//       id: 6,
//       name: "Tech Solutions",
//       src: "/images/Awards/clutch4.png",
//       alt: "Tech Solutions Logo",
//     },
//     {
//       id: 7,
//       name: "Digital Agency",
//       src: "/images/Awards/clutch5.jpeg",
//       alt: "Digital Agency Logo",
//     },
//     {
//       id: 8,
//       name: "Innovation Hub",
//       src: "/images/Awards/clutch6.png",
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










"use client";

import Image from "next/image";
import styles from "@/components/AnimatedHome/AnimatedHome.module.css";

export default function AnimatedAboutHome() {
  // Company logos data - 8 images total
  const logos = [
    {
      id: 1,
      name: "Nexity Network",
      src: "/images/Awards/clutch3.png",
      alt: "Nexity Network Logo",
    },
    {
      id: 2,
      name: "BERD",
      src: "/images/Awards/clutch4.png",
      alt: "BERD - One Bridge One Solution",
    },
    {
      id: 3,
      name: "Volumebilling",
      src: "/images/Awards/clutch5.jpeg",
      alt: "Volumebilling Logo",
    },
    {
      id: 4,
      name: "Infomotion",
      src: "/images/Awards/clutch6.png",
      alt: "Infomotion Logo",
    },
    {
      id: 5,
      name: "Holiday Horse",
      src: "/images/Awards/clutch3.png",
      alt: "Holiday Horse Logo",
    },
    {
      id: 6,
      name: "Tech Solutions",
      src: "/images/Awards/clutch4.png",
      alt: "Tech Solutions Logo",
    },
    {
      id: 7,
      name: "Digital Agency",
      src: "/images/Awards/clutch5.jpeg",
      alt: "Digital Agency Logo",
    },
    {
      id: 8,
      name: "Innovation Hub",
      src: "/images/Awards/clutch6.png",
      alt: "Innovation Hub Logo",
    },
  ];

  return (
    <section className="py-8 sm:py-12 lg:py-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Animated Logo Container */}
        <div className="relative">
          {/* Gradient Overlays for smooth fade effect */}
          <div className="absolute left-0 top-0 w-16 sm:w-24 lg:w-32 h-full bg-gradient-to-r from-white via-white/90 to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 w-16 sm:w-24 lg:w-32 h-full bg-gradient-to-l from-white via-white/90 to-transparent z-10 pointer-events-none"></div>

          {/* Scrolling Container */}
          <div className="flex overflow-hidden">
            {/* First set of logos */}
            <div className={`${styles.animateScroll} ${styles.scrollContainer} flex items-center`}>
              {logos.map((logo) => (
                <div
                  key={`first-${logo.id}`}
                  className="flex-shrink-0 px-4 sm:px-6 lg:px-8"
                >
                  <div className="relative w-40 sm:w-48 md:w-56 lg:w-64 xl:w-72 h-20 sm:h-24 md:h-28 lg:h-32 xl:h-36">
                    <Image
                      src={logo.src || "/placeholder.svg"}
                      alt={logo.alt}
                      fill
                      className="object-contain"
                      quality={100}
                      priority
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Duplicate set for seamless loop */}
            <div className={`${styles.animateScroll} ${styles.scrollContainer} flex items-center`}>
              {logos.map((logo) => (
                <div
                  key={`second-${logo.id}`}
                  className="flex-shrink-0 px-4 sm:px-6 lg:px-8"
                >
                  <div className="relative w-40 sm:w-48 md:w-56 lg:w-64 xl:w-72 h-20 sm:h-24 md:h-28 lg:h-32 xl:h-36">
                    <Image
                      src={logo.src || "/placeholder.svg"}
                      alt={logo.alt}
                      fill
                      className="object-contain"
                      quality={100}
                      priority
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}