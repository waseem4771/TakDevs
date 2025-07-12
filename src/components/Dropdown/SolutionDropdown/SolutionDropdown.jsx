


// "use client"

// import { useState } from "react";
// import { ChevronDown } from "lucide-react";

// const SolutionDropdown = () => {
//   const [isOpen, setIsOpen] = useState(false);

//   const services = [
//     "Web App Development",
//     "Mobile App Development", 
//     "Cloud & DevOps",
//     "UI/UX Design",
//     "Quality Assurance & Software Testing"
//   ];

//   const industryFocus = [
//     "Industry Manufacturing",
//     "Transportation Logistics",
//     "Healthcare", 
//     "Banks & Insurance",
//     "Consulting Providers",
//     "Non Profit",
//     "View all"
//   ];

//   return (
//     <div 
//       className="relative"
//       onMouseEnter={() => window.innerWidth >= 1024 && setIsOpen(true)}
//       onMouseLeave={() => window.innerWidth >= 1024 && setIsOpen(false)}
//     >
//       <button
//         className="flex items-center text-foreground hover:text-primary font-medium transition-all duration-300 py-2 px-1 group"
//         onClick={() => setIsOpen(!isOpen)}
//       >
//         Solutions
//         <ChevronDown className={`ml-1 h-4 w-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
//         <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
//       </button>

//       {/* Dropdown Menu */}
//       {isOpen && (
//         <div className="fixed left-0 right-0 top-full mt-0 bg-background shadow-2xl z-50 border-b border-border">
//           <div className="flex flex-col lg:flex-row min-h-[400px]">
//             {/* Left Image Section */}
//             <div className="w-full lg:w-1/3 bg-muted min-h-[200px] lg:min-h-[400px] relative">
//               <img 
//                 src="/images/Solutions/dropdown1.jpg" 
//                 alt="TAK Devs team meeting" 
//                 className="w-full h-full object-cover"
//               />
//               {/* Services Tak Devs Offer text overlay */}
//               <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white p-4">
//                 <h2 className="text-xl font-bold">Services Tak Devs Offer</h2>
//               </div>
//             </div>
            
//             {/* Right Content Section with Background */}
//             <div className="w-full lg:w-2/3 p-6 lg:p-8 relative">
//               {/* Background Pattern */}
//               <div className="absolute inset-0 opacity-5 bg-gradient-to-br from-primary to-accent"></div>
              
//               <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
//                 {/* Services Column */}
//                 <div className="relative p-4 rounded-lg bg-cover bg-center" style={{ backgroundImage: 'url(/images/Awards/award1.jpeg)' }}>
//                   {/* Added light white overlay (20% opacity) */}
//                   <div className="absolute inset-0 bg-white/20 backdrop-blur-[1px] rounded-lg"></div>
//                   <div className="relative z-10">
//                     <h3 className="text-lg font-semibold text-foreground mb-4">Services</h3>
//                     <ul className="space-y-2">
//                       {services.map((service, index) => (
//                         <li key={index}>
//                           <a 
//                             href="#" 
//                             className={`block text-sm transition-colors duration-200 hover:text-primary ${
//                               index === 0 ? 'text-primary font-medium' : 'text-gray-800'
//                             }`}
//                           >
//                             {service}
//                           </a>
//                         </li>
//                       ))}
//                     </ul>
//                   </div>
//                 </div>

//                 {/* Industry Focus Column */}
//                 <div>
//                   <div className="flex items-center mb-4">
//                     <div className="w-8 h-8 rounded-full border-2 border-primary flex items-center justify-center mr-3">
//                       <div className="w-3 h-3 bg-primary rounded-full"></div>
//                     </div>
//                     <h3 className="text-lg font-semibold text-foreground">Industry Focus</h3>
//                   </div>
//                   <ul className="space-y-2">
//                     {industryFocus.map((industry, index) => (
//                       <li key={index}>
//                         <a 
//                           href="#" 
//                           className={`block text-sm transition-colors duration-200 hover:text-primary ${
//                             industry === 'View all' ? 'text-primary font-medium' : 'text-muted-foreground'
//                           }`}
//                         >
//                           {industry}
//                         </a>
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default SolutionDropdown;















// "use client"

// import { useState, useRef, useEffect } from "react";
// import { ChevronDown } from "lucide-react";

// const SolutionDropdown = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const dropdownRef = useRef(null);
//   let timeoutId;

//   const services = [
//     "Web App Development",
//     "Mobile App Development", 
//     "Cloud & DevOps",
//     "UI/UX Design",
//     "Quality Assurance & Software Testing"
//   ];

//   const industryFocus = [
//     "Industry Manufacturing",
//     "Transportation Logistics",
//     "Healthcare", 
//     "Banks & Insurance",
//     "Consulting Providers",
//     "Non Profit",
//     "View all"
//   ];

//   // Clear timeout when component unmounts
//   useEffect(() => {
//     return () => {
//       if (timeoutId) clearTimeout(timeoutId);
//     };
//   }, []);

//   const handleMouseEnter = () => {
//     if (window.innerWidth >= 1024) {
//       if (timeoutId) clearTimeout(timeoutId);
//       setIsOpen(true);
//     }
//   };

