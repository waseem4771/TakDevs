// "use client"
// import AwardCard from "./AwardCard"

// const AwardsSection = () => {
//   const awards = [
//     {
//       logo: "/images/Awards/clutch6.png",
//       title: "Clutch 2024",
//       description: "Top Cloud Consulting Company in Pakistan",
//     },
//     {
//       logo: "/images/Awards/clutch3.png",
//       title: "Clutch 2023",
//       description: "Top Web Design Company Financial Services Pakistan",
//     },
//     {
//       logo: "/images/Awards/clutch4.png",
//       title: "Clutch 2023",
//       description: "Top User Experience Company Financial Services Pakistan",
//     },
//     {
//       logo: "/images/Awards/clutch5.jpeg",
//       title: "P@SHA",
//       description: "Top Software Developers in Pakistan",
//     },
//     {
//       logo: "/images/Awards/clutch6.png",
//       title: "PSEB",
//       description: "Pakistan Software Export Board",
//     },
//   ]

//   return (
//     <section
//       className="relative py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden"
//       style={{
//         background: `
//           linear-gradient(135deg, #e0e7ff 0%, #c7d2fe 50%, #ddd6fe 100%),
//           radial-gradient(circle at 20% 20%, rgba(139, 92, 246, 0.1) 0%, transparent 50%),
//           radial-gradient(circle at 80% 80%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)
//         `,
//       }}
//     >
//       {/* Background Pattern */}
//       <div className="absolute inset-0 opacity-20">
//         <div
//           className="w-full h-full"
//           style={{
//             backgroundImage: `
//               radial-gradient(circle at 1px 1px, rgba(139, 92, 246, 0.3) 1px, transparent 0)
//             `,
//             backgroundSize: "30px 30px",
//           }}
//         />
//       </div>

//       {/* Background Image */}
//       <div
//         className="absolute inset-0 opacity-10"
//         style={{
//           backgroundImage: "url('/placeholder.svg?height=800&width=1200')",
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//           backgroundRepeat: "no-repeat",
//         }}
//       />

//       <div className="relative max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="mb-12 sm:mb-16">
//           <p className="text-xs sm:text-sm font-semibold text-gray-600 uppercase tracking-wider mb-3 sm:mb-4 bg-white/60 backdrop-blur-sm px-3 py-1 rounded-full inline-block">
//             AWARDS
//           </p>
//           <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
//             Outshining Our Peers
//           </h2>
//         </div>

//         {/* Desktop & Laptop - All 5 cards in one row */}
//         <div className="hidden lg:flex lg:justify-center lg:items-center lg:gap-4 xl:gap-6">
//           {awards.map((award, index) => (
//             <AwardCard key={index} logo={award.logo} title={award.title} description={award.description} />
//           ))}
//         </div>

//         {/* Tablet - 3 + 2 layout */}
//         <div className="hidden md:block lg:hidden">
//           <div className="flex justify-center items-center gap-4 mb-6">
//             {awards.slice(0, 3).map((award, index) => (
//               <AwardCard
//                 key={`tablet-1-${index}`}
//                 logo={award.logo}
//                 title={award.title}
//                 description={award.description}
//               />
//             ))}
//           </div>
//           <div className="flex justify-center items-center gap-4">
//             <AwardCard logo={awards[3].logo} title={awards[3].title} description={awards[3].description} />
//             <AwardCard logo={awards[4].logo} title={awards[4].title} description={awards[4].description} />
//           </div>
//         </div>

//         {/* Mobile - Horizontal scroll */}
//         <div className="md:hidden">
//           <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide px-2">
//             {awards.map((award, index) => (
//               <AwardCard
//                 key={`mobile-${index}`}
//                 logo={award.logo}
//                 title={award.title}
//                 description={award.description}
//               />
//             ))}
//           </div>
//           <div className="flex justify-center mt-4">
//             <p className="text-xs text-gray-500">← Swipe to see more awards →</p>
//           </div>
//         </div>
//       </div>

