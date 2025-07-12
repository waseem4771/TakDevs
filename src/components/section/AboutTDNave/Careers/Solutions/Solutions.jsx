// import React from 'react';
// import Head from 'next/head';

// // Icons
// const IconPaidLeaves = () => ( <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M17 10H19C20.1046 10 21 10.8954 21 12V19C21 20.1046 20.1046 21 19 21H5C3.89543 21 3 20.1046 3 19V12C3 10.8954 3.89543 10 5 10H7" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> <path d="M7 10V8C7 5.23858 9.23858 3 12 3C14.7614 3 17 5.23858 17 8V10" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> <path d="M12 16V16.01" stroke="#4f46e5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> <path d="M12 12C11.2044 12 10.4413 12.3161 9.87868 12.8787C9.31607 13.4413 9 14.2044 9 15C9 16.6569 10.3431 18 12 18C13.6569 18 15 16.6569 15 15C15 14.2044 14.6839 13.4413 14.1213 12.8787C13.5587 12.3161 12.7956 12 12 12Z" stroke="#4f46e5" strokeWidth="1.5"/> </svg> );
// const IconInsurance = () => ( <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M12 21.6279L5.34302 17.581C4.46907 17.0284 3.81812 16.1158 3.53125 15.0624L2.03125 9.06238C1.65178 7.69333 2.15818 6.21631 3.28431 5.34302L9.28431 1.2969C10.8524 -0.0409927 13.1476 -0.0409921 14.7157 1.2969L20.7157 5.34302C21.8418 6.21631 22.3482 7.69333 21.9688 9.06238L20.4687 15.0624C20.1819 16.1158 19.5309 17.0284 18.657 17.581L12 21.6279Z" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> <path d="M9.5 12.5L11 14L14.5 10.5" stroke="#4f46e5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> </svg> );
// const IconBonus = () => ( <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M2 12C2 7.28599 2 4.92898 3.46447 3.46447C4.92898 2 7.28599 2 12 2C16.714 2 19.071 2 20.5355 3.46447C22 4.92898 22 7.28599 22 12V13C22 15.6332 22 16.9497 21.284 17.8963C20.568 18.8428 19.3314 19.143 16.8582 19.7434L15.4868 20.0887C13.4118 20.5882 12.3743 20.838 11.5355 20.5355C10.6967 20.2331 10.0231 19.5595 9.72068 18.7207C9.4182 17.8819 9.66805 16.8444 10.1677 14.7694L10.8323 11.9113C10.9768 11.3553 11.0491 11.0773 11.2312 10.8652C11.4134 10.653 11.6668 10.5312 11.942 10.5312H13.5" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round"/> <path d="M5.5 11.5L9.5 7.5" stroke="#4f46e5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> <path d="M9.5 11.5L5.5 7.5" stroke="#4f46e5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> <path d="M9 3L9 2" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> <path d="M15 3V2" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> <path d="M6 6L5 5" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> <path d="M18 6L19 5" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> </svg> );
// const IconTraining = () => ( <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M20 10H4V18C4 19.1046 4.89543 20 6 20H18C19.1046 20 20 19.1046 20 18V10Z" stroke="#1e2958" strokeWidth="1.5"/> <path d="M4 10L12 3L20 10" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> <path d="M12 14H12.01" stroke="#4f46e5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> <path d="M9 17H15" stroke="#4f46e5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> </svg> );
// const IconWellness = () => ( <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M12 6.5C12.8284 6.5 13.5 5.82843 13.5 5C13.5 4.17157 12.8284 3.5 12 3.5C11.1716 3.5 10.5 4.17157 10.5 5C10.5 5.82843 11.1716 6.5 12 6.5Z" stroke="#4f46e5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> <path d="M12 21C16.4183 21 20 17.4183 20 13C20 8.58172 16.4183 5 12 5C7.58172 5 4 8.58172 4 13C4 17.4183 7.58172 21 12 21Z" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> <path d="M12 17C10.3431 17 9 15.6569 9 14C9 13.1921 9.35805 12.4533 9.94433 11.9443C10.5306 11.4354 11.2694 11.0774 12.0774 11.0774C13.6569 11.0774 15 12.4205 15 14.0774" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> </svg> );
// const IconTeam = () => ( <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <circle cx="12" cy="6" r="3" stroke="#1e2958" strokeWidth="1.5"/> <path d="M18 19C18 16.7909 16.2091 15 14 15H10C7.79086 15 6 16.7909 6 19" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round"/> <circle cx="6" cy="11" r="2" stroke="#4f46e5" strokeWidth="1.5"/> <path d="M10 14C10 12.8954 9.10457 12 8 12H4C2.89543 12 2 12.8954 2 14" stroke="#4f46e5" strokeWidth="1.5" strokeLinecap="round"/> <circle cx="18" cy="11" r="2" stroke="#4f46e5" strokeWidth="1.5"/> <path d="M22 14C22 12.8954 21.1046 12 20 12H16C14.8954 12 14 12.8954 14 14" stroke="#4f46e5" strokeWidth="1.5" strokeLinecap="round"/> </svg> );
// const IconDevelopment = () => ( <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#1e2958" strokeWidth="1.5"/> <path d="M12 12L15.5 15.5M12 12V6.5M12 12L8.5 15.5" stroke="#4f46e5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> <path d="M10 8L14 8" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> </svg> );
// const IconRecognition = () => ( <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M22 13V18C22 19.1046 21.1046 20 20 20H4C2.89543 20 2 19.1046 2 18V8C2 6.89543 2.89543 6 4 6H12" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round"/> <path d="M18 4L20 6L18 8" stroke="#4f46e5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> <path d="M16 4L14 6L16 8" stroke="#4f46e5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> <path d="M4 11H12" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round"/> <path d="M4 15H8" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round"/> </svg> );

