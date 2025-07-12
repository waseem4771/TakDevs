// 'use client'
// import React from 'react'
// import WhyUsSection from './WhyUsSection';



// const WhyUs = () => {
//   return (
//     <>
//     <WhyUsSection/>
    
//      {/* <main className="min-h-screen">
      
//       <h1>Why Us TakDevs Page</h1>
//     </main> */}
//     </>
//   )
// }

// export default WhyUs;


// 'use client'
// import React from 'react'
// import WhyUsSection from './WhyUsSection';

// const WhyUs = () => {
//   return (
//     <div className="min-h-screen w-full">
//       <WhyUsSection />
//     </div>
//   )
// }

// export default WhyUs;






'use client'
import React from 'react'
import WhyUsSection from './WhyUsSection';
import CoreValues from './CoreValue';
import CultureBanner from './CultureBanner';
import ImapctBanner from './ImpactBanner';
import StatsCard from './StatsCard';
import ExecutiveManagement from './ExecutiveManagement';
import ClientShowcase from './ClientShowcase';
import ContactSection from '@/components/ContactSection/ContactSection';


const WhyUs = () => {
  return (
    <div className="min-h-screen w-full bg-white">
      <WhyUsSection />
      <CoreValues/>
      <CultureBanner/>
      <ImapctBanner/>
      <StatsCard/>
      <ExecutiveManagement/>
      <ClientShowcase/>
      <ContactSection/>
    </div>
  )
}

export default WhyUs;