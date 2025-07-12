// "use client"
// import Image from "next/image"

// const AwardCard = ({ logo, title, description }) => {
//   return (
//     <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-4 lg:p-6 flex flex-col items-center text-center w-full max-w-[220px] lg:max-w-[240px] h-[280px] lg:h-[320px] flex-shrink-0">
//       <div className="mb-3 lg:mb-4 flex-shrink-0">
//         <Image
//           src={logo || "/placeholder.svg?height=100&width=100"}
//           alt={title}
//           width={80}
//           height={80}
//           className="object-contain w-16 h-16 lg:w-20 lg:h-20"
//         />
//       </div>
//       <div className="flex-1 flex flex-col justify-center space-y-2">
//         <h3 className="text-lg lg:text-xl font-bold text-gray-900">{title}</h3>
//         <p className="text-gray-600 text-xs lg:text-sm leading-relaxed px-1">{description}</p>
//       </div>
//     </div>
//   )
// }

// export default AwardCard








"use client"
import Image from "next/image"

const AwardCard = ({ logo, title, description }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-5 lg:p-6 flex flex-col items-center text-center w-full max-w-[200px] lg:max-w-[220px] h-[340px] lg:h-[380px] flex-shrink-0">
      <div className="mb-4 lg:mb-5 flex-shrink-0">
        <Image
          src={logo || "/placeholder.svg?height=120&width=120"}
          alt={title}
          width={120}
          height={120}
          className="object-contain w-20 h-20 lg:w-24 lg:h-24"
        />
      </div>
      <div className="flex-1 flex flex-col justify-center space-y-2 lg:space-y-3">
        <h3 className="text-lg lg:text-xl font-bold text-gray-900">{title}</h3>
        <p className="text-gray-600 text-xs lg:text-sm leading-relaxed px-1">{description}</p>
      </div>
    </div>
  )
}

export default AwardCard

