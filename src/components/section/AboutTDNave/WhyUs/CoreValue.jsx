// "use client"

// import { Handshake, Eye, UserCheck } from "lucide-react"
// import styles from "@/components/CoreValues/CoreValues.module.css";

// export default function CoreValues() {
//   const coreValues = [
//     // Single Row with 3 values
//     [
//       {
//         id: 1,
//         title: "Collaboration",
//         description:
//           "We believe that developing a software solution should be a collaborative process. We work closely with you to transform your ideas into reality. Our goal is to become an extension of your team, ensuring we understand your vision and deliver on your expectations.",
//         icon: Handshake,
//         color: "text-blue-600",
//       },
//       {
//         id: 2,
//         title: "Transparency",
//         description:
//           "Transparency is at the heart of everything we do. From the moment we start working together to the product delivery, you'll have full access to the tools and processes we use. We believe in honest communication and will provide authentic feedback about the viability of your ideas.",
//         icon: Eye,
//         color: "text-green-600",
//       },
//       {
//         id: 3,
//         title: "Client-Centric",
//         description:
//           "We define our success by your success. We prioritize your goals and work closely with you to achieve them. Our client-oriented approach allows us to understand your unique needs and deliver tailored solutions that drive results.",
//         icon: UserCheck,
//         color: "text-purple-600",
//       },
//     ],
//   ]

//   return (
//     <section className="bg-white">
//       {/* Top thin black line */}
//       <div className="border-t border-black border-opacity-20 w-full"></div>
      
//       <div className="py-8 sm:py-12 lg:py-16">
//         <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//           <div className="mx-auto max-w-6xl">
//             {/* Values Grid */}
//             <div className="space-y-8 sm:space-y-12 lg:space-y-16">
//               {coreValues.map((row, rowIndex) => (
//                 <div key={rowIndex} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-12">
//                   {row.map((value, index) => {
//                     const IconComponent = value.icon
//                     return (
//                       <div
//                         key={value.id}
//                         className={`${styles.valueCard} relative p-6 sm:p-8 transition-all duration-500`}
//                         style={{ animationDelay: `${index * 0.15}s` }}
//                       >
//                         {/* Animated Icon */}
//                         <div className={`${styles.iconContainer} mb-6 sm:mb-8`}>
//                           <IconComponent
//                             className={`${styles.icon} w-10 h-10 sm:w-12 md:w-14 lg:w-16 ${value.color}`}
//                             strokeWidth={1.5}
//                           />
//                         </div>

//                         {/* Content - Right aligned with smaller text */}
//                         <div className="text-right">
//                           <h3 className="text-md sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">{value.title}</h3>
//                           <p className="text-gray-600 leading-relaxed text-xs sm:text-sm">{value.description}</p>
//                         </div>
//                       </div>
//                     )
//                   })}
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Bottom thin black line */}
//       <div className="border-t border-black border-opacity-20 w-full"></div>
//     </section>
//   )
// }












"use client"

import { Handshake, Eye, UserCheck } from "lucide-react"
import styles from "@/components/CoreValues/CoreValues.module.css";

export default function CoreValues() {
  const coreValues = [
    // Single Row with 3 values
    [
      {
        id: 1,
        title: "Collaboration",
        description:
          "We believe that developing a software solution should be a collaborative process. We work closely with you to transform your ideas into reality. Our goal is to become an extension of your team, ensuring we understand your vision and deliver on your expectations.",
        icon: Handshake,
        color: "text-blue-600",
      },
      {
        id: 2,
        title: "Transparency",
        description:
          "Transparency is at the heart of everything we do. From the moment we start working together to the product delivery, you'll have full access to the tools and processes we use. We believe in honest communication and will provide authentic feedback about the viability of your ideas.",
        icon: Eye,
        color: "text-green-600",
      },
      {
        id: 3,
        title: "Client-Centric",
        description:
          "We define our success by your success. We prioritize your goals and work closely with you to achieve them. Our client-oriented approach allows us to understand your unique needs and deliver tailored solutions that drive results.",
        icon: UserCheck,
        color: "text-purple-600",
      },
    ],
  ]

  return (
    <section className="bg-white">
      {/* Top thin black line */}
      <div className="border-t border-black border-opacity-20 w-full"></div>
      
      <div className="py-8 sm:py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            {/* Values Grid */}
            <div className="space-y-8 sm:space-y-12 lg:space-y-16">
              {coreValues.map((row, rowIndex) => (
                <div key={rowIndex} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-12">
                  {row.map((value, index) => {
                    const IconComponent = value.icon
                    return (
                      <div
                        key={value.id}
                        className={`${styles.valueCard} relative p-6 sm:p-8 transition-all duration-500`}
                        style={{ animationDelay: `${index * 0.15}s` }}
                      >
                        {/* Animated Icon */}
                        <div className={`${styles.iconContainer} mb-6 sm:mb-8`}>
                          <IconComponent
                            className={`${styles.icon} w-10 h-10 sm:w-12 md:w-14 lg:w-16 ${value.color}`}
                            strokeWidth={1.5}
                          />
                        </div>

                        {/* Content - Left aligned with smaller text */}
                        <div className="text-left">
                          <h3 className="text-md sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">{value.title}</h3>
                          <p className="text-gray-600 leading-relaxed text-xs sm:text-sm">{value.description}</p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom thin black line */}
      <div className="border-t border-black border-opacity-20 w-full"></div>
    </section>
  )
}