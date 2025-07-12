
// import React from 'react';

// const ContactTakDev = () => {
//   return (
//     <div className="container mx-auto px-6 py-20"> {/* Removed bg-gray-50 */}
//       {/* WHY US Header */}
//       <div className="text-center mb-6 mx-auto max-w-2xl">
//         <span className="text-xs font-medium text-gray-500 tracking-wider uppercase">
//           WHY US
//         </span>
//       </div>
      
//       {/* Main Heading */}
//       <div className="text-center mb-6 mx-auto max-w-2xl">
//         <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
//         Life at TAK Devs
//         </h1>
//       </div>
      
//       {/* Subheading */}
//       <div className="text-center mb-3">
//         <h6 className="text-lg font-light text-gray-500">
//         View upcoming and past events at TAK Devs.
//         </h6>
//       </div>
      
      
//       {/* Image Box */}
//       <div className="flex justify-center mb-16">
//         <div className="relative w-screen h-[400px] -mx-[10%]">
//           <div className="absolute inset-0 rounded-lg border-2 border-gray-200/50 overflow-hidden">
//             <div 
//               className="absolute inset-0 rounded-md overflow-hidden"
//               style={{
//                 backgroundImage: "url('/images/AboutTD/team1.jpg')",
//                 backgroundSize: 'cover',
//                 backgroundPosition: 'center',
//                 backgroundAttachment: 'fixed',
//                 left: '-15%',
//                 right: '-15%',
//                 width: '130%'
//               }}
//             ></div>
//           </div>
//         </div>
//       </div>





//     </div>
//   );
// };

// export default ContactTakDev;




import React from 'react';

const ContactTakDev = () => {
  return (
    // 1. Oopar aur neeche ki padding 'py-20' se kam karke 'py-16' kar di hai.
    <div className="container mx-auto px-6 py-16"> 
      
      {/* === TEXT WALA SECTION JISME TABDEELI KI GAYI HAI === */}
      {/* CONTACT Badge (iska size pehle hi theek tha) */}
      <div className="text-center mb-6">
        <span className="inline-block bg-gray-100 text-gray-500 text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded">
          CONTACT
        </span>
      </div>

      {/* Main Heading (Size 4xl/5xl/6xl se kam karke 3xl/4xl/5xl kar diya hai) */}
      <h1 className="text-center text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800 mb-10" style={{color: '#1e2d5a'}}>
        We’re here to help
      </h1>

      {/* Contact Info (Margins 'mb-12' se 'mb-10' kar diye hain) */}
      <div className="flex flex-col sm:flex-row justify-center items-center gap-8 sm:gap-12 lg:gap-16 mb-10">
        
        {/* Call Us Block */}
        <div className="text-center">
          {/* 2. Text "Call us at" ka size 'text-base' se 'text-sm' kar diya hai */}
          <p className="text-sm text-gray-700">Call us at:</p>
          {/* Phone number ka size 'text-lg' se 'text-base' kar diya hai */}
          <a 
            href="tel:+923004212395" 
            className="text-base font-medium text-gray-800 mt-1 block hover:text-indigo-600 transition-colors"
          >
            +92 300 421 2395
          </a>
        </div>

        {/* Separator */}
        <div className="hidden sm:block h-16 w-px bg-gray-200 transform -skew-x-12"></div>
        <div className="block sm:hidden w-20 h-px bg-gray-200"></div>

        {/* Email Us Block */}
        <div className="text-center">
          {/* Text "Email us" ka size 'text-base' se 'text-sm' kar diya hai */}
          <p className="text-sm text-gray-700">Email us:</p>
          {/* Email ka size 'text-lg' se 'text-base' kar diya hai */}
          <a 
            href="mailto:Info@takdevs.com" 
            className="text-base font-medium text-gray-800 mt-1 block hover:text-indigo-600 transition-colors"
          >
            Info@takdevs.com
          </a>
        </div>
      </div>

      {/* Call to Action Button */}
      <div className="text-center">
        {/* 3. Button mein 'text-sm' add karke text chota kar diya, aur padding bhi adjust kar di hai */}
        <button 
          className="bg-blue-700 text-white text-sm font-semibold px-6 py-2.5 rounded-lg hover:bg-blue-800 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          style={{backgroundColor: '#4136f1'}}
        >
          Schedule a free consultation
        </button>
      </div>

      {/* === IMAGE BOX (Isko change nahi kiya) === */}
      <div className="flex justify-center mt-24"> 
        <div className="relative w-screen h-[400px] -mx-[10%]">
          <div className="absolute inset-0 rounded-lg border-2 border-gray-200/50 overflow-hidden">
            <div 
              className="absolute inset-0 rounded-md overflow-hidden"
              style={{
                backgroundImage: "url('/images/AboutTD/team1.jpg')",
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundAttachment: 'fixed',
                left: '-15%',
                right: '-15%',
                width: '130%'
              }}
            ></div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default ContactTakDev;