//   const handleMouseLeave = () => {
//     if (window.innerWidth >= 1024) {
//       // Add 300ms delay before closing
//       timeoutId = setTimeout(() => {
//         setIsOpen(false);
//       }, 300);
//     }
//   };

//   return (
//     <div 
//       className="relative"
//       onMouseEnter={handleMouseEnter}
//       onMouseLeave={handleMouseLeave}
//       ref={dropdownRef}
//     >
//       <button
//         className="flex items-center text-foreground hover:text-primary font-medium transition-all duration-300 py-2 px-1 group"
//         onClick={() => setIsOpen(!isOpen)}
//       >
//         Solutions
//         <ChevronDown className={`ml-1 h-4 w-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
//         <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
//       </button>

//       {/* Dropdown Menu */}
//       {isOpen && (
//         <div 
//           className="fixed left-0 right-0 top-full mt-0 bg-background shadow-2xl z-50 border-b border-border"
//           onMouseEnter={() => clearTimeout(timeoutId)}
//           onMouseLeave={handleMouseLeave}
//         >
//           <div className="flex flex-col lg:flex-row min-h-[400px]">
//             {/* Left Image Section */}
//             <div className="w-full lg:w-1/3 bg-muted min-h-[200px] lg:min-h-[400px] relative">
//               <img 
//                 src="/images/Solutions/dropdown1.jpg" 
//                 alt="TAK Devs team meeting" 
//                 className="w-full h-full object-cover"
//               />
//               {/* Services Tak Devs Offer text overlay */}
//               <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white p-4">
//                 <h2 className="text-xl font-bold">Services Tak Devs Offer</h2>
//               </div>
//             </div>
            
//             {/* Right Content Section with Background */}
//             <div className="w-full lg:w-2/3 p-6 lg:p-8 relative">
//               {/* Background Pattern */}
//               <div className="absolute inset-0 opacity-5 bg-gradient-to-br from-primary to-accent"></div>
              
//               <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
//                 {/* Services Column */}
//                 <div className="relative p-4 rounded-lg bg-cover bg-center" style={{ backgroundImage: 'url(/images/Awards/award1.jpeg)' }}>
//                   {/* Added light white overlay (20% opacity) */}
//                   <div className="absolute inset-0 bg-white/20 backdrop-blur-[1px] rounded-lg"></div>
//                   <div className="relative z-10">
//                     <h3 className="text-lg font-semibold text-foreground mb-4">Services</h3>
//                     <ul className="space-y-2">
//                       {services.map((service, index) => (
//                         <li key={index}>
//                           <a 
//                             href="#" 
//                             className={`block text-sm transition-colors duration-200 hover:text-primary ${
//                               index === 0 ? 'text-primary font-medium' : 'text-gray-800'
//                             }`}
//                           >
//                             {service}
//                           </a>
//                         </li>
//                       ))}
//                     </ul>
//                   </div>
//                 </div>

//                 {/* Industry Focus Column */}
//                 <div>
//                   <div className="flex items-center mb-4">
//                     <div className="w-8 h-8 rounded-full border-2 border-primary flex items-center justify-center mr-3">
//                       <div className="w-3 h-3 bg-primary rounded-full"></div>
//                     </div>
//                     <h3 className="text-lg font-semibold text-foreground">Industry Focus</h3>
//                   </div>
//                   <ul className="space-y-2">
//                     {industryFocus.map((industry, index) => (
//                       <li key={index}>
//                         <a 
//                           href="#" 
//                           className={`block text-sm transition-colors duration-200 hover:text-primary ${
//                             industry === 'View all' ? 'text-primary font-medium' : 'text-muted-foreground'
//                           }`}
//                         >
//                           {industry}
//                         </a>
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default SolutionDropdown;





// ----------------------------------




// "use client"

// import { useState, useRef, useEffect } from "react";
// import { ChevronDown, X } from "lucide-react";
// import Image from "next/image";

// const SolutionDropdown = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const dropdownRef = useRef(null);
//   let timeoutId;

//   const services = [
//     "Web App Development",
//     "Mobile App Development", 
//     "Cloud & DevOps",
//     "UI/UX Design",
//     "Quality Assurance & Software Testing"
//   ];

//   const industryFocus = [
//     "Industry Manufacturing",
//     "Transportation Logistics",
//     "Healthcare", 
//     "Banks & Insurance",
//     "Consulting Providers",
//     "Non Profit",
//     "View all"
//   ];

//   // Clear timeout when component unmounts
//   useEffect(() => {
//     return () => {
//       if (timeoutId) clearTimeout(timeoutId);
//     };
//   }, []);

//   const handleMouseEnter = () => {
//     if (window.innerWidth >= 1024) { // Desktop only
//       if (timeoutId) clearTimeout(timeoutId);
//       setIsOpen(true);
//     }
//   };

//   const handleMouseLeave = () => {
//     if (window.innerWidth >= 1024) { // Desktop only
//       timeoutId = setTimeout(() => {
//         setIsOpen(false);
//       }, 300);
//     }
//   };

