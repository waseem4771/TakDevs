// "use client"
// import Image from "next/image"

// const IndustryCard = ({ name, image }) => {
//   return (
//     <div className="group relative bg-white/80 backdrop-blur-sm p-4 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100/50">
//       <div className="flex items-center gap-4">
//         <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center flex-shrink-0">
//           <Image
//             src={image || "/placeholder.svg"}
//             alt={name}
//             width={32}
//             height={32}
//             className="object-contain rounded-full"
//           />
//         </div>
//         <h3 className="text-base font-semibold text-gray-900 leading-tight">{name}</h3>
//       </div>
//     </div>
//   )
// }

// export default IndustryCard






"use client"
import Image from "next/image"

const IndustryCard = ({ name, image }) => {
  return (
    <div className="group relative bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100/50">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center flex-shrink-0 overflow-hidden">
          <Image
            src={image || "/placeholder.svg"}
            alt={name}
            width={48}
            height={48}
            className="w-full h-full object-cover rounded-full"
            priority={false}
          />
        </div>
        <h3 className="text-base font-semibold text-gray-900 leading-tight flex-1">{name}</h3>
      </div>
    </div>
  )
}

export default IndustryCard