// // Perk Card Component
// const PerkCard = ({ icon: Icon, title, description }) => (
//   <div className="bg-white p-6 rounded-xl shadow-sm flex flex-col gap-4 h-full">
//     <div className="h-12 w-12 flex items-center justify-center">
//       <Icon />
//     </div>
//     <h3 className="text-lg font-bold text-gray-900">{title}</h3>
//     <p className="text-gray-600 text-sm">{description}</p>
//   </div>
// );

// export default function PerksSection() {
//   const perksData = [
//     { icon: IconPaidLeaves, title: "Paid Leaves", description: "Three weeks of paid leaves annually to ensure work-life balance." },
//     { icon: IconInsurance, title: "Comprehensive Insurance", description: "Competitive health insurance covering everything from sickness to major accidents." },
//     { icon: IconBonus, title: "Performance Bonuses", description: "Bonuses for all employees to reward exceptional work and dedication." },
//     { icon: IconTraining, title: "Training & Education", description: "Opportunities for internships, certifications, leadership training and more." },
//     { icon: IconWellness, title: "Employee Wellness Program", description: "Access to wellness resources, mental health support and fitness incentives." },
//     { icon: IconTeam, title: "Team Events", description: "Regular teambuilding activities and company outings to foster a strong team spirit." },
//     { icon: IconDevelopment, title: "Professional Development", description: "Funding for attending industry conferences, workshops and courses." },
//     { icon: IconRecognition, title: "Employee Recognition Programs", description: "Regular awards and recognition for outstanding contributions and achievements." },
//   ];

//   return (
//     <>
//       <Head>
//         <style jsx>{`
//           .peachy-background {
//             background-image: url('/images/Awards/award2.jpeg');
//             background-size: cover;
//             background-position: center;
//             background-repeat: no-repeat;
//           }
//         `}</style>
//       </Head>
      
//       <section className="peachy-background py-12 md:py-20">
//         <div className="container mx-auto px-4">
//           <div className="text-center mb-12">
//             <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Perks Worth Your Time</h1>
//           </div>
          
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
//             {perksData.map((perk, index) => (
//               <PerkCard
//                 key={index}
//                 icon={perk.icon}
//                 title={perk.title}
//                 description={perk.description}
//               />
//             ))}
//           </div>
          
//           <div className="text-center mt-12">
//             <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-3 rounded-lg transition-colors">
//               Explore Open Positions
//             </button>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }







// import React from 'react';
// import Head from 'next/head';
// import { motion } from 'framer-motion';

// // Icons
// const IconPaidLeaves = () => ( <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M17 10H19C20.1046 10 21 10.8954 21 12V19C21 20.1046 20.1046 21 19 21H5C3.89543 21 3 20.1046 3 19V12C3 10.8954 3.89543 10 5 10H7" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> <path d="M7 10V8C7 5.23858 9.23858 3 12 3C14.7614 3 17 5.23858 17 8V10" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> <path d="M12 16V16.01" stroke="#4f46e5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> <path d="M12 12C11.2044 12 10.4413 12.3161 9.87868 12.8787C9.31607 13.4413 9 14.2044 9 15C9 16.6569 10.3431 18 12 18C13.6569 18 15 16.6569 15 15C15 14.2044 14.6839 13.4413 14.1213 12.8787C13.5587 12.3161 12.7956 12 12 12Z" stroke="#4f46e5" strokeWidth="1.5"/> </svg> );
// const IconInsurance = () => ( <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M12 21.6279L5.34302 17.581C4.46907 17.0284 3.81812 16.1158 3.53125 15.0624L2.03125 9.06238C1.65178 7.69333 2.15818 6.21631 3.28431 5.34302L9.28431 1.2969C10.8524 -0.0409927 13.1476 -0.0409921 14.7157 1.2969L20.7157 5.34302C21.8418 6.21631 22.3482 7.69333 21.9688 9.06238L20.4687 15.0624C20.1819 16.1158 19.5309 17.0284 18.657 17.581L12 21.6279Z" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> <path d="M9.5 12.5L11 14L14.5 10.5" stroke="#4f46e5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> </svg> );
// const IconBonus = () => ( <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M2 12C2 7.28599 2 4.92898 3.46447 3.46447C4.92898 2 7.28599 2 12 2C16.714 2 19.071 2 20.5355 3.46447C22 4.92898 22 7.28599 22 12V13C22 15.6332 22 16.9497 21.284 17.8963C20.568 18.8428 19.3314 19.143 16.8582 19.7434L15.4868 20.0887C13.4118 20.5882 12.3743 20.838 11.5355 20.5355C10.6967 20.2331 10.0231 19.5595 9.72068 18.7207C9.4182 17.8819 9.66805 16.8444 10.1677 14.7694L10.8323 11.9113C10.9768 11.3553 11.0491 11.0773 11.2312 10.8652C11.4134 10.653 11.6668 10.5312 11.942 10.5312H13.5" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round"/> <path d="M5.5 11.5L9.5 7.5" stroke="#4f46e5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> <path d="M9.5 11.5L5.5 7.5" stroke="#4f46e5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> <path d="M9 3L9 2" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> <path d="M15 3V2" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> <path d="M6 6L5 5" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> <path d="M18 6L19 5" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> </svg> );
// const IconTraining = () => ( <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M20 10H4V18C4 19.1046 4.89543 20 6 20H18C19.1046 20 20 19.1046 20 18V10Z" stroke="#1e2958" strokeWidth="1.5"/> <path d="M4 10L12 3L20 10" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> <path d="M12 14H12.01" stroke="#4f46e5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> <path d="M9 17H15" stroke="#4f46e5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> </svg> );
// const IconWellness = () => ( <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M12 6.5C12.8284 6.5 13.5 5.82843 13.5 5C13.5 4.17157 12.8284 3.5 12 3.5C11.1716 3.5 10.5 4.17157 10.5 5C10.5 5.82843 11.1716 6.5 12 6.5Z" stroke="#4f46e5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> <path d="M12 21C16.4183 21 20 17.4183 20 13C20 8.58172 16.4183 5 12 5C7.58172 5 4 8.58172 4 13C4 17.4183 7.58172 21 12 21Z" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> <path d="M12 17C10.3431 17 9 15.6569 9 14C9 13.1921 9.35805 12.4533 9.94433 11.9443C10.5306 11.4354 11.2694 11.0774 12.0774 11.0774C13.6569 11.0774 15 12.4205 15 14.0774" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> </svg> );
// const IconTeam = () => ( <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <circle cx="12" cy="6" r="3" stroke="#1e2958" strokeWidth="1.5"/> <path d="M18 19C18 16.7909 16.2091 15 14 15H10C7.79086 15 6 16.7909 6 19" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round"/> <circle cx="6" cy="11" r="2" stroke="#4f46e5" strokeWidth="1.5"/> <path d="M10 14C10 12.8954 9.10457 12 8 12H4C2.89543 12 2 12.8954 2 14" stroke="#4f46e5" strokeWidth="1.5" strokeLinecap="round"/> <circle cx="18" cy="11" r="2" stroke="#4f46e5" strokeWidth="1.5"/> <path d="M22 14C22 12.8954 21.1046 12 20 12H16C14.8954 12 14 12.8954 14 14" stroke="#4f46e5" strokeWidth="1.5" strokeLinecap="round"/> </svg> );
// const IconDevelopment = () => ( <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#1e2958" strokeWidth="1.5"/> <path d="M12 12L15.5 15.5M12 12V6.5M12 12L8.5 15.5" stroke="#4f46e5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> <path d="M10 8L14 8" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> </svg> );
// const IconRecognition = () => ( <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M22 13V18C22 19.1046 21.1046 20 20 20H4C2.89543 20 2 19.1046 2 18V8C2 6.89543 2.89543 6 4 6H12" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round"/> <path d="M18 4L20 6L18 8" stroke="#4f46e5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> <path d="M16 4L14 6L16 8" stroke="#4f46e5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> <path d="M4 11H12" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round"/> <path d="M4 15H8" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round"/> </svg> );