//   const toggleDropdown = () => {
//     if (window.innerWidth < 1024) { // Mobile only
//       setIsOpen(!isOpen);
//     }
//   };

//   // Close dropdown when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//         setIsOpen(false);
//       }
//     };

//     document.addEventListener("mousedown", handleClickOutside);
//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//     };
//   }, []);

//   return (
//     <div 
//       className="relative"
//       onMouseEnter={handleMouseEnter}
//       onMouseLeave={handleMouseLeave}
//       ref={dropdownRef}
//     >
//       <button
//         className="flex items-center text-foreground hover:text-primary font-medium transition-all duration-300 py-2 px-1 group"
//         onClick={toggleDropdown}
//         aria-expanded={isOpen}
//         aria-haspopup="true"
//       >
//         Solutions
//         <ChevronDown className={`ml-1 h-4 w-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
//         <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
//       </button>

//       {/* Dropdown Menu */}
//       {isOpen && (
//         <div 
//           className={`lg:fixed left-0 right-0 top-full mt-0 bg-background shadow-2xl z-50 border-b border-border ${
//             window.innerWidth < 1024 ? "relative mt-2 rounded-lg border" : ""
//           }`}
//           onMouseEnter={() => clearTimeout(timeoutId)}
//           onMouseLeave={handleMouseLeave}
//         >
//           {/* Mobile close button */}
//           {window.innerWidth < 1024 && (
//             <button 
//               onClick={() => setIsOpen(false)}
//               className="absolute top-2 right-2 p-1 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
//               aria-label="Close menu"
//             >
//               <X className="h-5 w-5 text-gray-600" />
//             </button>
//           )}

//           <div className={`flex flex-col lg:flex-row ${
//             window.innerWidth < 1024 ? "max-h-[80vh] overflow-y-auto" : "min-h-[400px]"
//           }`}>
//             {/* Left Image Section - Hidden on mobile */}
//             <div className="hidden lg:block w-full lg:w-1/3 bg-muted min-h-[200px] lg:min-h-[400px] relative">
//               <Image 
//                 src="/images/Solutions/dropdown1.jpg" 
//                 alt="TAK Devs team meeting" 
//                 fill
//                 className="object-cover"
//                 priority
//               />
//               <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white p-4">
//                 <h2 className="text-xl font-bold">Services Tak Devs Offer</h2>
//               </div>
//             </div>
            
//             {/* Right Content Section */}
//             <div className="w-full lg:w-2/3 p-4 lg:p-8 relative">
//               {/* Background Pattern - Desktop only */}
//               {window.innerWidth >= 1024 && (
//                 <div className="absolute inset-0 opacity-5 bg-gradient-to-br from-primary to-accent"></div>
//               )}
              
//               <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8">
//                 {/* Services Column */}
//                 <div className={`relative p-4 rounded-lg ${
//                   window.innerWidth >= 1024 ? "bg-cover bg-center" : "bg-gray-50"
//                 }`} 
//                 style={window.innerWidth >= 1024 ? { backgroundImage: 'url(/images/Awards/award1.jpeg)' } : {}}
//                 >
//                   {window.innerWidth >= 1024 && (
//                     <div className="absolute inset-0 bg-white/20 backdrop-blur-[1px] rounded-lg"></div>
//                   )}
//                   <div className="relative z-10">
//                     <h3 className="text-lg font-semibold text-foreground mb-4">Services</h3>
//                     <ul className="space-y-2">
//                       {services.map((service, index) => (
//                         <li key={index}>
//                           <a 
//                             href="#" 
//                             className={`block text-sm transition-colors duration-200 hover:text-primary ${
//                               index === 0 ? 'text-primary font-medium' : 'text-gray-800'
//                             }`}
//                             onClick={() => setIsOpen(false)}
//                           >
//                             {service}
//                           </a>
//                         </li>
//                       ))}
//                     </ul>
//                   </div>
//                 </div>

//                 {/* Industry Focus Column */}
//                 <div>
//                   <div className="flex items-center mb-4">
//                     <div className="w-8 h-8 rounded-full border-2 border-primary flex items-center justify-center mr-3">
//                       <div className="w-3 h-3 bg-primary rounded-full"></div>
//                     </div>
//                     <h3 className="text-lg font-semibold text-foreground">Industry Focus</h3>
//                   </div>
//                   <ul className="space-y-2">
//                     {industryFocus.map((industry, index) => (
//                       <li key={index}>
//                         <a 
//                           href="#" 
//                           className={`block text-sm transition-colors duration-200 hover:text-primary ${
//                             industry === 'View all' ? 'text-primary font-medium' : 'text-muted-foreground'
//                           }`}
//                           onClick={() => setIsOpen(false)}
//                         >
//                           {industry}
//                         </a>
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default SolutionDropdown;















// "use client"

// import { useState, useRef, useEffect } from "react";
// import { ChevronDown, X } from "lucide-react";
// import Image from "next/image";
// import Link from "next/link";

// const SolutionDropdown = ({ onMobileInteraction }) => {
//   const [isOpen, setIsOpen] = useState(false);
//   const dropdownRef = useRef(null);
//   let timeoutId;

