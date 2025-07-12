// import React from 'react';
// // Hum yahan se icons import kar rahe hain
// import { BsCheckCircleFill } from 'react-icons/bs';
// import { FiChevronRight, FiChevronDown } from 'react-icons/fi';

// const ConsultationSection = () => {
//   return (
//     <div className="bg-white font-sans">
//       <div className="container mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16 lg:px-8">
//         <div className="flex flex-col lg:flex-row lg:gap-x-16">

//           {/* === Left Column === */}
//           <div className="lg:w-1/2">
//             <h1 className="text-4xl font-bold tracking-tight text-[#2c234d] sm:text-5xl">
//               Rise Above the Rest
//             </h1>
//             <p className="mt-4 text-lg text-gray-600">
//               We're happy to answer any questions you may have and help you determine which of our services best fit your needs.
//             </p>

//             <a href="tel:+923004212395" className="mt-8 inline-block rounded-md bg-[#3730a3] px-10 py-3 text-lg font-semibold text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2">
//               Call us at: +92 300 421 2395
//             </a>

//             <div className="mt-12">
//               <h3 className="text-xl font-bold text-gray-900">Your benefits:</h3>
//               <ul className="mt-4 space-y-3 text-gray-700">
//                 <li className="flex items-center">
//                   <BsCheckCircleFill className="h-5 w-5 flex-shrink-0 text-gray-500" />
//                   <span className="ml-3">Client-oriented</span>
//                 </li>
//                 <li className="flex items-center">
//                   <BsCheckCircleFill className="h-5 w-5 flex-shrink-0 text-gray-500" />
//                   <span className="ml-3">Independent</span>
//                 </li>
//                 <li className="flex items-center">
//                   <BsCheckCircleFill className="h-5 w-5 flex-shrink-0 text-gray-500" />
//                   <span className="ml-3">Competent</span>
//                 </li>
//                 <li className="flex items-center">
//                   <BsCheckCircleFill className="h-5 w-5 flex-shrink-0 text-gray-500" />
//                   <span className="ml-3">Results-driven</span>
//                 </li>
//                 <li className="flex items-center">
//                   <BsCheckCircleFill className="h-5 w-5 flex-shrink-0 text-gray-500" />
//                   <span className="ml-3">Problem-solving</span>
//                 </li>
//                 <li className="flex items-center">
//                   <BsCheckCircleFill className="h-5 w-5 flex-shrink-0 text-gray-500" />
//                   <span className="ml-3">Transparent</span>
//                 </li>
//               </ul>
//             </div>

//             <div className="mt-12">
//               <h3 className="text-xl font-bold text-gray-900">What happens next?</h3>
//               <div className="mt-6 flex flex-col gap-y-6 sm:flex-row sm:gap-x-8 sm:items-start">
//                 <div className="flex-1 text-center sm:text-left">
//                   <p className="text-3xl font-bold text-gray-300">1</p>
//                   <p className="mt-1 text-gray-600">We Schedule a call at your convenience</p>
//                 </div>
//                 <FiChevronRight className="hidden h-6 w-6 self-center text-gray-400 sm:block" />
//                 <div className="flex-1 text-center sm:text-left">
//                   <p className="text-3xl font-bold text-gray-300">2</p>
//                   <p className="mt-1 text-gray-600">We do a discovery and consulting meeting</p>
//                 </div>
//                 <FiChevronRight className="hidden h-6 w-6 self-center text-gray-400 sm:block" />
//                 <div className="flex-1 text-center sm:text-left">
//                   <p className="text-3xl font-bold text-gray-300">3</p>
//                   <p className="mt-1 text-gray-600">We prepare a proposal</p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* === Right Column (Form) === */}
//           <div className="mt-12 lg:mt-0 lg:w-1/2">
//             <h2 className="text-3xl font-bold text-[#2c234d]">
//               Schedule a Free Consultation
//             </h2>
            