// // Animated Icon Component
// const AnimatedIcon = ({ children }) => {
//   return (
//     <motion.div
//       animate={{ 
//         rotate: 360,
//       }}
//       transition={{
//         duration: 15,
//         repeat: Infinity,
//         ease: "linear"
//       }}
//       className="h-12 w-12 flex items-center justify-center"
//     >
//       {children}
//     </motion.div>
//   );
// };

// // Perk Card Component
// const PerkCard = ({ icon: Icon, title, description }) => (
//   <motion.div 
//     className="bg-white p-6 rounded-xl shadow-sm flex flex-col gap-4 h-full"
//     whileHover={{ y: -5 }}
//     transition={{ duration: 0.3 }}
//   >
//     <AnimatedIcon>
//       <Icon />
//     </AnimatedIcon>
//     <h3 className="text-lg font-bold text-gray-900">{title}</h3>
//     <p className="text-gray-600 text-sm">{description}</p>
//   </motion.div>
// );

// export default function PerksSection() {
//   const perksData = [
//     { icon: IconPaidLeaves, title: "Paid Leaves", description: "Three weeks of paid leaves annually to ensure work-life balance." },
//     { icon: IconInsurance, title: "Comprehensive Insurance", description: "Competitive health insurance covering everything from sickness to major accidents." },
//     { icon: IconBonus, title: "Performance Bonuses", description: "Bonuses for all employees to reward exceptional work and dedication." },
//     { icon: IconTraining, title: "Training & Education", description: "Opportunities for internships, certifications, leadership training and more." },
//     { icon: IconWellness, title: "Employee Wellness Program", description: "Access to wellness resources, mental health support and fitness incentives." },
//     { icon: IconTeam, title: "Team Events", description: "Regular teambuilding activities and company outings to foster a strong team spirit." },
//     { icon: IconDevelopment, title: "Professional Development", description: "Funding for attending industry conferences, workshops and courses." },
//     { icon: IconRecognition, title: "Employee Recognition Programs", description: "Regular awards and recognition for outstanding contributions and achievements." },
//   ];

//   return (
//     <>
//       <Head>
//         <style>
//           {`
//             .peachy-background {
//               /* First try with just the image */
//               {/* background-image: url('/images/Awards/award2.jpeg'); */}
              
//               /* Alternative with gradient overlay */
//                background-image: linear-gradient(rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.8)), url('/images/Awards/award2.jpeg'); 
              
//               background-size: cover;
//               background-position: center;
//               background-repeat: no-repeat;
//               background-attachment: fixed;
//               min-height: 100vh;
//               position: relative;
//             }
            
//             /* Fallback background */
//             .peachy-background::before {
//               content: '';
//               position: absolute;
//               top: 0;
//               left: 0;
//               right: 0;
//               bottom: 0;
//               background-color: rgba(255, 245, 240, 0.7);
//               z-index: 0;
//             }
            
//             .content-wrapper {
//               position: relative;
//               z-index: 1;
//             }
            
//             @media (max-width: 768px) {
//               .peachy-background {
//                 background-attachment: scroll;
//               }
//             }
//           `}
//         </style>
//       </Head>
      
//       <section className="peachy-background py-16">
//         <div className="container mx-auto px-4 content-wrapper">
//           <motion.div 
//             className="max-w-4xl mx-auto text-center mb-12"
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5 }}
//           >
//             <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Perks Worth Your Time</h1>
//             <p className="text-gray-600">Discover the benefits that make working with us special</p>
//           </motion.div>
          
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
//             {perksData.map((perk, index) => (
//               <motion.div
//                 key={index}
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: index * 0.1, duration: 0.5 }}
//               >
//                 <PerkCard
//                   icon={perk.icon}
//                   title={perk.title}
//                   description={perk.description}
//                 />
//               </motion.div>
//             ))}
//           </div>
          
//           <motion.div 
//             className="text-center mt-12"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.8, duration: 0.5 }}
//           >
//             <motion.button 
//               className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-6 py-3 rounded-lg transition-colors"
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//             >
//               Explore Open Positions
//             </motion.button>
//           </motion.div>
//         </div>
//       </section>
//     </>
//   );
// }












// import React from 'react';
// import { motion } from 'framer-motion';

// // Icons
// const IconPaidLeaves = () => ( 
//   <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> 
//     <path d="M17 10H19C20.1046 10 21 10.8954 21 12V19C21 20.1046 20.1046 21 19 21H5C3.89543 21 3 20.1046 3 19V12C3 10.8954 3.89543 10 5 10H7" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> 
//     <path d="M7 10V8C7 5.23858 9.23858 3 12 3C14.7614 3 17 5.23858 17 8V10" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> 
//     <path d="M12 16V16.01" stroke="#4f46e5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> 
//     <path d="M12 12C11.2044 12 10.4413 12.3161 9.87868 12.8787C9.31607 13.4413 9 14.2044 9 15C9 16.6569 10.3431 18 12 18C13.6569 18 15 16.6569 15 15C15 14.2044 14.6839 13.4413 14.1213 12.8787C13.5587 12.3161 12.7956 12 12 12Z" stroke="#4f46e5" strokeWidth="1.5"/> 
//   </svg> 
// );

// const IconInsurance = () => ( 
//   <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> 
//     <path d="M12 21.6279L5.34302 17.581C4.46907 17.0284 3.81812 16.1158 3.53125 15.0624L2.03125 9.06238C1.65178 7.69333 2.15818 6.21631 3.28431 5.34302L9.28431 1.2969C10.8524 -0.0409927 13.1476 -0.0409921 14.7157 1.2969L20.7157 5.34302C21.8418 6.21631 22.3482 7.69333 21.9688 9.06238L20.4687 15.0624C20.1819 16.1158 19.5309 17.0284 18.657 17.581L12 21.6279Z" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> 
//     <path d="M9.5 12.5L11 14L14.5 10.5" stroke="#4f46e5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> 
//   </svg> 
// );

// const IconBonus = () => ( 
//   <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> 
//     <path d="M2 12C2 7.28599 2 4.92898 3.46447 3.46447C4.92898 2 7.28599 2 12 2C16.714 2 19.071 2 20.5355 3.46447C22 4.92898 22 7.28599 22 12V13C22 15.6332 22 16.9497 21.284 17.8963C20.568 18.8428 19.3314 19.143 16.8582 19.7434L15.4868 20.0887C13.4118 20.5882 12.3743 20.838 11.5355 20.5355C10.6967 20.2331 10.0231 19.5595 9.72068 18.7207C9.4182 17.8819 9.66805 16.8444 10.1677 14.7694L10.8323 11.9113C10.9768 11.3553 11.0491 11.0773 11.2312 10.8652C11.4134 10.653 11.6668 10.5312 11.942 10.5312H13.5" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round"/> 
//     <path d="M5.5 11.5L9.5 7.5" stroke="#4f46e5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> 
//     <path d="M9.5 11.5L5.5 7.5" stroke="#4f46e5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> 
//     <path d="M9 3L9 2" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> 
//     <path d="M15 3V2" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> 
//     <path d="M6 6L5 5" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> 
//     <path d="M18 6L19 5" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> 
//   </svg> 
// );

// const IconTraining = () => ( 
//   <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> 
//     <path d="M20 10H4V18C4 19.1046 4.89543 20 6 20H18C19.1046 20 20 19.1046 20 18V10Z" stroke="#1e2958" strokeWidth="1.5"/> 
//     <path d="M4 10L12 3L20 10" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> 
//     <path d="M12 14H12.01" stroke="#4f46e5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> 
//     <path d="M9 17H15" stroke="#4f46e5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> 
//   </svg> 
// );

// const IconWellness = () => ( 
//   <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> 
//     <path d="M12 6.5C12.8284 6.5 13.5 5.82843 13.5 5C13.5 4.17157 12.8284 3.5 12 3.5C11.1716 3.5 10.5 4.17157 10.5 5C10.5 5.82843 11.1716 6.5 12 6.5Z" stroke="#4f46e5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> 
//     <path d="M12 21C16.4183 21 20 17.4183 20 13C20 8.58172 16.4183 5 12 5C7.58172 5 4 8.58172 4 13C4 17.4183 7.58172 21 12 21Z" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> 
//     <path d="M12 17C10.3431 17 9 15.6569 9 14C9 13.1921 9.35805 12.4533 9.94433 11.9443C10.5306 11.4354 11.2694 11.0774 12.0774 11.0774C13.6569 11.0774 15 12.4205 15 14.0774" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> 
//   </svg> 
// );