//   const services = [
//     { name: "Web App Development", href: "/services/web-development" },
//     { name: "Mobile App Development", href: "/services/mobile-development" },
//     { name: "Cloud & DevOps", href: "/services/devops" },
//     { name: "UI/UX Design", href: "/services/design" },
//     { name: "Quality Assurance & Testing", href: "/services/qa" }
//   ];

//   const industryFocus = [
//     { name: "Industry Manufacturing", href: "/industries/manufacturing" },
//     { name: "Transportation Logistics", href: "/industries/logistics" },
//     { name: "Healthcare", href: "/industries/healthcare" },
//     { name: "Banks & Insurance", href: "/industries/finance" },
//     { name: "Consulting Providers", href: "/industries/consulting" },
//     { name: "Non Profit", href: "/industries/nonprofit" },
//     { name: "View all industries", href: "/industries", highlight: true }
//   ];

//   // Clean up timeouts
//   useEffect(() => {
//     return () => {
//       if (timeoutId) clearTimeout(timeoutId);
//     };
//   }, []);

//   // Desktop hover handlers
//   const handleMouseEnter = () => {
//     if (window.innerWidth >= 1024) {
//       if (timeoutId) clearTimeout(timeoutId);
//       setIsOpen(true);
//     }
//   };

//   const handleMouseLeave = () => {
//     if (window.innerWidth >= 1024) {
//       timeoutId = setTimeout(() => setIsOpen(false), 300);
//     }
//   };

//   // Mobile click handler
//   const toggleDropdown = (e) => {
//     if (window.innerWidth < 1024) {
//       e?.preventDefault();
//       setIsOpen(!isOpen);
//       if (onMobileInteraction) onMobileInteraction();
//     }
//   };

//   // Close when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//         setIsOpen(false);
//       }
//     };

//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   // Close dropdown on route change
//   const handleLinkClick = () => {
//     setIsOpen(false);
//   };

//   return (
//     <div 
//       className="relative"
//       onMouseEnter={handleMouseEnter}
//       onMouseLeave={handleMouseLeave}
//       ref={dropdownRef}
//     >
//       <button
//         onClick={toggleDropdown}
//         className="flex items-center text-gray-700 hover:text-blue-600 font-medium transition-all duration-300 py-2 px-1 group"
//         aria-expanded={isOpen}
//         aria-haspopup="menu"
//       >
//         Solutions
//         <ChevronDown className={`ml-1 h-4 w-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
//         <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
//       </button>

//       {/* Dropdown Menu */}
//       {isOpen && (
//         <div 
//           className={`bg-white shadow-xl z-50 ${
//             window.innerWidth < 1024 
//               ? "relative mt-2 rounded-lg border border-gray-200 max-h-[80vh] overflow-y-auto" 
//               : "fixed left-0 right-0 top-full mt-0 border-b border-gray-200 min-h-[400px]"
//           }`}
//           onMouseEnter={() => clearTimeout(timeoutId)}
//           onMouseLeave={handleMouseLeave}
//           role="menu"
//         >
//           {/* Mobile close button */}
//           {window.innerWidth < 1024 && (
//             <button 
//               onClick={() => setIsOpen(false)}
//               className="absolute top-3 right-3 p-1 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
//               aria-label="Close menu"
//             >
//               <X className="h-5 w-5 text-gray-600" />
//             </button>
//           )}

//           <div className={`flex flex-col ${window.innerWidth >= 1024 ? "lg:flex-row" : ""}`}>
//             {/* Image Section - Desktop only */}
//             {window.innerWidth >= 1024 && (
//               <div className="w-full lg:w-1/3 bg-gray-100 min-h-[400px] relative">
//                 <Image 
//                   src="/images/Solutions/dropdown1.jpg" 
//                   alt="TAK Devs team collaborating" 
//                   fill
//                   className="object-cover"
//                   priority
//                 />
//                 <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white p-6">
//                   <h2 className="text-xl font-bold">Custom Solutions for Your Business</h2>
//                   <p className="mt-2 text-sm opacity-90">Tailored software solutions to drive your business forward</p>
//                 </div>
//               </div>
//             )}
            
//             {/* Content Section */}
//             <div className={`p-6 ${window.innerWidth >= 1024 ? "lg:w-2/3 lg:p-8" : ""}`}>
//               <div className={`grid gap-8 ${window.innerWidth >= 1024 ? "md:grid-cols-2" : ""}`}>
//                 {/* Services Column */}
//                 <div>
//                   <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
//                     <svg className="w-5 h-5 mr-2 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
//                       <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
//                     </svg>
//                     Our Services
//                   </h3>
//                   <ul className="space-y-3">
//                     {services.map((service, index) => (
//                       <li key={index}>
//                         <Link
//                           href={service.href}
//                           className={`block text-sm transition-colors duration-200 hover:text-blue-600 ${
//                             index === 0 ? 'text-blue-600 font-medium' : 'text-gray-700'
//                           }`}
//                           onClick={handleLinkClick}
//                         >
//                           {service.name}
//                         </Link>
//                       </li>
//                     ))}
//                   </ul>
//                 </div>