//             <div className="mt-4 flex items-start">
//               {/* Note: The original icon is a custom curved checkmark. We're using a standard chevron as a close replacement. */}
//               <svg className="h-10 w-10 flex-shrink-0 text-gray-400 -ml-2" viewBox="0 0 20 20" fill="currentColor">
//                 <path fillRule="evenodd" d="M14.707 10.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 12.586V5a1 1 0 012 0v7.586l2.293-2.293a1 1 0 011.414 0z" clipRule="evenodd" />
//               </svg>
//               <p className="text-gray-500 pt-2">
//                 Please enable JavaScript in your browser to complete this form.
//               </p>
//             </div>

//             <form action="#" method="POST" className="mt-6 space-y-5">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700">
//                   Full Name <span className="text-red-500">*</span>
//                 </label>
//                 <div className="mt-1 flex flex-col gap-4 sm:flex-row">
//                   <div className="flex-1">
//                     <input type="text" name="first-name" id="first-name" className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2"/>
//                     <label htmlFor="first-name" className="mt-1.5 block text-xs text-gray-500">First</label>
//                   </div>
//                   <div className="flex-1">
//                     <input type="text" name="last-name" id="last-name" className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2"/>
//                     <label htmlFor="last-name" className="mt-1.5 block text-xs text-gray-500">Last</label>
//                   </div>
//                 </div>
//               </div>

//               <div>
//                 <label htmlFor="company" className="block text-sm font-medium text-gray-700">
//                   Company / Organization <span className="text-red-500">*</span>
//                 </label>
//                 <input type="text" name="company" id="company" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2"/>
//               </div>
              
//               <div>
//                 <label htmlFor="email" className="block text-sm font-medium text-gray-700">
//                   Company Email <span className="text-red-500">*</span>
//                 </label>
//                 <input id="email" name="email" type="email" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2"/>
//               </div>
              
//               <div>
//                 <label htmlFor="phone-number" className="block text-sm font-medium text-gray-700">
//                   Phone Number <span className="text-red-500">*</span>
//                 </label>
//                 <input type="tel" name="phone-number" id="phone-number" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2"/>
//               </div>

//               <div>
//                 <label htmlFor="country" className="block text-sm font-medium text-gray-700">
//                   Country <span className="text-red-500">*</span>
//                 </label>
//                 <select id="country" name="country" defaultValue="Afghanistan" className="mt-1 block w-full rounded-md border-gray-300 bg-white py-2 px-3 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500">
//                   <option>Afghanistan</option>
//                   <option>Pakistan</option>
//                   <option>India</option>
//                   <option>United States</option>
//                 </select>
//               </div>

//               <div>
//                 <label htmlFor="help-option" className="block text-sm font-medium text-gray-700">
//                   How Can We Help You?
//                 </label>
//                 <select id="help-option" name="help-option" className="mt-1 block w-full rounded-md border-gray-300 bg-white py-2 px-3 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500">
//                   <option>Select Option</option>
//                   <option>Consulting</option>
//                   <option>Support</option>
//                 </select>
//               </div>

//               <div>
//                 <label htmlFor="message" className="block text-sm font-medium text-gray-700">
//                   Message
//                 </label>
//                 <textarea rows={4} name="message" id="message" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2"/>
//               </div>

//               <div>
//                 <button type="submit" className="flex w-full justify-center rounded-md border border-transparent bg-[#3730a3] py-3 px-4 text-base font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2">
//                   Submit
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ConsultationSection;









// import React from 'react';
// import { BsCheckCircleFill } from 'react-icons/bs';
// import { FiChevronRight } from 'react-icons/fi';

// const ConsultationSection = () => {
//   return (
//     <div className="bg-white font-sans">
//       <div className="container mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:py-12 lg:px-8">
//         {/* Changed to text-left */}
//         <div className="text-left mb-6">
//           <h2 className="text-2xl sm:text-3xl font-bold text-[#2c234d]">
//             Partner with us to
//           </h2>
//         </div>

//         <div className="flex flex-col lg:flex-row lg:gap-x-12">

//           {/* Left Column */}
//           <div className="lg:w-1/2">
//             <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#2c234d]">
//               Rise Above the Rest
//             </h1>
//             <p className="mt-3 text-sm sm:text-base text-gray-600">
//               We're happy to answer any questions you may have and help you determine which of our services best fit your needs.
//             </p>

