// import Image from 'next/image';

// const BlogSection = () => {
//   return (
//     // Main container with vertical padding
//     <div className="bg-white py-16 sm:py-24">
//       <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
//         {/* Header Section */}
//         <div className="mx-auto max-w-2xl text-center mb-16">
//           <span className="bg-gray-100 text-gray-600 text-sm font-semibold tracking-wide uppercase px-3 py-1 rounded-md">
//             Blog
//           </span>
//           <h1 className="mt-4 text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
//             The TAK Devs Blog
//           </h1>
//           <p className="mt-6 text-lg leading-8 text-gray-600">
//             Our official blog with news, technology advice and business culture.
//           </p>
//         </div>

//         {/* Blog Post Card */}
//         <div className="mx-auto max-w-6xl bg-gray-50 rounded-2xl p-8 lg:p-12">
//           {/* Using flex for layout, stacks on mobile, side-by-side on large screens */}
//           <div className="flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-12">
            
//             {/* Left Side: Text Content */}
//             <div className="lg:w-1/2">
//               <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
//                 Creating Responsive Web Apps with the Best React UI Framework
//               </h2>
//               <p className="mt-6 text-lg leading-8 text-gray-600">
//                 What is the best React UI framework? Which frameworks based on React are best for your projects? We will examine the top React UI frameworks
//               </p>
//               <a 
//                 href="#" 
//                 className="mt-8 inline-block font-semibold text-gray-900 hover:text-gray-700 transition-colors"
//               >
//                 Read full story →
//               </a>
//             </div>

//             {/* Right Side: Image */}
//             <div className="lg:w-1/2 mt-8 lg:mt-0">
//               <Image
//                 // IMPORTANT: Replace this src with the actual path to your image
//                 src="/images/AnimatedHome/background.jpg" 
//                 alt="React UI Frameworks"
//                 width={1200}
//                 height={675}
//                 className="w-full h-auto rounded-xl object-cover"
//               />
//             </div>

//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default BlogSection;






import Image from 'next/image';
import Link from 'next/link';

const BlogSection = () => {
  return (
    <div className="bg-white py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        
        {/* Header Section */}
        <div className="mx-auto max-w-3xl text-center mb-8">
          <span className="bg-gray-100 text-gray-600 text-sm font-semibold tracking-wide uppercase px-3 py-1 rounded-md">
            Blog
          </span>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            The TAK Devs Blog
          </h1>
          <p className="mt-2 text-base leading-7 text-gray-600">
            Our official blog with news, technology advice and business culture.
          </p>
        </div>

        {/* Blog Post Card */}
        <div className="mx-auto max-w-6xl bg-gray-50 rounded-xl p-4 lg:p-6">
          <div className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-6">
            
            {/* Left Side: Text Content */}
            <div className="lg:w-1/2">
              <Link href="/Blog/Discription">
                <h2 className="text-xl font-bold tracking-tight text-gray-900 sm:text-2xl hover:text-gray-700 cursor-pointer">
                  Creating Responsive Web Apps with the Best React UI Framework
                </h2>
              </Link>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                What is the best React UI framework? Which frameworks based on React are best for your projects? We will examine the top React UI frameworks
              </p>
              <Link 
                href="/Blog/Discription" 
                className="mt-4 inline-block font-semibold text-gray-900 hover:text-gray-700 transition-colors text-sm"
              >
                Read full story →
              </Link>
            </div>

            {/* Right Side: Image - Slightly taller */}
            <div className="lg:w-1/2 mt-4 lg:mt-0">
              <Link href="/Blog/Discription">
                <div className="w-full h-[220px] lg:h-[280px] overflow-hidden rounded-lg">  {/* Slightly increased height */}
                  <Image
                    src="/images/Blog/blog1.webp" 
                    alt="React UI Frameworks"
                    width={800}
                    height={450}  
                    className="w-full h-full object-cover cursor-pointer"
                    style={{
                      objectPosition: 'center'
                    }}
                  />
                </div>
              </Link>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogSection;