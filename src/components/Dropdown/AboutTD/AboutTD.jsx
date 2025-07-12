







// "use client"

// import { useState, useRef, useEffect } from "react";
// import { ChevronDown } from "lucide-react";
// import Link from "next/link";

// const AboutTD = ({ onMobileInteraction, mobileVersion }) => {
//   const [isOpen, setIsOpen] = useState(false);
//   const dropdownRef = useRef(null);
//   let timeoutId;

//   // Toggle dropdown state
//   const toggleDropdown = (e) => {
//     e?.preventDefault();
//     setIsOpen(prev => !prev);
//   };

//   // Close when clicking outside (only for mobile)
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (mobileVersion && dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//         setIsOpen(false);
//       }
//     };

//     if (mobileVersion) {
//       document.addEventListener("mousedown", handleClickOutside);
//       return () => document.removeEventListener("mousedown", handleClickOutside);
//     }
//   }, [mobileVersion]);

//   // Handle link navigation
//   const handleLinkClick = () => {
//     setIsOpen(false);
//     if (mobileVersion && onMobileInteraction) {
//       onMobileInteraction();
//     }
//   };

//   // Desktop hover effects
//   const handleMouseEnter = () => {
//     if (!mobileVersion) {
//       clearTimeout(timeoutId);
//       setIsOpen(true);
//     }
//   };

//   const handleMouseLeave = () => {
//     if (!mobileVersion) {
//       timeoutId = setTimeout(() => setIsOpen(false), 200);
//     }
//   };

//   // Clean up timeout
//   useEffect(() => {
//     return () => {
//       if (timeoutId) clearTimeout(timeoutId);
//     };
//   }, []);

//   return (
//     <div 
//       className={`relative ${mobileVersion ? 'w-full' : ''}`}
//       ref={dropdownRef}
//       onMouseEnter={handleMouseEnter}
//       onMouseLeave={handleMouseLeave}
//     >
//       {/* Dropdown toggle button */}
//       <button
//         onClick={toggleDropdown}
//         className={`flex items-center text-gray-700 hover:text-blue-600 font-medium transition-all duration-200 ${
//           mobileVersion 
//             ? 'w-full justify-between px-4 py-3 hover:bg-blue-50 rounded-lg' 
//             : 'py-2 px-1 group'
//         }`}
//         aria-expanded={isOpen}
//       >
//         <span>About TAK Devs</span>
//         <ChevronDown className={`ml-2 h-5 w-5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''} ${mobileVersion ? '' : 'ml-1 h-4 w-4'}`} />
//         {!mobileVersion && (
//           <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
//         )}
//       </button>

//       {/* Full-width mega menu for desktop, regular dropdown for mobile */}
//       {isOpen && (
//         <div 
//           className={`bg-white shadow-lg z-50 border border-gray-200 ${
//             mobileVersion 
//               ? "relative mt-2 rounded-lg w-full" 
//               : "fixed left-0 right-0 top-full border-t"
//           }`}
//           onMouseEnter={!mobileVersion ? () => clearTimeout(timeoutId) : undefined}
//           onMouseLeave={!mobileVersion ? handleMouseLeave : undefined}
//         >
//           {mobileVersion ? (
//             // Mobile version - compact dropdown
//             <div className="p-4">
//               <ul className="space-y-3">
//                 {[
//                   { href: "/about", text: "About us" },
//                   { href: "/why-us", text: "Why us" },
//                   { href: "/team", text: "Team" },
//                   { href: "/careers", text: "Careers" },
//                   { href: "/reviews", text: "Reviews & Awards" }
//                 ].map((item) => (
//                   <li key={item.href}>
//                     <Link
//                       href={item.href}
//                       className="block py-2 px-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors font-medium"
//                       onClick={handleLinkClick}
//                     >
//                       {item.text}
//                     </Link>
//                   </li>
//                 ))}
//               </ul>

//               <div className="border-t border-gray-200 my-4"></div>
              
//               <div>
//                 <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-3">
//                   Platform partnerships
//                 </h3>
//                 <ul className="space-y-2">
//                   {[
//                     { href: "/partners/aws", text: "AWS", icon: "aws", bg: "bg-orange-500" },
//                     { href: "/partners/google-cloud", text: "Google Cloud", icon: "G", bg: "bg-gradient-to-r from-blue-500 via-green-500 to-red-500" },
//                     { href: "/partners/microsoft", text: "Microsoft", icon: "M", bg: "bg-blue-600" }
//                   ].map((item) => (
//                     <li key={item.href}>
//                       <Link
//                         href={item.href}
//                         className="flex items-center py-2 px-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors font-medium"
//                         onClick={handleLinkClick}
//                       >
//                         <div className={`w-6 h-6 ${item.bg} rounded mr-3 flex items-center justify-center`}>
//                           <span className="text-white text-xs font-bold">{item.icon}</span>
//                         </div>
//                         {item.text}
//                       </Link>
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             </div>
//           ) : (
//             // Desktop version - full-width mega menu
//             <div className="max-w-7xl mx-auto px-8 py-8">
//               <div className="grid grid-cols-2 gap-12">
//                 {/* Left side - Team image and heading */}
//                 <div className="flex flex-col">
//                   <div className="bg-gray-100 rounded-lg overflow-hidden mb-4">
//                     <img 
//                       src="/lovable-uploads/cae70504-8c47-4e63-abd8-7b8474980e11.png" 
//                       alt="Tak Devs Team" 
//                       className="w-full h-64 object-cover"
//                     />
//                   </div>
//                   <h2 className="text-2xl font-bold text-gray-900">
//                     Know About Tak Devs
//                   </h2>
//                 </div>

//                 {/* Right side - Navigation links and Platform partnerships */}
//                 <div className="flex justify-between">
//                   {/* Main navigation links - left side */}
//                   <div className="flex flex-col">
//                     <ul className="space-y-3">
//                       <li>
//                         <Link
//                           href="/about"
//                           className="text-gray-700 hover:text-blue-600 font-medium transition-colors text-lg"
//                           onClick={handleLinkClick}
//                         >
//                           About us
//                         </Link>
//                       </li>
//                       <li>
//                         <Link
//                           href="/why-us"
//                           className="text-gray-700 hover:text-blue-600 font-medium transition-colors text-lg"
//                           onClick={handleLinkClick}
//                         >
//                           Why us
//                         </Link>
//                       </li>
//                       <li>
//                         <Link
//                           href="/team"
//                           className="text-gray-700 hover:text-blue-600 font-medium transition-colors text-lg"
//                           onClick={handleLinkClick}
//                         >
//                           Team
//                         </Link>
//                       </li>
//                       <li>
//                         <Link
//                           href="/careers"
//                           className="text-gray-700 hover:text-blue-600 font-medium transition-colors text-lg"
//                           onClick={handleLinkClick}
//                         >
//                           Careers
//                         </Link>
//                       </li>
//                       <li>
//                         <Link
//                           href="/reviews"
//                           className="text-gray-700 hover:text-blue-600 font-medium transition-colors text-lg"
//                           onClick={handleLinkClick}
//                         >
//                           Reviews & Awards
//                         </Link>
//                       </li>
//                     </ul>
//                   </div>

//                   {/* Platform partnerships section - right side */}
//                   <div className="flex flex-col items-end">
//                     <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
//                       Platform partnerships
//                     </h3>
//                     <div className="space-y-3">
//                       <Link
//                         href="/partners/aws"
//                         className="flex items-center text-gray-700 hover:text-blue-600 transition-colors group"
//                         onClick={handleLinkClick}
//                       >
//                         <div className="w-6 h-6 bg-orange-500 rounded mr-3 flex items-center justify-center">
//                           <span className="text-white text-xs font-bold">aws</span>
//                         </div>
//                         <span className="font-medium">AWS</span>
//                       </Link>
//                       <Link
//                         href="/partners/google-cloud"
//                         className="flex items-center text-gray-700 hover:text-blue-600 transition-colors group"
//                         onClick={handleLinkClick}
//                       >
//                         <div className="w-6 h-6 bg-gradient-to-r from-blue-500 via-green-500 to-red-500 rounded mr-3 flex items-center justify-center">
//                           <span className="text-white text-xs font-bold">G</span>
//                         </div>
//                         <span className="font-medium">Google Cloud</span>
//                       </Link>
//                       <Link
//                         href="/partners/microsoft"
//                         className="flex items-center text-gray-700 hover:text-blue-600 transition-colors group"
//                         onClick={handleLinkClick}
//                       >
//                         <div className="w-6 h-6 bg-blue-600 rounded mr-3 flex items-center justify-center">
//                           <span className="text-white text-xs font-bold">M</span>
//                         </div>
//                         <span className="font-medium">Microsoft</span>
//                       </Link>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// };

// export default AboutTD;













"use client"

import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import Link from "next/link";

const AboutTD = ({ onMobileInteraction, mobileVersion }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  let timeoutId;

  // Toggle dropdown state
  const toggleDropdown = (e) => {
    e?.preventDefault();
    setIsOpen(prev => !prev);
  };

  // Close when clicking outside (only for mobile)
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (mobileVersion && dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    if (mobileVersion) {
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [mobileVersion]);

  // Handle link navigation
  const handleLinkClick = () => {
    setIsOpen(false);
    if (mobileVersion && onMobileInteraction) {
      onMobileInteraction();
    }
  };

  // Desktop hover effects
  const handleMouseEnter = () => {
    if (!mobileVersion) {
      clearTimeout(timeoutId);
      setIsOpen(true);
    }
  };

  const handleMouseLeave = () => {
    if (!mobileVersion) {
      timeoutId = setTimeout(() => setIsOpen(false), 200);
    }
  };

  // Clean up timeout
  useEffect(() => {
    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, []);

  return (
    <div 
      className={`relative ${mobileVersion ? 'w-auto' : ''}`}  // Changed from w-full to w-auto
      ref={dropdownRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Dropdown toggle button */}
      <button
        onClick={toggleDropdown}
        className={`flex items-center text-gray-700 hover:text-blue-600 font-medium transition-all duration-200 ${
          mobileVersion 
            ? 'justify-start px-4 py-3 hover:bg-blue-50 rounded-lg'  // Removed w-full and changed justify-between to justify-start
            : 'py-2 px-1 group'
        }`}
        aria-expanded={isOpen}
      >
        <span>About TAK Devs</span>
        <ChevronDown className={`ml-2 h-5 w-5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''} ${mobileVersion ? '' : 'ml-1 h-4 w-4'}`} />
        {!mobileVersion && (
          <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
        )}
      </button>

      {/* Full-width mega menu for desktop, regular dropdown for mobile */}
      {isOpen && (
        <div 
          className={`bg-white shadow-lg z-50 border border-gray-200 ${
            mobileVersion 
              ? "absolute left-0 mt-2 rounded-lg w-[280px]"  // Changed to absolute left-0 and fixed width
              : "fixed left-0 right-0 top-full border-t"
          }`}
          onMouseEnter={!mobileVersion ? () => clearTimeout(timeoutId) : undefined}
          onMouseLeave={!mobileVersion ? handleMouseLeave : undefined}
        >
          {mobileVersion ? (
            // Mobile version - compact dropdown
            <div className="p-4">
              <ul className="space-y-3">
                {[
                  { href: "/AboutTD/About", text: "About us" },  //AboutTD/About
                  { href: "/AboutTD/WhyUs", text: "Why us" },    //AboutTD/WhyUs
                  { href: "/AboutTD/Team", text: "Team" },       //AboutTD/Team
                  { href: "/AboutTD/Careers", text: "Careers" }, //AboutTD/Careers
                  { href: "/AboutTD/Reviews", text: "Reviews & Awards" }  //AboutTD/Reviews
                ].map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block py-2 px-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors font-medium text-left"  // Added text-left
                      onClick={handleLinkClick}
                    >
                      {item.text}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="border-t border-gray-200 my-4"></div>
              
              <div>
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-3 text-left">  {/* Added text-left */}
                  Platform partnerships
                </h3>
                <ul className="space-y-2">
                  {[
                    { href: "/partners/aws", text: "AWS", icon: "aws", bg: "bg-orange-500" },
                    { href: "/partners/google-cloud", text: "Google Cloud", icon: "G", bg: "bg-gradient-to-r from-blue-500 via-green-500 to-red-500" },
                    { href: "/partners/microsoft", text: "Microsoft", icon: "M", bg: "bg-blue-600" }
                  ].map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="flex items-center py-2 px-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors font-medium"
                        onClick={handleLinkClick}
                      >
                        <div className={`w-6 h-6 ${item.bg} rounded mr-3 flex items-center justify-center`}>
                          <span className="text-white text-xs font-bold">{item.icon}</span>
                        </div>
                        {item.text}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            // Desktop version - full-width mega menu (unchanged)
            <div className="max-w-7xl mx-auto px-8 py-8">
              <div className="grid grid-cols-2 gap-12">
                {/* Left side - Team image and heading */}
                <div className="flex flex-col">
                  <div className="bg-gray-100 rounded-lg overflow-hidden mb-4">
                    <img 
                      src="/images/Solutions/dropdown1.jpg" 
                      alt="Tak Devs Team" 
                      className="w-full h-64 object-cover"
                    />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    Know About Tak Devs
                  </h2>
                </div>

                {/* Right side - Navigation links and Platform partnerships */}
                <div className="flex justify-between">
                  {/* Main navigation links - left side */}
                  <div className="flex flex-col">
                    <ul className="space-y-3">
                      <li>
                        <Link
                          href="/AboutTD/About"
                          className="text-gray-700 hover:text-blue-600 font-medium transition-colors text-lg"
                          onClick={handleLinkClick}
                        >
                          About us
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/AboutTD/WhyUs"
                          className="text-gray-700 hover:text-blue-600 font-medium transition-colors text-lg"
                          onClick={handleLinkClick}
                        >
                          Why us
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/AboutTD/Team"
                          className="text-gray-700 hover:text-blue-600 font-medium transition-colors text-lg"
                          onClick={handleLinkClick}
                        >
                          Team
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/AboutTD/Careers"
                          className="text-gray-700 hover:text-blue-600 font-medium transition-colors text-lg"
                          onClick={handleLinkClick}
                        >
                          Careers
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/AboutTD/Reviews"
                          className="text-gray-700 hover:text-blue-600 font-medium transition-colors text-lg"
                          onClick={handleLinkClick}
                        >
                          Reviews & Awards
                        </Link>
                      </li>
                    </ul>
                  </div>

                  {/* Platform partnerships section - right side */}
                  <div className="flex flex-col items-end">
                    <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
                      Platform partnerships
                    </h3>
                    <div className="space-y-3">
                      <Link
                        href="/partners/aws"
                        className="flex items-center text-gray-700 hover:text-blue-600 transition-colors group"
                        onClick={handleLinkClick}
                      >
                        <div className="w-6 h-6 bg-orange-500 rounded mr-3 flex items-center justify-center">
                          <span className="text-white text-xs font-bold">aws</span>
                        </div>
                        <span className="font-medium">AWS</span>
                      </Link>
                      <Link
                        href="/partners/google-cloud"
                        className="flex items-center text-gray-700 hover:text-blue-600 transition-colors group"
                        onClick={handleLinkClick}
                      >
                        <div className="w-6 h-6 bg-gradient-to-r from-blue-500 via-green-500 to-red-500 rounded mr-3 flex items-center justify-center">
                          <span className="text-white text-xs font-bold">G</span>
                        </div>
                        <span className="font-medium">Google Cloud</span>
                      </Link>
                      <Link
                        href="/partners/microsoft"
                        className="flex items-center text-gray-700 hover:text-blue-600 transition-colors group"
                        onClick={handleLinkClick}
                      >
                        <div className="w-6 h-6 bg-blue-600 rounded mr-3 flex items-center justify-center">
                          <span className="text-white text-xs font-bold">M</span>
                        </div>
                        <span className="font-medium">Microsoft</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AboutTD;