//       {/* Decorative Elements */}
//       <div className="absolute top-10 right-10 w-16 h-16 sm:w-20 sm:h-20 bg-purple-200 rounded-full opacity-30 blur-xl"></div>
//       <div className="absolute bottom-10 left-10 w-24 h-24 sm:w-32 sm:h-32 bg-blue-200 rounded-full opacity-20 blur-2xl"></div>
//     </section>
//   )
// }

// export default AwardsSection












"use client"
import AwardCard from "./AwardCard"

const AwardsSection = () => {
  const awards = [
    {
      logo: "/images/Awards/clutch6.png",
      title: "Clutch 2024",
      description: "Top Cloud Consulting Company in Pakistan",
    },
    {
      logo: "/images/Awards/clutch3.png",
      title: "Clutch 2023",
      description: "Top Web Design Company Financial Services Pakistan",
    },
    {
      logo: "/images/Awards/clutch4.png",
      title: "Clutch 2023",
      description: "Top User Experience Company Financial Services Pakistan",
    },
    {
      logo: "/images/Awards/clutch5.jpeg",
      title: "P@SHA",
      description: "Top Software Developers in Pakistan",
    },
    {
      logo: "/images/Awards/clutch6.png",
      title: "PSEB",
      description: "Pakistan Software Export Board",
    },
  ]

  return (
    <section
      className="relative py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
      style={{
        background: `
          linear-gradient(135deg, #e0e7ff 0%, #c7d2fe 50%, #ddd6fe 100%),
          radial-gradient(circle at 20% 20%, rgba(139, 92, 246, 0.1) 0%, transparent 50%),
          radial-gradient(circle at 80% 80%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)
        `,
      }}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `
              radial-gradient(circle at 1px 1px, rgba(139, 92, 246, 0.3) 1px, transparent 0)
            `,
            backgroundSize: "30px 30px",
          }}
        />
      </div>

      {/* Background Image */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: "url('/images/Awards/award7.jpeg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />

      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-16 sm:mb-20">
          <p className="text-sm font-semibold text-gray-600 uppercase tracking-wider mb-4 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full inline-block">
            AWARDS
          </p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
            Outshining Our Peers
          </h2>
        </div>

        {/* Desktop & Laptop - All 5 cards in one row */}
        <div className="hidden lg:flex lg:justify-center lg:items-center lg:gap-3 xl:gap-4">
          {awards.map((award, index) => (
            <AwardCard key={index} logo={award.logo} title={award.title} description={award.description} />
          ))}
        </div>

        {/* Tablet - 3 + 2 layout */}
        <div className="hidden md:block lg:hidden">
          <div className="flex justify-center items-center gap-4 mb-8">
            {awards.slice(0, 3).map((award, index) => (
              <AwardCard
                key={`tablet-1-${index}`}
                logo={award.logo}
                title={award.title}
                description={award.description}
              />
            ))}
          </div>
          <div className="flex justify-center items-center gap-4">
            <AwardCard logo={awards[3].logo} title={awards[3].title} description={awards[3].description} />
            <AwardCard logo={awards[4].logo} title={awards[4].title} description={awards[4].description} />
          </div>
        </div>

        {/* Mobile - Horizontal scroll */}
        <div className="md:hidden">
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide px-2">
            {awards.map((award, index) => (
              <AwardCard
                key={`mobile-${index}`}
                logo={award.logo}
                title={award.title}
                description={award.description}
              />
            ))}
          </div>
          <div className="flex justify-center mt-6">
            <p className="text-sm text-gray-500">← Swipe to see more awards →</p>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-10 right-10 w-20 h-20 sm:w-24 sm:h-24 bg-purple-200 rounded-full opacity-30 blur-xl"></div>
      <div className="absolute bottom-10 left-10 w-28 h-28 sm:w-36 sm:h-36 bg-blue-200 rounded-full opacity-20 blur-2xl"></div>
    </section>
  )
}

export default AwardsSection