// const IconTeam = () => ( 
//   <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> 
//     <circle cx="12" cy="6" r="3" stroke="#1e2958" strokeWidth="1.5"/> 
//     <path d="M18 19C18 16.7909 16.2091 15 14 15H10C7.79086 15 6 16.7909 6 19" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round"/> 
//     <circle cx="6" cy="11" r="2" stroke="#4f46e5" strokeWidth="1.5"/> 
//     <path d="M10 14C10 12.8954 9.10457 12 8 12H4C2.89543 12 2 12.8954 2 14" stroke="#4f46e5" strokeWidth="1.5" strokeLinecap="round"/> 
//     <circle cx="18" cy="11" r="2" stroke="#4f46e5" strokeWidth="1.5"/> 
//     <path d="M22 14C22 12.8954 21.1046 12 20 12H16C14.8954 12 14 12.8954 14 14" stroke="#4f46e5" strokeWidth="1.5" strokeLinecap="round"/> 
//   </svg> 
// );

// const IconDevelopment = () => ( 
//   <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> 
//     <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#1e2958" strokeWidth="1.5"/> 
//     <path d="M12 12L15.5 15.5M12 12V6.5M12 12L8.5 15.5" stroke="#4f46e5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> 
//     <path d="M10 8L14 8" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> 
//   </svg> 
// );

// const IconRecognition = () => ( 
//   <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> 
//     <path d="M22 13V18C22 19.1046 21.1046 20 20 20H4C2.89543 20 2 19.1046 2 18V8C2 6.89543 2.89543 6 4 6H12" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round"/> 
//     <path d="M18 4L20 6L18 8" stroke="#4f46e5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> 
//     <path d="M16 4L14 6L16 8" stroke="#4f46e5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> 
//     <path d="M4 11H12" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round"/> 
//     <path d="M4 15H8" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round"/> 
//   </svg> 
// );

// // Animated Icon Component
// const AnimatedIcon = ({ children }) => {
//   return (
//     <motion.div
//       animate={{ 
//         rotate: 360,
//       }}
//       transition={{
//         duration: 15,
//         repeat: Infinity,
//         ease: "linear"
//       }}
//       className="h-12 w-12 flex items-center justify-center"
//     >
//       {children}
//     </motion.div>
//   );
// };

// // Perk Card Component
// const PerkCard = ({ icon: Icon, title, description }) => (
//   <motion.div 
//     className="bg-white p-6 rounded-xl shadow-sm flex flex-col gap-4 h-full"
//     whileHover={{ y: -5 }}
//     transition={{ duration: 0.3 }}
//   >
//     <AnimatedIcon>
//       <Icon />
//     </AnimatedIcon>
//     <h3 className="text-lg font-bold text-gray-900">{title}</h3>
//     <p className="text-gray-600 text-sm">{description}</p>
//   </motion.div>
// );

// export default function PerksSection() {
//   const perksData = [
//     { icon: IconPaidLeaves, title: "Paid Leaves", description: "Three weeks of paid leaves annually to ensure work-life balance." },
//     { icon: IconInsurance, title: "Comprehensive Insurance", description: "Competitive health insurance covering everything from sickness to major accidents." },
//     { icon: IconBonus, title: "Performance Bonuses", description: "Bonuses for all employees to reward exceptional work and dedication." },
//     { icon: IconTraining, title: "Training & Education", description: "Opportunities for internships, certifications, leadership training and more." },
//     { icon: IconWellness, title: "Employee Wellness Program", description: "Access to wellness resources, mental health support and fitness incentives." },
//     { icon: IconTeam, title: "Team Events", description: "Regular teambuilding activities and company outings to foster a strong team spirit." },
//     { icon: IconDevelopment, title: "Professional Development", description: "Funding for attending industry conferences, workshops and courses." },
//     { icon: IconRecognition, title: "Employee Recognition Programs", description: "Regular awards and recognition for outstanding contributions and achievements." },
//   ];

//   return (
//     <div className="relative min-h-screen">
//       {/* Background Image with Overlay */}
//       <div 
//         className="fixed inset-0 z-0 bg-[url('/images/Awards/award2.jpeg')] bg-cover bg-center"
//         style={{
//           backgroundImage: "linear-gradient(rgba(255,255,255,0.9), rgba(255,255,255,0.9))",
//           backgroundBlendMode: "overlay"
//         }}
//       ></div>
      