//             <a href="tel:+923004212395" className="mt-6 inline-block rounded-md bg-[#3730a3] px-6 py-2 sm:px-8 sm:py-3 text-sm sm:text-base font-semibold text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2">
//               Call us at: +92 300 421 2395
//             </a>

//             <div className="mt-8">
//               <h3 className="text-lg font-bold text-gray-900">Your benefits:</h3>
//               <ul className="mt-3 space-y-2 text-sm sm:text-base text-gray-700">
//                 {['Client-oriented', 'Independent', 'Competent', 'Results-driven', 'Problem-solving', 'Transparent'].map((item) => (
//                   <li key={item} className="flex items-center">
//                     <BsCheckCircleFill className="h-4 w-4 flex-shrink-0 text-gray-500" />
//                     <span className="ml-2">{item}</span>
//                   </li>
//                 ))}
//               </ul>
//             </div>

//             <div className="mt-8">
//               <h3 className="text-lg font-bold text-gray-900">What happens next?</h3>
//               <div className="mt-4 flex flex-col gap-y-4 sm:flex-row sm:gap-x-6 sm:items-start">
//                 {[
//                   'We Schedule a call at your convenience',
//                   'We do a discovery and consulting meeting',
//                   'We prepare a proposal'
//                 ].map((step, index) => (
//                   <React.Fragment key={index}>
//                     <div className="flex-1 text-center sm:text-left">
//                       <p className="text-xl sm:text-2xl font-bold text-gray-300">{index + 1}</p>
//                       <p className="mt-1 text-xs sm:text-sm text-gray-600">{step}</p>
//                     </div>
//                     {index < 2 && (
//                       <FiChevronRight className="hidden h-5 w-5 sm:block self-center text-gray-400" />
//                     )}
//                   </React.Fragment>
//                 ))}
//               </div>
//             </div>
//           </div>

//           {/* Right Column (Form) */}
//           <div className="mt-8 lg:mt-0 lg:w-1/2">
//             <h2 className="text-xl sm:text-2xl font-bold text-[#2c234d]">
//               Schedule a Free Consultation
//             </h2>
            
//             <div className="mt-3 flex items-start">
//               <svg className="h-8 w-8 flex-shrink-0 text-gray-400 -ml-1" viewBox="0 0 20 20" fill="currentColor">
//                 <path fillRule="evenodd" d="M14.707 10.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 12.586V5a1 1 0 012 0v7.586l2.293-2.293a1 1 0 011.414 0z" clipRule="evenodd" />
//               </svg>
//               <p className="text-xs sm:text-sm text-gray-500 pt-1">
//                 Please enable JavaScript in your browser to complete this form.
//               </p>
//             </div>

//             <form action="#" method="POST" className="mt-4 space-y-4">
//               <div>
//                 <label className="block text-xs sm:text-sm font-medium text-gray-700">
//                   Full Name <span className="text-red-500">*</span>
//                 </label>
//                 <div className="mt-1 flex flex-col gap-2 sm:flex-row sm:gap-3">
//                   <div className="flex-1">
//                     <input type="text" name="first-name" id="first-name" className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 text-xs sm:text-sm"/>
//                     <label htmlFor="first-name" className="mt-1 block text-xs text-gray-500">First</label>
//                   </div>
//                   <div className="flex-1">
//                     <input type="text" name="last-name" id="last-name" className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 text-xs sm:text-sm"/>
//                     <label htmlFor="last-name" className="mt-1 block text-xs text-gray-500">Last</label>
//                   </div>
//                 </div>
//               </div>

//               <div>
//                 <label htmlFor="company" className="block text-xs sm:text-sm font-medium text-gray-700">
//                   Company / Organization <span className="text-red-500">*</span>
//                 </label>
//                 <input type="text" name="company" id="company" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 text-xs sm:text-sm"/>
//               </div>
              