//                 {/* Industries Column */}
//                 <div>
//                   <div className="flex items-center mb-4">
//                     <div className="w-8 h-8 rounded-full border-2 border-blue-600 flex items-center justify-center mr-3">
//                       <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
//                     </div>
//                     <h3 className="text-lg font-semibold text-gray-800">Industry Expertise</h3>
//                   </div>
//                   <ul className="space-y-3">
//                     {industryFocus.map((industry, index) => (
//                       <li key={index}>
//                         <Link
//                           href={industry.href}
//                           className={`block text-sm transition-colors duration-200 hover:text-blue-600 ${
//                             industry.highlight ? 'text-blue-600 font-medium' : 'text-gray-700'
//                           }`}
//                           onClick={handleLinkClick}
//                         >
//                           {industry.name}
//                         </Link>
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               </div>

//               {/* CTA Section - Mobile only */}
//               {window.innerWidth < 1024 && (
//                 <div className="mt-8 pt-6 border-t border-gray-200">
//                   <Link
//                     href="/contact"
//                     className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-medium transition-colors duration-200"
//                     onClick={handleLinkClick}
//                   >
//                     Get a Free Consultation
//                   </Link>
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default SolutionDropdown;











// "use client"

// import { useState, useRef, useEffect } from "react";
// import { ChevronDown, ChevronUp, X } from "lucide-react";
// import Image from "next/image";
// import Link from "next/link";

// const SolutionDropdown = ({ onMobileInteraction }) => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [isClient, setIsClient] = useState(false);
//   const dropdownRef = useRef(null);
//   let timeoutId;

//   const services = [
//     { name: "Web App Development", href: "/services/web-development" },
//     { name: "Mobile App Development", href: "/services/mobile-development" },
//     { name: "Cloud & DevOps", href: "/services/devops" },
//     { name: "UI/UX Design", href: "/services/design" },
//     { name: "Quality Assurance & Testing", href: "/services/qa" }
//   ];

//   const industries = [ // Changed from industryFocus to industries
//     { name: "Industry Manufacturing", href: "/industries/manufacturing" },
//     { name: "Transportation Logistics", href: "/industries/logistics" },
//     { name: "Healthcare", href: "/industries/healthcare" },
//     { name: "Banks & Insurance", href: "/industries/finance" },
//     { name: "Consulting Providers", href: "/industries/consulting" },
//     { name: "Non Profit", href: "/industries/nonprofit" },
//     { name: "View all industries", href: "/industries", highlight: true }
//   ];

//   useEffect(() => {
//     setIsClient(true);
//     return () => {
//       if (timeoutId) clearTimeout(timeoutId);
//     };
//   }, []);

//   const handleMouseEnter = () => {
//     if (isClient && window.innerWidth >= 1024) {
//       if (timeoutId) clearTimeout(timeoutId);
//       setIsOpen(true);
//     }
//   };

//   const handleMouseLeave = () => {
//     if (isClient && window.innerWidth >= 1024) {
//       timeoutId = setTimeout(() => setIsOpen(false), 300);
//     }
//   };

//   const toggleDropdown = (e) => {
//     if (isClient && window.innerWidth < 1024) {
//       e?.preventDefault();
//       setIsOpen(!isOpen);
//       if (onMobileInteraction) onMobileInteraction();
//     }
//   };

//   useEffect(() => {
//     if (!isClient) return;

//     const handleClickOutside = (event) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//         setIsOpen(false);
//       }
//     };

//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, [isClient]);

//   const handleLinkClick = () => {
//     setIsOpen(false);
//   };

//   if (!isClient) {
//     return (
//       <div className="relative">
//         <button className="flex items-center text-gray-700 font-medium py-2 px-1">
//           Solutions
//           <ChevronDown className="ml-1 h-4 w-4" />
//         </button>
//       </div>
//     );
//   }

//   return (
//     <div 
//       className="relative"
//       onMouseEnter={handleMouseEnter}
//       onMouseLeave={handleMouseLeave}
//       ref={dropdownRef}
//     >
//       <button
//         onClick={toggleDropdown}
//         className="flex items-center text-gray-700 hover:text-blue-600 font-medium transition-all duration-300 py-2 px-1 group"
//         aria-expanded={isOpen}
//         aria-haspopup="menu"
//       >
//         Solutions
//         {window.innerWidth < 1024 ? (
//           isOpen ? (
//             <ChevronUp className="ml-1 h-5 w-5" />
//           ) : (
//             <ChevronDown className="ml-1 h-5 w-5" />
//           )
//         ) : (
//           <ChevronDown className={`ml-1 h-4 w-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
//         )}
//         {window.innerWidth >= 1024 && (
//           <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
//         )}
//       </button>

