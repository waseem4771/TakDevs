// // components/CoreValues.jsx
// import React from 'react';

// const CoreValues = () => {
//   // Group values into rows of 3
//   const valueGroups = [
//     [
//       {
//         title: "Innovative Thinking",
//         description: "At our core, we are driven by a relentless pursuit of innovation. We empower our team to be creative rebels, challenging the norm and conjuring fresh ideas to bring innovative solutions to your business.",
//         icon: "💡"
//       },
//       {
//         title: "Collaborative Synergy",
//         description: "We know that teamwork makes the dream work! We foster a culture of open communication and mutual support. We leverage the collective power of our diverse talents to deliver exceptional results. By working together, we achieve more than we ever could alone.",
//         icon: "🤝"
//       },
//       {
//         title: "Mastering Perfection",
//         description: "We set the bar high, excellence is not just a goal, it's a way of life for us. We commit to delivering work of the highest calibre. From crafting exceptional software to exceeding your expectations, excellence is woven into every aspect of what we do.",
//         icon: "✨"
//       }
//     ],
//     [
//       {
//         title: "Client-Centric Approach",
//         description: "Our clients are at the heart of everything we do. Their needs are our guiding star. We take the time to truly understand their challenges and then craft solutions that not just meet their expectations, but surpass them.",
//         icon: "❤️"
//       },
//       {
//         title: "Unwavering Honesty",
//         description: "Honesty, transparency and fairness are the cornerstones of our relationships with partners and clients. We are committed to the highest ethical standards, because doing the right thing, even when it's tough, is the foundation of trust.",
//         icon: "🛡️"
//       },
//       {
//         title: "Perpetual Evolution",
//         description: "We never stop learning and growing. We believe there's always a better way and we encourage our team to embrace change and explore dynamic evolution in IT. This relentless improvement ensures that we continue to deliver up-to-date solutions for your ever-changing needs.",
//         icon: "🚀"
//       }
//     ]
//   ];

//   return (
//     <div className="bg-white py-16 sm:py-24 lg:py-32">
//       <div className="mx-auto max-w-7xl px-6 lg:px-8">
//         <div className="mx-auto max-w-4xl">
//           <div className="text-center mb-16">
//             <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
//               Our Core Values
//             </h2>
//             <div className="mt-6 h-1 w-20 bg-indigo-600 mx-auto"></div>
//           </div>

//           {/* Row layout */}
//           <div className="space-y-16">
//             {valueGroups.map((group, groupIndex) => (
//               <div key={groupIndex} className="grid grid-cols-1 md:grid-cols-3 gap-8">
//                 {group.map((value, index) => (
//                   <div key={index} className="relative bg-gray-50 p-6 rounded-lg hover:bg-indigo-50 transition-all duration-300">
//                     <div className="absolute -top-6 -left-6 w-12 h-12 rounded-full bg-white shadow-md flex items-center justify-center text-2xl">
//                       {value.icon}
//                     </div>
//                     <h3 className="text-xl font-semibold text-gray-900 mb-3">
//                       {value.title}
//                     </h3>
//                     <p className="text-gray-600 leading-relaxed">
//                       {value.description}
//                     </p>
//                   </div>
//                 ))}
//               </div>
//             ))}
//           </div>

//           <div className="mt-16 text-center">
//             <div className="inline-block border-t border-gray-300 w-24 mb-8"></div>
//             <h3 className="text-xl font-semibold text-gray-900">
//               More About TAK Dews
//             </h3>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CoreValues;
















// "use client"

// import { User, Gem, Heart, Users, Target, TrendingUp } from "lucide-react"
// import styles from "./CoreValues.module.css"

// export default function CoreValues() {
//   const coreValues = [
//     // First Row
//     [
//       {
//         id: 1,
//         title: "Innovative Thinking",
//         description:
//           "At our core, we are driven by a relentless pursuit of innovation. We empower our team to be creative rebels, challenging the norm and conjuring fresh ideas to bring innovative solutions to your business.",
//         icon: User,
//         color: "text-blue-600",
//       },
//       {
//         id: 2,
//         title: "Mastering Perfection",
//         description:
//           "We set the bar high, excellence is not just a goal, it's a way of life for us. We commit to delivering work of the highest calibre. From crafting exceptional software to exceeding your expectations, excellence is woven into every aspect of what we do.",
//         icon: Gem,
//         color: "text-purple-600",
//       },
//       {
//         id: 3,
//         title: "Unwavering Honesty",
//         description:
//           "Honesty, transparency and fairness are the cornerstones of our relationships with partners and clients. We are committed to the highest ethical standards, because doing the right thing, even when it's tough, is the foundation of trust.",
//         icon: Heart,
//         color: "text-red-500",
//       },
//     ],
//     // Second Row
//     [
//       {
//         id: 4,
//         title: "Collaborative Synergy",
//         description:
//           "We know that teamwork makes the dream work! We foster a culture of open communication and mutual support. We leverage the collective power of our diverse talents to deliver exceptional results. By working together, we achieve more than we ever could alone.",
//         icon: Users,
//         color: "text-green-600",
//       },
//       {
//         id: 5,
//         title: "Client-Centric Approach",
//         description:
//           "Our clients are at the heart of everything we do. Their needs are our guiding star. We take the time to truly understand their challenges and then craft solutions that not just meet their expectations, but surpass them.",
//         icon: Target,
//         color: "text-orange-500",
//       },
//       {
//         id: 6,
//         title: "Perpetual Evolution",
//         description:
//           "We never stop learning and growing. We believe there's always a better way and we encourage our team to embrace change and explore dynamic evolution in IT. This relentless improvement ensures that we continue to deliver up-to-date solutions for your ever-changing needs.",
//         icon: TrendingUp,
//         color: "text-indigo-600",
//       },
//     ],
//   ]

