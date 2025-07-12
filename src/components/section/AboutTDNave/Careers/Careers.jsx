

'use client'
import React from 'react'
import BeTakDev from './BeTakDev';
import OpenPositions from './OpenPositions';
import Solutions from './Solutions/Solutions';
import CultureBanner from '../About/CultureBanner';
import ContactSection from '@/components/ContactSection/ContactSection';



const Careers = () => {
  return (
    <div className="min-h-screen w-full bg-white">
      
     <BeTakDev/>
     <OpenPositions/>
     <Solutions/>
     <CultureBanner/>
     <ContactSection/>
    </div>
    // <>
    //     <BeTakDev/>
    //  <OpenPositions/>
    //  <Solutions/>
    // </>
  )
}

export default Careers;