//       {isOpen && (
//         <div 
//           className={`bg-white shadow-xl z-50 ${
//             window.innerWidth < 1024 
//               ? "relative mt-2 rounded-lg border border-gray-200" 
//               : "fixed left-0 right-0 top-full mt-0 border-b border-gray-200 min-h-[400px]"
//           }`}
//           onMouseEnter={() => clearTimeout(timeoutId)}
//           onMouseLeave={handleMouseLeave}
//           role="menu"
//         >
//           {window.innerWidth < 1024 ? (
//             <div className="px-4 py-2">
//               <ul className="space-y-2">
//                 {services.map((service, index) => (
//                   <li key={index}>
//                     <Link
//                       href={service.href}
//                       className="block py-2 text-gray-700 hover:text-blue-600 transition-colors"
//                       onClick={handleLinkClick}
//                     >
//                       {service.name}
//                     </Link>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           ) : (
//             <>
//               <div className="flex flex-col lg:flex-row">
//                 <div className="w-full lg:w-1/3 bg-gray-100 min-h-[400px] relative">
//                   <Image 
//                     src="/images/Solutions/dropdown1.jpg" 
//                     alt="TAK Devs team collaborating" 
//                     fill
//                     className="object-cover"
//                     priority
//                   />
//                   <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white p-6">
//                     <h2 className="text-xl font-bold">Custom Solutions for Your Business</h2>
//                     <p className="mt-2 text-sm opacity-90">Tailored software solutions to drive your business forward</p>
//                   </div>
//                 </div>
                
//                 <div className="w-full lg:w-2/3 p-8">
//                   <div className="grid md:grid-cols-2 gap-8">
//                     <div>
//                       <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
//                         <svg className="w-5 h-5 mr-2 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
//                           <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
//                         </svg>
//                         Our Services
//                       </h3>
//                       <ul className="space-y-3">
//                         {services.map((service, index) => (
//                           <li key={index}>
//                             <Link
//                               href={service.href}
//                               className={`block text-sm transition-colors duration-200 hover:text-blue-600 ${
//                                 index === 0 ? 'text-blue-600 font-medium' : 'text-gray-700'
//                               }`}
//                               onClick={handleLinkClick}
//                             >
//                               {service.name}
//                             </Link>
//                           </li>
//                         ))}
//                       </ul>
//                     </div>

//                     <div>
//                       <div className="flex items-center mb-4">
//                         <div className="w-8 h-8 rounded-full border-2 border-blue-600 flex items-center justify-center mr-3">
//                           <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
//                         </div>
//                         <h3 className="text-lg font-semibold text-gray-800">Industry Expertise</h3>
//                       </div>
//                       <ul className="space-y-3">
//                         {industries.map((industry, index) => ( // Changed from industryFocus to industries
//                           <li key={index}>
//                             <Link
//                               href={industry.href}
//                               className={`block text-sm transition-colors duration-200 hover:text-blue-600 ${
//                                 industry.highlight ? 'text-blue-600 font-medium' : 'text-gray-700'
//                               }`}
//                               onClick={handleLinkClick}
//                             >
//                               {industry.name}
//                             </Link>
//                           </li>
//                         ))}
//                       </ul>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </>
//           )}
//         </div>
//       )}
//     </div>
//   );
// };

// export default SolutionDropdown;




// "use client"

// import { useState, useRef, useEffect } from "react";
// import { ChevronDown, ChevronUp, X } from "lucide-react";
// import Image from "next/image";
// import Link from "next/link";

// const SolutionDropdown = ({ onMobileInteraction }) => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [isClient, setIsClient] = useState(false);
//   const dropdownRef = useRef(null);
//   let timeoutId;

  

//   const services = [
//     { name: "Web App Development", href: "/services/WebAppDevelopment" },
//     { name: "Mobile App Development", href: "/services/mobile-development" },
//     { name: "Cloud & DevOps", href: "/services/devops" },
//     { name: "UI/UX Design", href: "/services/design" },
//     { name: "Quality Assurance & Testing", href: "/services/qa" }
//   ];

//   const industries = [
//     { name: "Industry Manufacturing", href: "/industries/manufacturing" },
//     { name: "Transportation Logistics", href: "/industries/logistics" },
//     { name: "Healthcare", href: "/industries/healthcare" },
//     { name: "Banks & Insurance", href: "/industries/finance" },
//     { name: "Consulting Providers", href: "/industries/consulting" },
//     { name: "Non Profit", href: "/industries/nonprofit" },
//     { name: "View all industries", href: "/industries", highlight: true }
//   ];

//   useEffect(() => {
//     setIsClient(true);
//     return () => {
//       if (timeoutId) clearTimeout(timeoutId);
//     };
//   }, []);

//   const handleMouseEnter = () => {
//     if (isClient && window.innerWidth >= 1024) {
//       if (timeoutId) clearTimeout(timeoutId);
//       setIsOpen(true);
//     }
//   };

//   const handleMouseLeave = () => {
//     if (isClient && window.innerWidth >= 1024) {
//       timeoutId = setTimeout(() => setIsOpen(false), 300);
//     }
//   };

//   const toggleDropdown = (e) => {
//     if (isClient && window.innerWidth < 1024) {
//       e?.preventDefault();
//       setIsOpen(!isOpen);
//       if (onMobileInteraction) onMobileInteraction();
//     }
//   };

//   useEffect(() => {
//     if (!isClient) return;

//     const handleClickOutside = (event) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//         setIsOpen(false);
//       }
//     };

//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, [isClient]);

//   const handleLinkClick = () => {
//     setIsOpen(false);
//   };