//               <div>
//                 <label htmlFor="email" className="block text-xs sm:text-sm font-medium text-gray-700">
//                   Company Email <span className="text-red-500">*</span>
//                 </label>
//                 <input id="email" name="email" type="email" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 text-xs sm:text-sm"/>
//               </div>
              
//               <div>
//                 <label htmlFor="phone-number" className="block text-xs sm:text-sm font-medium text-gray-700">
//                   Phone Number <span className="text-red-500">*</span>
//                 </label>
//                 <input type="tel" name="phone-number" id="phone-number" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 text-xs sm:text-sm"/>
//               </div>

//               <div>
//                 <label htmlFor="country" className="block text-xs sm:text-sm font-medium text-gray-700">
//                   Country <span className="text-red-500">*</span>
//                 </label>
//                 <select id="country" name="country" className="mt-1 block w-full rounded-md border-gray-300 bg-white py-2 px-3 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 text-xs sm:text-sm">
//                   <option>Afghanistan</option>
//                   <option>Pakistan</option>
//                   <option>India</option>
//                   <option>United States</option>
//                 </select>
//               </div>

//               <div>
//                 <label htmlFor="help-option" className="block text-xs sm:text-sm font-medium text-gray-700">
//                   How Can We Help You?
//                 </label>
//                 <select id="help-option" name="help-option" className="mt-1 block w-full rounded-md border-gray-300 bg-white py-2 px-3 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 text-xs sm:text-sm">
//                   <option>Select Option</option>
//                   <option>Consulting</option>
//                   <option>Support</option>
//                 </select>
//               </div>

//               <div>
//                 <label htmlFor="message" className="block text-xs sm:text-sm font-medium text-gray-700">
//                   Message
//                 </label>
//                 <textarea rows={3} name="message" id="message" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 text-xs sm:text-sm"/>
//               </div>

//               <div>
//                 <button type="submit" className="flex w-full justify-center rounded-md border border-transparent bg-[#3730a3] py-2 px-4 text-xs sm:text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2">
//                   Submit
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ConsultationSection;







import React from 'react';
import { Check, ChevronRight } from 'lucide-react';