//       {/* Content */}
//       <div className="relative z-10 py-16">
//         <div className="container mx-auto px-4">
//           <motion.div 
//             className="max-w-4xl mx-auto text-center mb-12"
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5 }}
//           >
//             <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Perks Worth Your Time</h1>
//             <p className="text-gray-600">Discover the benefits that make working with us special</p>
//           </motion.div>
          
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
//             {perksData.map((perk, index) => (
//               <motion.div
//                 key={index}
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: index * 0.1, duration: 0.5 }}
//               >
//                 <PerkCard
//                   icon={perk.icon}
//                   title={perk.title}
//                   description={perk.description}
//                 />
//               </motion.div>
//             ))}
//           </div>
          
//           <motion.div 
//             className="text-center mt-12"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.8, duration: 0.5 }}
//           >
//             <motion.button 
//               className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-6 py-3 rounded-lg transition-colors"
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//             >
//               Explore Open Positions
//             </motion.button>
//           </motion.div>
//         </div>
//       </div>
//     </div>
//   );
// }
















import React from 'react';
import { motion } from 'framer-motion';

// Icons
const IconPaidLeaves = () => ( 
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M17 10H19C20.1046 10 21 10.8954 21 12V19C21 20.1046 20.1046 21 19 21H5C3.89543 21 3 20.1046 3 19V12C3 10.8954 3.89543 10 5 10H7" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M7 10V8C7 5.23858 9.23858 3 12 3C14.7614 3 17 5.23858 17 8V10" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 16V16.01" stroke="#4f46e5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 12C11.2044 12 10.4413 12.3161 9.87868 12.8787C9.31607 13.4413 9 14.2044 9 15C9 16.6569 10.3431 18 12 18C13.6569 18 15 16.6569 15 15C15 14.2044 14.6839 13.4413 14.1213 12.8787C13.5587 12.3161 12.7956 12 12 12Z" stroke="#4f46e5" strokeWidth="1.5"/>
  </svg>
);

const IconInsurance = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 21.6279L5.34302 17.581C4.46907 17.0284 3.81812 16.1158 3.53125 15.0624L2.03125 9.06238C1.65178 7.69333 2.15818 6.21631 3.28431 5.34302L9.28431 1.2969C10.8524 -0.0409927 13.1476 -0.0409921 14.7157 1.2969L20.7157 5.34302C21.8418 6.21631 22.3482 7.69333 21.9688 9.06238L20.4687 15.0624C20.1819 16.1158 19.5309 17.0284 18.657 17.581L12 21.6279Z" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M9.5 12.5L11 14L14.5 10.5" stroke="#4f46e5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const IconBonus = () => ( 
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> 
    <path d="M2 12C2 7.28599 2 4.92898 3.46447 3.46447C4.92898 2 7.28599 2 12 2C16.714 2 19.071 2 20.5355 3.46447C22 4.92898 22 7.28599 22 12V13C22 15.6332 22 16.9497 21.284 17.8963C20.568 18.8428 19.3314 19.143 16.8582 19.7434L15.4868 20.0887C13.4118 20.5882 12.3743 20.838 11.5355 20.5355C10.6967 20.2331 10.0231 19.5595 9.72068 18.7207C9.4182 17.8819 9.66805 16.8444 10.1677 14.7694L10.8323 11.9113C10.9768 11.3553 11.0491 11.0773 11.2312 10.8652C11.4134 10.653 11.6668 10.5312 11.942 10.5312H13.5" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round"/> 
    <path d="M5.5 11.5L9.5 7.5" stroke="#4f46e5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> 
    <path d="M9.5 11.5L5.5 7.5" stroke="#4f46e5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> 
    <path d="M9 3L9 2" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> 
    <path d="M15 3V2" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> 
    <path d="M6 6L5 5" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> 
    <path d="M18 6L19 5" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> 
  </svg> 
);

const IconTraining = () => ( 
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> 
    <path d="M20 10H4V18C4 19.1046 4.89543 20 6 20H18C19.1046 20 20 19.1046 20 18V10Z" stroke="#1e2958" strokeWidth="1.5"/> 
    <path d="M4 10L12 3L20 10" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> 
    <path d="M12 14H12.01" stroke="#4f46e5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> 
    <path d="M9 17H15" stroke="#4f46e5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> 
  </svg> 
);

const IconWellness = () => ( 
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> 
    <path d="M12 6.5C12.8284 6.5 13.5 5.82843 13.5 5C13.5 4.17157 12.8284 3.5 12 3.5C11.1716 3.5 10.5 4.17157 10.5 5C10.5 5.82843 11.1716 6.5 12 6.5Z" stroke="#4f46e5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> 
    <path d="M12 21C16.4183 21 20 17.4183 20 13C20 8.58172 16.4183 5 12 5C7.58172 5 4 8.58172 4 13C4 17.4183 7.58172 21 12 21Z" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> 
    <path d="M12 17C10.3431 17 9 15.6569 9 14C9 13.1921 9.35805 12.4533 9.94433 11.9443C10.5306 11.4354 11.2694 11.0774 12.0774 11.0774C13.6569 11.0774 15 12.4205 15 14.0774" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> 
  </svg> 
);