//   if (!isClient) {
//     return (
//       <div className="relative">
//         <button className="flex items-center text-gray-700 font-medium py-2 px-1">
//           Solutions
//           <ChevronDown className="ml-1 h-4 w-4" />
//         </button>
//       </div>
//     );
//   }

//   return (
//     <div 
//       className="relative"
//       onMouseEnter={handleMouseEnter}
//       onMouseLeave={handleMouseLeave}
//       ref={dropdownRef}
//     >
//       <button
//         onClick={toggleDropdown}
//         className="flex items-center text-gray-700 hover:text-blue-600 font-medium transition-all duration-300 py-2 px-1 group"
//         aria-expanded={isOpen}
//         aria-haspopup="menu"
//       >
//         Solutions
//         {window.innerWidth < 1024 ? (
//           isOpen ? (
//             <ChevronUp className="ml-1 h-5 w-5" />
//           ) : (
//             <ChevronDown className="ml-1 h-5 w-5" />
//           )
//         ) : (
//           <ChevronDown className={`ml-1 h-4 w-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
//         )}
//         {window.innerWidth >= 1024 && (
//           <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
//         )}
//       </button>

//       {isOpen && (
//         <div 
//           className={`bg-white shadow-xl z-50 ${
//             window.innerWidth < 1024 
//               ? "relative mt-2 rounded-lg border border-gray-200" 
//               : "fixed left-0 right-0 top-full mt-0 border-b border-gray-200 min-h-[400px]"
//           }`}
//           onMouseEnter={() => clearTimeout(timeoutId)}
//           onMouseLeave={handleMouseLeave}
//           role="menu"
//         >
//           {window.innerWidth < 1024 ? (
//             <div className="px-4 py-2">
//               <ul className="space-y-2">
//                 {services.map((service, index) => (
//                   <li key={index}>
//                     <Link
//                       href={service.href}
//                       className="block py-2 text-gray-700 hover:text-blue-600 transition-colors"
//                       onClick={handleLinkClick}
//                     >
//                       {service.name}
//                     </Link>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           ) : (
//             <>
//               <div className="flex flex-col lg:flex-row">
//                 <div className="w-full lg:w-1/3 bg-gray-100 min-h-[400px] relative">
//                   <Image 
//                     src="/images/Solutions/dropdown1.jpg" 
//                     alt="TAK Devs team collaborating" 
//                     fill
//                     className="object-cover"
//                     priority
//                   />
//                   <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white p-6">
//                     <h2 className="text-xl font-bold">Custom Solutions for Your Business</h2>
//                     {/* <p className="mt-2 text-sm opacity-90">Tailored software solutions to drive your business forward</p> */}
//                   </div>
//                 </div>
                
//                 <div className="w-full lg:w-2/3 p-8">
//                   <div className="grid md:grid-cols-2 gap-8">
//                     <div className="relative p-4 rounded-lg bg-cover bg-center" 
//                       style={{ backgroundImage: 'url(/images/Awards/award1.jpeg)' }}>
//                       <div className="absolute inset-0 bg-white/20 backdrop-blur-[1px] rounded-lg"></div>
//                       <div className="relative z-10">
//                         <h3 className="text-lg font-semibold text-gray-800 mb-4">Services</h3>
//                         <ul className="space-y-3">
//                           {services.map((service, index) => (
//                             <li key={index}>
//                               <Link
//                                 href={service.href}
//                                 className={`block text-sm transition-colors duration-200 hover:text-blue-600 ${
//                                   index === 0 ? 'text-blue-600 font-medium' : 'text-gray-700'
//                                 }`}
//                                 onClick={handleLinkClick}
//                               >
//                                 {service.name}
//                               </Link>
//                             </li>
//                           ))}
//                         </ul>
//                       </div>
//                     </div>

//                     <div>
//                       <div className="flex items-center mb-4">
//                         <div className="w-8 h-8 rounded-full border-2 border-blue-600 flex items-center justify-center mr-3">
//                           <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
//                         </div>
//                         <h3 className="text-lg font-semibold text-gray-800">Industry Expertise</h3>
//                       </div>
//                       <ul className="space-y-3">
//                         {industries.map((industry, index) => (
//                           <li key={index}>
//                             <Link
//                               href={industry.href}
//                               className={`block text-sm transition-colors duration-200 hover:text-blue-600 ${
//                                 industry.highlight ? 'text-blue-600 font-medium' : 'text-gray-700'
//                               }`}
//                               onClick={handleLinkClick}
//                             >
//                               {industry.name}
//                             </Link>
//                           </li>
//                         ))}
//                       </ul>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </>
//           )}
//         </div>
//       )}
//     </div>
//   );
// };

// export default SolutionDropdown;









"use client"

import { useState, useRef, useEffect } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

