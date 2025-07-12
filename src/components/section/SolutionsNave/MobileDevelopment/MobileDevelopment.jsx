'use client'
import React from 'react'
import HeroSection from './HeroSection';
import WebDevelopmentCapabilities from './WebDevelopmentCapabilities';
import CraftingDigital from './CraftingDigital';
import WhyChooseUs from './WhyChooseUs';
import TechnologiesSection from './TechnologiesSection';
import Testimonials from '@/components/Testimonials/Testimonials';
import FAQSection from './FAQSection';

const MobileDevelopment = () => {
  return (
    <>
     <HeroSection/>
     <WebDevelopmentCapabilities/>
     <CraftingDigital/>
     <WhyChooseUs/>
     <TechnologiesSection/>
     <Testimonials/>
     <FAQSection/>
     {/* <main className="min-h-screen">
      
      <h1>Web App Development Page</h1>
    </main> */}
    </>
  )
}

export default MobileDevelopment;