// import { Linkedin, Instagram, Twitter, Facebook, Github } from 'lucide-react';

// const LastFooter = () => {
//   return (
//     <footer className="bg-white border-t border-gray-200 py-8">
//       <div className="max-w-7xl mx-auto px-4">
//         {/* Main Footer Content */}
//         <div className="flex flex-col lg:flex-row items-center justify-between gap-6 mb-6">
//           {/* Clutch Reviews Section */}
//           <div className="flex items-center gap-4">
//             <div className="text-sm text-gray-600 uppercase tracking-wide">
//               REVIEWED ON
//             </div>
//             <div className="flex items-center gap-2">
//               <span className="text-2xl font-bold text-gray-800">Clutch</span>
//               <div className="flex items-center gap-1">
//                 {[...Array(5)].map((_, i) => (
//                   <span key={i} className="text-red-500 text-lg">★</span>
//                 ))}
//               </div>
//             </div>
//             <div className="text-sm text-gray-600 uppercase tracking-wide">
//               5 REVIEWS
//             </div>
//           </div>

//           {/* Contact Information */}
//           <div className="text-center lg:text-left">
//             <div className="text-sm text-gray-700 mb-1">
//               Office# G43, St# 18, Sadaf Silk Center, Pakistan Town Phase 2,
//             </div>
//             <div className="text-sm text-gray-700 mb-2">
//               Islamabad, Pakistan
//             </div>
//             <div className="flex flex-col sm:flex-row gap-2 sm:gap-6 text-sm">
//               <div>
//                 <span className="text-gray-600">T:</span>
//                 <span className="text-gray-800 ml-1">+92 300 421 2395</span>
//               </div>
//               <div>
//                 <span className="text-gray-600">E:</span>
//                 <span className="text-gray-800 ml-1">info@takdevs.com</span>
//               </div>
//             </div>
//           </div>

//           {/* Social Media Icons */}
//           <div className="flex items-center gap-4">
//             <a 
//               href="#" 
//               className="text-gray-600 hover:text-blue-600 transition-colors"
//               aria-label="LinkedIn"
//             >
//               <Linkedin size={24} />
//               <div className="text-xs mt-1 text-center">LinkedIn</div>
//             </a>
//             <a 
//               href="#" 
//               className="text-gray-600 hover:text-pink-600 transition-colors"
//               aria-label="Instagram"
//             >
//               <Instagram size={24} />
//               <div className="text-xs mt-1 text-center">Instagram</div>
//             </a>
//             <a 
//               href="#" 
//               className="text-gray-600 hover:text-black transition-colors"
//               aria-label="Twitter/X"
//             >
//               <Twitter size={24} />
//               <div className="text-xs mt-1 text-center">Twitter/X</div>
//             </a>
//             <a 
//               href="#" 
//               className="text-gray-600 hover:text-blue-800 transition-colors"
//               aria-label="Facebook"
//             >
//               <Facebook size={24} />
//               <div className="text-xs mt-1 text-center">Facebook</div>
//             </a>
//             <a 
//               href="#" 
//               className="text-gray-600 hover:text-gray-900 transition-colors"
//               aria-label="GitHub"
//             >
//               <Github size={24} />
//               <div className="text-xs mt-1 text-center">Github</div>
//             </a>
//           </div>
//         </div>

//         {/* Bottom Footer */}
//         <div className="flex flex-col sm:flex-row items-center justify-between pt-6 border-t border-gray-200 gap-4">
//           <div className="flex gap-6 text-sm">
//             <a href="#" className="text-gray-700 hover:text-gray-900 transition-colors">
//               Terms & Conditions
//             </a>
//             <a href="#" className="text-gray-700 hover:text-gray-900 transition-colors">
//               Privacy Policy
//             </a>
//           </div>
          
//           <div className="text-sm text-gray-700">
//             © 2025 All Rights Reserved TAK Devs
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default LastFooter;











import { Linkedin, Instagram, Twitter, Facebook, Github } from 'lucide-react';

const LastFooter = () => {
  return (
    <footer className="bg-white border-t border-gray-200 py-4 md:py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Main Footer Content - Now fully responsive */}
        <div className="flex flex-col items-center lg:flex-row justify-between gap-4 md:gap-6 mb-4 md:mb-6">
          {/* Clutch Reviews Section - Stacked vertically on mobile */}
          <div className="flex flex-col sm:flex-row items-center gap-2 md:gap-4 text-center sm:text-left">
            <div className="text-sm text-gray-600 uppercase tracking-wide">
              REVIEWED ON
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-1 md:gap-2">
              <span className="text-xl md:text-2xl font-bold text-gray-800">Clutch</span>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-red-500 text-base md:text-lg">★</span>
                ))}
              </div>
              <div className="text-sm text-gray-600 uppercase tracking-wide">
                5 REVIEWS
              </div>
            </div>
          </div>

          {/* Contact Information - Centered on mobile */}
          <div className="text-center md:text-left">
            <div className="text-sm text-gray-700 mb-1">
              Office# G43, St# 18, Sadaf Silk Center, Pakistan Town Phase 2,
            </div>
            <div className="text-sm text-gray-700 mb-2">
              Islamabad, Pakistan
            </div>
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 md:gap-6 text-sm justify-center md:justify-start">
              <div>
                <span className="text-gray-600">T:</span>
                <span className="text-gray-800 ml-1">+92 300 421 2395</span>
              </div>
              <div>
                <span className="text-gray-600">E:</span>
                <span className="text-gray-800 ml-1">info@takdevs.com</span>
              </div>
            </div>
          </div>

          {/* Social Media Icons - Responsive grid */}
          <div className="grid grid-cols-5 gap-2 md:gap-4 justify-items-center">
            <a href="#" className="flex flex-col items-center text-gray-600 hover:text-blue-600 transition-colors">
              <Linkedin className="h-5 w-5 md:h-6 md:w-6" />
              <div className="text-xs mt-1">LinkedIn</div>
            </a>
            <a href="#" className="flex flex-col items-center text-gray-600 hover:text-pink-600 transition-colors">
              <Instagram className="h-5 w-5 md:h-6 md:w-6" />
              <div className="text-xs mt-1">Instagram</div>
            </a>
            <a href="#" className="flex flex-col items-center text-gray-600 hover:text-black transition-colors">
              <Twitter className="h-5 w-5 md:h-6 md:w-6" />
              <div className="text-xs mt-1">Twitter/X</div>
            </a>
            <a href="#" className="flex flex-col items-center text-gray-600 hover:text-blue-800 transition-colors">
              <Facebook className="h-5 w-5 md:h-6 md:w-6" />
              <div className="text-xs mt-1">Facebook</div>
            </a>
            <a href="#" className="flex flex-col items-center text-gray-600 hover:text-gray-900 transition-colors">
              <Github className="h-5 w-5 md:h-6 md:w-6" />
              <div className="text-xs mt-1">Github</div>
            </a>
          </div>
        </div>

        {/* Bottom Footer - Stacked on mobile */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-4 md:pt-6 border-t border-gray-200 gap-2 md:gap-4">
          <div className="flex flex-wrap justify-center gap-3 md:gap-6 text-sm">
            <a href="#" className="text-gray-700 hover:text-gray-900 transition-colors">
              Terms & Conditions
            </a>
            <a href="#" className="text-gray-700 hover:text-gray-900 transition-colors">
              Privacy Policy
            </a>
          </div>
          
          <div className="text-sm text-gray-700 text-center sm:text-right mt-2 sm:mt-0">
            © 2025 All Rights Reserved TAK Devs
          </div>
        </div>
      </div>
    </footer>
  );
};

export default LastFooter;