const SolutionDropdown = ({ onMobileInteraction }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const dropdownRef = useRef(null);
  const router = useRouter();
  let timeoutId;

  const services = [
    { name: "Web App Development", href: "/services/WebAppDevelopment" },
    { name: "Mobile App Development", href: "/services/MobileDevelopment" },
    { name: "Cloud & DevOps", href: "/services/Devops" },
    { name: "UI/UX Design", href: "/services/Design" },
    { name: "Quality Assurance & Testing", href: "/services/Testing" }
  ];

  const industries = [
    { name: "Industry Manufacturing", href: "/industries/manufacturing" },
    { name: "Transportation Logistics", href: "/industries/logistics" },
    { name: "Healthcare", href: "/industries/healthcare" },
    { name: "Banks & Insurance", href: "/industries/finance" },
    { name: "Consulting Providers", href: "/industries/consulting" },
    { name: "Non Profit", href: "/industries/nonprofit" },
    { name: "View all industries", href: "/industries", highlight: true }
  ];

  useEffect(() => {
    setIsClient(true);
    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, []);

  const handleMouseEnter = () => {
    if (isClient && window.innerWidth >= 1024) {
      if (timeoutId) clearTimeout(timeoutId);
      setIsOpen(true);
    }
  };

  const handleMouseLeave = () => {
    if (isClient && window.innerWidth >= 1024) {
      timeoutId = setTimeout(() => setIsOpen(false), 300);
    }
  };

  const toggleDropdown = (e) => {
    if (isClient && window.innerWidth < 1024) {
      e?.preventDefault();
      setIsOpen(!isOpen);
      if (onMobileInteraction) onMobileInteraction();
    }
  };

  useEffect(() => {
    if (!isClient) return;

    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isClient]);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
    router.push(href);
  };

  if (!isClient) {
    return (
      <div className="relative">
        <button className="flex items-center text-gray-700 font-medium py-2 px-1">
          Solutions
          <ChevronDown className="ml-1 h-4 w-4" />
        </button>
      </div>
    );
  }

  return (
    <div 
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      ref={dropdownRef}
    >
      <button
        onClick={toggleDropdown}
        className="flex items-center text-gray-700 hover:text-blue-600 font-medium transition-all duration-300 py-2 px-1 group"
        aria-expanded={isOpen}
        aria-haspopup="menu"
      >
        Solutions
        {window.innerWidth < 1024 ? (
          isOpen ? (
            <ChevronUp className="ml-1 h-5 w-5" />
          ) : (
            <ChevronDown className="ml-1 h-5 w-5" />
          )
        ) : (
          <ChevronDown className={`ml-1 h-4 w-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
        )}
        {window.innerWidth >= 1024 && (
          <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
        )}
      </button>

      {isOpen && (
        <div 
          className={`bg-white shadow-xl z-50 ${
            window.innerWidth < 1024 
              ? "relative mt-2 rounded-lg border border-gray-200" 
              : "fixed left-0 right-0 top-full mt-0 border-b border-gray-200 min-h-[400px]"
          }`}
          onMouseEnter={() => clearTimeout(timeoutId)}
          onMouseLeave={handleMouseLeave}
          role="menu"
        >
          {window.innerWidth < 1024 ? (
            <div className="px-4 py-2">
              <ul className="space-y-2">
                {services.map((service, index) => (
                  <li key={index}>
                    <Link
                      href={service.href}
                      onClick={(e) => handleLinkClick(e, service.href)}
                      className="block py-2 text-gray-700 hover:text-blue-600 transition-colors"
                    >
                      {service.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <>
              <div className="flex flex-col lg:flex-row">
                <div className="w-full lg:w-1/3 bg-gray-100 min-h-[400px] relative">
                  <Image 
                    src="/images/Solutions/dropdown1.jpg" 
                    alt="TAK Devs team collaborating" 
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white p-6">
                    <h2 className="text-xl font-bold">Custom Solutions for Your Business</h2>
                  </div>
                </div>
                
                <div className="w-full lg:w-2/3 p-8">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="relative p-4 rounded-lg bg-cover bg-center" 
                      style={{ backgroundImage: 'url(/images/Awards/award1.jpeg)' }}>
                      <div className="absolute inset-0 bg-white/20 backdrop-blur-[1px] rounded-lg"></div>
                      <div className="relative z-10">
                        <h3 className="text-lg font-semibold text-gray-800 mb-4">Services</h3>
                        <ul className="space-y-3">
                          {services.map((service, index) => (
                            <li key={index}>
                              <Link
                                href={service.href}
                                onClick={(e) => handleLinkClick(e, service.href)}
                                className={`block text-sm transition-colors duration-200 hover:text-blue-600 ${
                                  index === 0 ? 'text-blue-600 font-medium' : 'text-gray-700'
                                }`}
                              >
                                {service.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center mb-4">
                        <div className="w-8 h-8 rounded-full border-2 border-blue-600 flex items-center justify-center mr-3">
                          <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                        </div>
                        <h3 className="text-lg font-semibold text-gray-800">Industry Expertise</h3>
                      </div>
                      <ul className="space-y-3">
                        {industries.map((industry, index) => (
                          <li key={index}>
                            <Link
                              href={industry.href}
                              onClick={(e) => handleLinkClick(e, industry.href)}
                              className={`block text-sm transition-colors duration-200 hover:text-blue-600 ${
                                industry.highlight ? 'text-blue-600 font-medium' : 'text-gray-700'
                              }`}
                            >
                              {industry.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default SolutionDropdown;