//   return (
//     <section className="bg-white py-8 sm:py-12 lg:py-16">
//       <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//         <div className="mx-auto max-w-6xl">
//           {/* Values Grid */}
//           <div className="space-y-8 sm:space-y-12 lg:space-y-16">
//             {coreValues.map((row, rowIndex) => (
//               <div key={rowIndex} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-12">
//                 {row.map((value, index) => {
//                   const IconComponent = value.icon
//                   return (
//                     <div
//                       key={value.id}
//                       className={`${styles.valueCard} relative bg-white p-6 sm:p-8 transition-all duration-500`}
//                       style={{ animationDelay: `${(rowIndex * 3 + index) * 0.15}s` }}
//                     >
//                       {/* Animated Icon */}
//                       <div className={`${styles.iconContainer} mb-6 sm:mb-8`}>
//                         <div className={styles.iconWrapper}>
//                           <IconComponent
//                             className={`${styles.icon} w-10 h-10 sm:w-12 md:w-14 lg:w-16 ${value.color}`}
//                             strokeWidth={1.5}
//                           />
//                         </div>
//                       </div>

//                       {/* Content */}
//                       <div className="text-center">
//                         <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4 sm:mb-6">{value.title}</h3>
//                         <p className="text-gray-600 leading-relaxed text-sm sm:text-base">{value.description}</p>
//                       </div>
//                     </div>
//                   )
//                 })}
//               </div>
//             ))}
//           </div>

//           {/* Footer - Left Aligned */}
//           <div className={`${styles.footer} mt-12 sm:mt-16`}>
//             <p className="text-base sm:text-lg font-medium text-gray-700">More About TAK Devs</p>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }








"use client"

import { User, Gem, Heart, Users, Target, TrendingUp } from "lucide-react"
import styles from "./CoreValues.module.css"

export default function CoreValues() {
  const coreValues = [
    // First Row
    [
      {
        id: 1,
        title: "Innovative Thinking",
        description:
          "At our core, we are driven by a relentless pursuit of innovation. We empower our team to be creative rebels, challenging the norm and conjuring fresh ideas to bring innovative solutions to your business.",
        icon: User,
        color: "text-blue-600",
      },
      {
        id: 2,
        title: "Mastering Perfection",
        description:
          "We set the bar high, excellence is not just a goal, it's a way of life for us. We commit to delivering work of the highest calibre. From crafting exceptional software to exceeding your expectations, excellence is woven into every aspect of what we do.",
        icon: Gem,
        color: "text-purple-600",
      },
      {
        id: 3,
        title: "Unwavering Honesty",
        description:
          "Honesty, transparency and fairness are the cornerstones of our relationships with partners and clients. We are committed to the highest ethical standards, because doing the right thing, even when it's tough, is the foundation of trust.",
        icon: Heart,
        color: "text-red-500",
      },
    ],
    // Second Row
    [
      {
        id: 4,
        title: "Collaborative Synergy",
        description:
          "We know that teamwork makes the dream work! We foster a culture of open communication and mutual support. We leverage the collective power of our diverse talents to deliver exceptional results. By working together, we achieve more than we ever could alone.",
        icon: Users,
        color: "text-green-600",
      },
      {
        id: 5,
        title: "Client-Centric Approach",
        description:
          "Our clients are at the heart of everything we do. Their needs are our guiding star. We take the time to truly understand their challenges and then craft solutions that not just meet their expectations, but surpass them.",
        icon: Target,
        color: "text-orange-500",
      },
      {
        id: 6,
        title: "Perpetual Evolution",
        description:
          "We never stop learning and growing. We believe there's always a better way and we encourage our team to embrace change and explore dynamic evolution in IT. This relentless improvement ensures that we continue to deliver up-to-date solutions for your ever-changing needs.",
        icon: TrendingUp,
        color: "text-indigo-600",
      },
    ],
  ]

  return (
    <section className="bg-white py-8 sm:py-12 lg:py-16">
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
                      style={{ animationDelay: `${(rowIndex * 3 + index) * 0.15}s` }}
                    >
                      {/* Animated Icon - No wrapper */}
                      <div className={`${styles.iconContainer} mb-6 sm:mb-8`}>
                        <IconComponent
                          className={`${styles.icon} w-10 h-10 sm:w-12 md:w-14 lg:w-16 ${value.color}`}
                          strokeWidth={1.5}
                        />
                      </div>

                      {/* Content */}
                      <div className="text-center">
                        <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4 sm:mb-6">{value.title}</h3>
                        <p className="text-gray-600 leading-relaxed text-sm sm:text-base">{value.description}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            ))}
          </div>

          {/* Footer - Left Aligned */}
          <div className={`${styles.footer} mt-12 sm:mt-16`}>
            <p className="text-base sm:text-lg font-medium text-gray-700">More About TAK Devs</p>
          </div>
        </div>
      </div>
    </section>
  )
}
