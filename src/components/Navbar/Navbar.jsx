
















// "use client"

// import { useState } from "react"
// import Link from "next/link"
// import Image from "next/image"
// import { Menu, X, ArrowRight, Phone } from "lucide-react"
// import SolutionDropdown from "../Dropdown/SolutionDropdown/SolutionDropdown"
// import AboutTD from "../Dropdown/AboutTD/AboutTD"

// const navigationItems = [
//   { name: "Home", href: "/" },
//   { name: "Solutions", isDropdown: true },
//   { name: "About TAK Devs", isDropdown: true }, // Changed to dropdown
//   { name: "Case studies", href: "/case-studies" },
//   { name: "Blog", href: "/blog" },
//   { name: "Events", href: "/events" },
// ]

// export default function Navbar() {
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

//   const toggleMobileMenu = () => {
//     setIsMobileMenuOpen(!isMobileMenuOpen)
//   }

//   // Click handlers
//   const handleClientSupportClick = () => {
//     // You can add navigation logic here
//     // window.location.href = "/support"
//   }

//   const handlePhoneClick = () => {
//     window.location.href = "tel:+923004212395"
//   }

//   const handleContactClick = () => {
//     // You can add contact form logic here
//     // window.location.href = "/contact"
//   }

//   // Close mobile menu when clicking on dropdown interactions
//   const handleDropdownInteraction = () => {
//     if (window.innerWidth < 1024) {
//       setIsMobileMenuOpen(false)
//     }
//   }

//   return (
//     <header className="bg-white shadow-lg border-b border-gray-200 sticky top-0 z-50 backdrop-blur-sm bg-white/95">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center h-16">
//           {/* Logo */}
//           <div className="flex-shrink-0">
//             <Link href="/" className="flex items-center group">
//               <Image
//                 src="/images/Logo/NavLogo1.png"
//                 alt="TAK Devs Logo"
//                 width={120}
//                 height={40}
//                 className="h-10 w-auto hover:opacity-80 transition-all duration-300 group-hover:scale-105"
//                 priority
//               />
//             </Link>
//           </div>

//           {/* Desktop Navigation */}
//           <nav className="hidden lg:flex items-center space-x-8">
//             {navigationItems.map((item) => {
//               if (item.isDropdown) {
//                 if (item.name === "Solutions") {
//                   return <SolutionDropdown key="solutions" />
//                 } else if (item.name === "About TAK Devs") {
//                   return <AboutTD key="about-tak-devs" />
//                 }
//               }
//               return (
//                 <Link
//                   key={item.name}
//                   href={item.href}
//                   className="relative text-gray-700 hover:text-blue-600 font-medium transition-all duration-300 py-2 px-1 group"
//                 >
//                   {item.name}
//                   <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
//                 </Link>
//               )
//             })}
//           </nav>

//           {/* Right Side - Phone & Contact */}
//           <div className="hidden lg:flex items-center space-x-6">
//             {/* Phone Number with Client Support Label */}
//             <div className="flex flex-col items-end px-3 py-2 rounded-lg transition-all duration-300">
//               {/* Client Support - Separate Click */}
//               <button
//                 onClick={handleClientSupportClick}
//                 className="flex items-center text-gray-500 text-xs font-medium mb-0.5 hover:text-blue-600 transition-colors duration-300 group cursor-pointer"
//               >
//                 <span>Client Support</span>
//                 <ArrowRight className="ml-1 h-3 w-3 group-hover:translate-x-1 transition-transform duration-300" />
//               </button>

//               {/* Phone Number - Separate Click */}
//               <button
//                 onClick={handlePhoneClick}
//                 className="flex items-center text-gray-800 font-semibold text-sm hover:text-blue-600 transition-colors duration-300 group cursor-pointer"
//               >
//                 <Phone className="mr-2 h-4 w-4 text-blue-600 group-hover:scale-110 transition-transform duration-300" />
//                 <span>+92 300 421 2395</span>
//               </button>
//             </div>

//             {/* Contact Button - Separate Click */}
//             <button
//               onClick={handleContactClick}
//               className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-6 py-2.5 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg shadow-md cursor-pointer"
//             >
//               Contact Us
//             </button>
//           </div>