const ConsultationSection = () => {
  return (
    <div className="bg-background font-sans">
      <div className="container mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:py-12 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:gap-x-12">
          {/* Left Column */}
          <div className="lg:w-1/2">
            <h2 className="text-2xl sm:text-3xl font-bold text-blue-800 mb-4">
              Partner with us
            </h2>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
              Rise Above the Rest
            </h1>
            <p className="mt-3 text-sm sm:text-base text-gray-600">
              We're happy to answer any questions you may have and help you determine which of our services best fit your needs.
            </p>

            <a 
              href="tel:+923004212395" 
              className="mt-6 inline-block rounded-md bg-blue-800 px-4 py-2.5 sm:px-6 sm:py-3 text-sm sm:text-base font-semibold text-white shadow-sm hover:bg-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-800 focus:ring-offset-2 transition-colors"
            >
              Call us at: +92 300 421 2395
            </a>

            <div className="mt-8">
              <h3 className="text-lg font-bold text-gray-900">Your benefits:</h3>
              <ul className="mt-3 space-y-2 text-sm sm:text-base text-gray-600">
                {['Client-oriented', 'Independent', 'Competent', 'Results-driven', 'Problem-solving', 'Transparent'].map((item) => (
                  <li key={item} className="flex items-center">
                    <Check className="h-4 w-4 flex-shrink-0 text-blue-600" />
                    <span className="ml-2">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <h3 className="text-lg font-bold text-gray-900">What happens next?</h3>
              <div className="mt-4 flex flex-col gap-y-4 sm:flex-row sm:gap-x-6 sm:items-start">
                {[
                  'We Schedule a call at your convenience',
                  'We do a discovery and consulting meeting',
                  'We prepare a proposal'
                ].map((step, index) => (
                  <React.Fragment key={index}>
                    <div className="flex-1 text-center sm:text-left">
                      <p className="text-xl sm:text-2xl font-bold text-blue-600">{index + 1}</p>
                      <p className="mt-1 text-xs sm:text-sm text-gray-600">{step}</p>
                    </div>
                    {index < 2 && (
                      <ChevronRight className="hidden h-5 w-5 sm:block self-center text-blue-600" />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column (Form) */}
          <div className="mt-8 lg:mt-0 lg:w-1/2">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
              Schedule a Free Consultation
            </h2>
            
            <div className="mt-3 flex items-start">
              <svg className="h-5 w-5 sm:h-6 sm:w-6 flex-shrink-0 text-blue-600 -ml-1 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M14.707 10.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 12.586V5a1 1 0 012 0v7.586l2.293-2.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <p className="text-xs sm:text-sm text-gray-500 ml-1">
                Please enable JavaScript in your browser to complete this form.
              </p>
            </div>

            <form action="#" method="POST" className="mt-4 space-y-3 sm:space-y-4">
              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-900">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <div className="mt-1 flex flex-col gap-2 sm:flex-row sm:gap-3">
                  <div className="flex-1">
                    <input 
                      type="text" 
                      name="first-name" 
                      id="first-name" 
                      className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-600 focus:ring-blue-600 p-2 text-xs sm:text-sm"
                      required
                    />
                    <label htmlFor="first-name" className="mt-1 block text-xs text-gray-500">First</label>
                  </div>
                  <div className="flex-1">
                    <input 
                      type="text" 
                      name="last-name" 
                      id="last-name" 
                      className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-600 focus:ring-blue-600 p-2 text-xs sm:text-sm"
                      required
                    />
                    <label htmlFor="last-name" className="mt-1 block text-xs text-gray-500">Last</label>
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="company" className="block text-xs sm:text-sm font-medium text-gray-900">
                  Company / Organization <span className="text-red-500">*</span>
                </label>
                <input 
                  type="text" 
                  name="company" 
                  id="company" 
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-600 focus:ring-blue-600 p-2 text-xs sm:text-sm"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-xs sm:text-sm font-medium text-gray-900">
                  Company Email <span className="text-red-500">*</span>
                </label>
                <input 
                  id="email" 
                  name="email" 
                  type="email" 
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-600 focus:ring-blue-600 p-2 text-xs sm:text-sm"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="phone-number" className="block text-xs sm:text-sm font-medium text-gray-900">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <input 
                  type="tel" 
                  name="phone-number" 
                  id="phone-number" 
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-600 focus:ring-blue-600 p-2 text-xs sm:text-sm"
                  required
                />
              </div>

              <div>
                <label htmlFor="country" className="block text-xs sm:text-sm font-medium text-gray-900">
                  Country <span className="text-red-500">*</span>
                </label>
                <select 
                  id="country" 
                  name="country" 
                  className="mt-1 block w-full rounded-md border-gray-300 bg-white py-2 px-3 shadow-sm focus:border-blue-600 focus:outline-none focus:ring-blue-600 text-xs sm:text-sm"
                  required
                >
                  <option value="">Select Country</option>
                  <option>Afghanistan</option>
                  <option>Pakistan</option>
                  <option>India</option>
                  <option>United States</option>
                </select>
              </div>

              <div>
                <label htmlFor="help-option" className="block text-xs sm:text-sm font-medium text-gray-900">
                  How Can We Help You?
                </label>
                <select 
                  id="help-option" 
                  name="help-option" 
                  className="mt-1 block w-full rounded-md border-gray-300 bg-white py-2 px-3 shadow-sm focus:border-blue-600 focus:outline-none focus:ring-blue-600 text-xs sm:text-sm"
                >
                  <option>Select Option</option>
                  <option>Consulting</option>
                  <option>Support</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs sm:text-sm font-medium text-gray-900">
                  Message
                </label>
                <textarea 
                  rows={3} 
                  name="message" 
                  id="message" 
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-600 focus:ring-blue-600 p-2 text-xs sm:text-sm"
                />
              </div>

              <div>
                <button 
                  type="submit" 
                  className="flex w-full justify-center rounded-md border border-transparent bg-blue-800 py-2 px-3 text-xs sm:text-sm font-medium text-white shadow-sm hover:bg-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-800 focus:ring-offset-2 transition-colors"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConsultationSection;