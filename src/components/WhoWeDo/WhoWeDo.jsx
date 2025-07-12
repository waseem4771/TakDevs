// "use client"
// import IndustryCard from "./IndustryCard"

// const WhoWeDo = () => {
//   const industries = [
//     {
//       name: "Industry & Manufacturing",
//       image: "/images/WhoWeDo/who1.jpg",
//     },
//     {
//       name: "Transportation & Logistics",
//       image: "/images/WhoWeDo/who2.jpg",
//     },
//     {
//       name: "Healthcare",
//       image: "/images/WhoWeDo/who3.jpg",
//     },
//     {
//       name: "Banks & Insurance",
//       image: "/images/WhoWeDo/who4.jpg",
//     },
//     {
//       name: "Consulting Providers",
//       image: "/images/WhoWeDo/who8.jpg",
//     },
//     {
//       name: "Non-Profit",
//       image: "/images/WhoWeDo/who7.jpg",
//     },
//   ]

//   return (
//     <section className="relative bg-gray-50 py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
//       {/* Background decorative elements */}
//       <div className="absolute inset-0 opacity-30">
//         <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl"></div>
//         <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl"></div>
//       </div>

//       <div className="relative max-w-4xl mx-auto">
//         <div className="text-center mb-16">
//           <p className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-4">WHO WE DO</p>
//           <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
//             Solving IT challenges in every
//             <br />
//             industry, every day.
//           </h2>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
//           {/* First row - 2 cards */}
//           <IndustryCard name={industries[0].name} image={industries[0].image} />
//           <IndustryCard name={industries[1].name} image={industries[1].image} />
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
//           {/* Second row - 3 cards */}
//           <IndustryCard name={industries[2].name} image={industries[2].image} />
//           <IndustryCard name={industries[3].name} image={industries[3].image} />
//           <IndustryCard name={industries[4].name} image={industries[4].image} />
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
//           {/* Third row - 1 card centered */}
//           <div></div>
//           <IndustryCard name={industries[5].name} image={industries[5].image} />
//           <div></div>
//         </div>

//         <div className="text-center">
//           <button className="text-purple-600 hover:text-purple-700 font-medium text-base transition-colors duration-200">
//             View All Industries
//           </button>
//         </div>
//       </div>
//     </section>
//   )
// }

// export default WhoWeDo;




"use client"
import IndustryCard from "./IndustryCard"

const WhoWeDo = () => {
  const industries = [
    {
      name: "Industry & Manufacturing",
      image: "/images/WhoWeDo/who1.jpg",
    },
    {
      name: "Transportation & Logistics",
      image: "/images/WhoWeDo/who2.jpg",
    },
    {
      name: "Healthcare",
      image: "/images/WhoWeDo/who3.jpg",
    },
    {
      name: "Banks & Insurance",
      image: "/images/WhoWeDo/who4.jpg",
    },
    {
      name: "Consulting Providers",
      image: "/images/WhoWeDo/who8.jpg",
    },
    {
      name: "Non-Profit",
      image: "/images/WhoWeDo/who7.jpg",
    },
  ]

  return (
    <section className="relative bg-gray-50 py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl"></div>
      </div>

      <div className="relative max-w-5xl mx-auto">
        {/* Header Section - Centered */}
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-4">WHO WE DO</p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight max-w-4xl mx-auto">
            Solving IT challenges in every industry, every day.
          </h2>
        </div>

        {/* Cards Grid - Centered Layout */}
        <div className="space-y-8">
          {/* First row - 2 cards centered */}
          <div className="flex justify-center">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl w-full">
              <IndustryCard name={industries[0].name} image={industries[0].image} />
              <IndustryCard name={industries[1].name} image={industries[1].image} />
            </div>
          </div>

          {/* Second row - 3 cards centered */}
          <div className="flex justify-center">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl w-full">
              <IndustryCard name={industries[2].name} image={industries[2].image} />
              <IndustryCard name={industries[3].name} image={industries[3].image} />
              <IndustryCard name={industries[4].name} image={industries[4].image} />
            </div>
          </div>

          {/* Third row - 1 card centered */}
          <div className="flex justify-center">
            <div className="max-w-sm w-full">
              <IndustryCard name={industries[5].name} image={industries[5].image} />
            </div>
          </div>
        </div>

        {/* View All Button - Centered */}
        <div className="text-center mt-16">
          <button className="text-purple-600 hover:text-purple-700 font-medium text-base transition-colors duration-200 hover:underline">
            View All Industries
          </button>
        </div>
      </div>
    </section>
  )
}

export default WhoWeDo