const IconTeam = () => ( 
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> 
    <circle cx="12" cy="6" r="3" stroke="#1e2958" strokeWidth="1.5"/> 
    <path d="M18 19C18 16.7909 16.2091 15 14 15H10C7.79086 15 6 16.7909 6 19" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round"/> 
    <circle cx="6" cy="11" r="2" stroke="#4f46e5" strokeWidth="1.5"/> 
    <path d="M10 14C10 12.8954 9.10457 12 8 12H4C2.89543 12 2 12.8954 2 14" stroke="#4f46e5" strokeWidth="1.5" strokeLinecap="round"/> 
    <circle cx="18" cy="11" r="2" stroke="#4f46e5" strokeWidth="1.5"/> 
    <path d="M22 14C22 12.8954 21.1046 12 20 12H16C14.8954 12 14 12.8954 14 14" stroke="#4f46e5" strokeWidth="1.5" strokeLinecap="round"/> 
  </svg> 
);

const IconDevelopment = () => ( 
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> 
    <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#1e2958" strokeWidth="1.5"/> 
    <path d="M12 12L15.5 15.5M12 12V6.5M12 12L8.5 15.5" stroke="#4f46e5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> 
    <path d="M10 8L14 8" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> 
  </svg> 
);

const IconRecognition = () => ( 
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> 
    <path d="M22 13V18C22 19.1046 21.1046 20 20 20H4C2.89543 20 2 19.1046 2 18V8C2 6.89543 2.89543 6 4 6H12" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round"/> 
    <path d="M18 4L20 6L18 8" stroke="#4f46e5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> 
    <path d="M16 4L14 6L16 8" stroke="#4f46e5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> 
    <path d="M4 11H12" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round"/> 
    <path d="M4 15H8" stroke="#1e2958" strokeWidth="1.5" strokeLinecap="round"/> 
  </svg> 
);


// Animated Icon Component
const AnimatedIcon = ({ children }) => {
  return (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      className="h-12 w-12 flex items-center justify-center"
    >
      {children}
    </motion.div>
  );
};

// Perk Card Component
const PerkCard = ({ icon: Icon, title, description }) => (
  <motion.div 
    className="bg-white p-6 rounded-xl shadow-sm flex flex-col gap-4 h-full"
    whileHover={{ y: -5 }}
    transition={{ duration: 0.3 }}
  >
    <AnimatedIcon><Icon /></AnimatedIcon>
    <h3 className="text-lg font-bold text-gray-900">{title}</h3>
    <p className="text-gray-600 text-sm">{description}</p>
  </motion.div>
);

export default function PerksSection() {
  const perksData = [
    { icon: IconPaidLeaves, title: "Paid Leaves", description: "Three weeks of paid leaves annually to ensure work-life balance." },
    { icon: IconInsurance, title: "Comprehensive Insurance", description: "Competitive health insurance covering everything from sickness to major accidents." },
    { icon: IconBonus, title: "Performance Bonuses", description: "Bonuses for all employees to reward exceptional work and dedication." },
    { icon: IconTraining, title: "Training & Education", description: "Opportunities for internships, certifications, leadership training and more." },
    { icon: IconWellness, title: "Employee Wellness Program", description: "Access to wellness resources, mental health support and fitness incentives." },
    { icon: IconTeam, title: "Team Events", description: "Regular teambuilding activities and company outings to foster a strong team spirit." },
    { icon: IconDevelopment, title: "Professional Development", description: "Funding for attending industry conferences, workshops and courses." },
    { icon: IconRecognition, title: "Employee Recognition Programs", description: "Regular awards and recognition for outstanding contributions and achievements." },
  ];

  return (
    <section 
      className="relative py-16 min-h-screen w-full overflow-hidden"
      style={{
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.85), rgba(255,255,255,0.85)),
          url('/images/Awards/award7.jpeg')
        `,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Content Container */}
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          className="max-w-4xl mx-auto text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Perks Worth Your Time</h1>
          <p className="text-gray-600">Discover the benefits that make working with us special</p>
        </motion.div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {perksData.map((perk, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <PerkCard {...perk} />
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          <motion.button 
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-6 py-3 rounded-lg transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Explore Open Positions
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}