//           {/* Mobile menu button */}
//           <div className="lg:hidden">
//             <button
//               onClick={toggleMobileMenu}
//               className="text-gray-700 hover:text-blue-600 transition-colors duration-200 p-2 rounded-md hover:bg-blue-50 cursor-pointer"
//               aria-label="Toggle menu"
//             >
//               {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
//             </button>
//           </div>
//         </div>

//         {/* Mobile Navigation */}
//         <div
//           className={`lg:hidden transition-all duration-300 ease-in-out ${
//             isMobileMenuOpen ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0 overflow-hidden"
//           }`}
//         >
//           <div className="py-4 space-y-2 border-t border-gray-200">
//             {navigationItems.map((item) => {
//               if (item.isDropdown) {
//                 if (item.name === "Solutions") {
//                   return (
//                     <div key="solutions" className="px-4">
//                       <SolutionDropdown 
//                         onInteraction={handleDropdownInteraction}
//                         mobileVersion 
//                       />
//                     </div>
//                   )
//                 } else if (item.name === "About TAK Devs") {
//                   return (
//                     <div key="about-tak-devs" className="px-4">
//                       <AboutTD 
//                         onMobileInteraction={handleDropdownInteraction}
//                         mobileVersion 
//                       />
//                     </div>
//                   )
//                 }
//               }
//               return (
//                 <Link
//                   key={item.name}
//                   href={item.href}
//                   className="block px-4 py-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 font-medium cursor-pointer"
//                   onClick={() => setIsMobileMenuOpen(false)}
//                 >
//                   {item.name}
//                 </Link>
//               )
//             })}

//             {/* Mobile Client Support & Contact */}
//             <div className="pt-4 border-t border-gray-200 space-y-4">
//               {/* Mobile Phone Section */}
//               <div className="px-4 py-3 bg-blue-50 rounded-lg space-y-2">
//                 {/* Mobile Client Support - Separate Click */}
//                 <button
//                   onClick={handleClientSupportClick}
//                   className="flex items-center text-gray-600 text-xs font-medium hover:text-blue-600 transition-colors duration-300 group w-full justify-start cursor-pointer"
//                 >
//                   <span>Client Support</span>
//                   <ArrowRight className="ml-1 h-3 w-3 group-hover:translate-x-1 transition-transform duration-300" />
//                 </button>

//                 {/* Mobile Phone Number - Separate Click */}
//                 <button
//                   onClick={handlePhoneClick}
//                   className="flex items-center text-gray-800 font-semibold hover:text-blue-600 transition-colors duration-300 group w-full justify-start cursor-pointer"
//                 >
//                   <Phone className="mr-2 h-4 w-4 text-blue-600 group-hover:scale-110 transition-transform duration-300" />
//                   <span>+92 300 421 2395</span>
//                 </button>
//               </div>

//               {/* Mobile Contact Button - Separate Click */}
//               <div className="px-4">
//                 <button
//                   onClick={handleContactClick}
//                   className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-3 rounded-lg font-semibold transition-all duration-300 shadow-md cursor-pointer"
//                 >
//                   Contact Us
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </header>
//   )
// }








"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X, ArrowRight, Phone } from "lucide-react"
import SolutionDropdown from "../Dropdown/SolutionDropdown/SolutionDropdown"
import AboutTD from "../Dropdown/AboutTD/AboutTD"

const navigationItems = [
  { name: "Home", href: "/" },
  { name: "Solutions", isDropdown: true },
  { name: "About TAK Devs", isDropdown: true },
  { name: "Case studies", href: "/CaseStudies" },
  { name: "Blog", href: "/Blog" },
  { name: "Events", href: "/Events" },
]

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  // Click handlers
  const handleClientSupportClick = () => {
    // You can add navigation logic here
    // window.location.href = "/support"
  }

  const handlePhoneClick = () => {
    window.location.href = "tel:+923004212395"
  }

  const handleContactClick = () => {
    window.location.href = "/ContactUs";
  };

  // Close mobile menu when clicking on dropdown interactions
  const handleDropdownInteraction = () => {
    // Don't close the mobile menu immediately, let the dropdown handle its own state
    // This allows mobile dropdowns to work properly
  }

  return (
    <header className="bg-white shadow-lg border-b border-gray-200 sticky top-0 z-50 backdrop-blur-sm bg-white/95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center group">
              <Image
                src="/images/Logo/NavLogo1.png"
                alt="TAK Devs Logo"
                width={120}
                height={40}
                className="h-10 w-auto hover:opacity-80 transition-all duration-300 group-hover:scale-105"
                priority
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navigationItems.map((item) => {
              if (item.isDropdown) {
                if (item.name === "Solutions") {
                  return <SolutionDropdown key="solutions" />
                } else if (item.name === "About TAK Devs") {
                  return <AboutTD key="about-tak-devs" />
                }
              }
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className="relative text-gray-700 hover:text-blue-600 font-medium transition-all duration-300 py-2 px-1 group"
                >
                  {item.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
                </Link>
              )
            })}
          </nav>

          {/* Right Side - Phone & Contact */}
          <div className="hidden lg:flex items-center space-x-6">
            {/* Phone Number with Client Support Label */}
            <div className="flex flex-col items-end px-3 py-2 rounded-lg transition-all duration-300">
              {/* Client Support - Separate Click */}
              <button
                onClick={handleClientSupportClick}
                className="flex items-center text-gray-500 text-xs font-medium mb-0.5 hover:text-blue-600 transition-colors duration-300 group cursor-pointer"
              >
                <span>Client Support</span>
                <ArrowRight className="ml-1 h-3 w-3 group-hover:translate-x-1 transition-transform duration-300" />
              </button>

              {/* Phone Number - Separate Click */}
              <button
                onClick={handlePhoneClick}
                className="flex items-center text-gray-800 font-semibold text-sm hover:text-blue-600 transition-colors duration-300 group cursor-pointer"
              >
                <Phone className="mr-2 h-4 w-4 text-blue-600 group-hover:scale-110 transition-transform duration-300" />
                <span>+92 300 421 2395</span>
              </button>
            </div>

            {/* Contact Button - Separate Click */}
            <button
              onClick={handleContactClick}
              className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-6 py-2.5 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg shadow-md cursor-pointer"
            >
              Contact Us
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={toggleMobileMenu}
              className="text-gray-700 hover:text-blue-600 transition-colors duration-200 p-2 rounded-md hover:bg-blue-50 cursor-pointer"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`lg:hidden transition-all duration-300 ease-in-out ${
            isMobileMenuOpen ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0 overflow-hidden"
          }`}
        >
          <div className="py-4 space-y-2 border-t border-gray-200">
            {navigationItems.map((item) => {
              if (item.isDropdown) {
                if (item.name === "Solutions") {
                  return (
                    <div key="solutions">
                      <SolutionDropdown 
                        onInteraction={handleDropdownInteraction}
                        mobileVersion 
                      />
                    </div>
                  )
                } else if (item.name === "About TAK Devs") {
                  return (
                    <div key="about-tak-devs">
                      <AboutTD 
                        onMobileInteraction={handleDropdownInteraction}
                        mobileVersion 
                      />
                    </div>
                  )
                }
              }
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block px-4 py-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 font-medium cursor-pointer"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              )
            })}

            {/* Mobile Client Support & Contact */}
            <div className="pt-4 border-t border-gray-200 space-y-4 mx-4">
              {/* Mobile Phone Section */}
              <div className="py-3 bg-blue-50 rounded-lg space-y-2 px-4">
                {/* Mobile Client Support - Separate Click */}
                <button
                  onClick={handleClientSupportClick}
                  className="flex items-center text-gray-600 text-xs font-medium hover:text-blue-600 transition-colors duration-300 group w-full justify-start cursor-pointer"
                >
                  <span>Client Support</span>
                  <ArrowRight className="ml-1 h-3 w-3 group-hover:translate-x-1 transition-transform duration-300" />
                </button>

                {/* Mobile Phone Number - Separate Click */}
                <button
                  onClick={handlePhoneClick}
                  className="flex items-center text-gray-800 font-semibold hover:text-blue-600 transition-colors duration-300 group w-full justify-start cursor-pointer"
                >
                  <Phone className="mr-2 h-4 w-4 text-blue-600 group-hover:scale-110 transition-transform duration-300" />
                  <span>+92 300 421 2395</span>
                </button>
              </div>

              {/* Mobile Contact Button - Separate Click */}
              <div>
                <button
                  onClick={handleContactClick}
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-3 rounded-lg font-semibold transition-all duration-300 shadow-md cursor-pointer"
                >
                  Contact Us
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}