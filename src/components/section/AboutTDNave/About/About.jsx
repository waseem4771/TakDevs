'use client'
import React from 'react'
import Journey from './Journey';
import QualityBanner from './QualityBanner';
import ServicesSection from './ServicesSection';
import TeamBanner from './TeamBanner';
import AnimatedAboutHome from './AnimatedAboutHome';
import CultureBanner from './CultureBanner';
import ContactSection from '@/components/ContactSection/ContactSection';


const About = () => {
  return (
    <>
     {/* <HeroSection/>
     <WebDevelopmentCapabilities/>
     <CraftingDigital/>
     <WhyChooseUs/>
     <TechnologiesSection/>
     <Testimonials/>
     <FAQSection/> */}
     <Journey/>
     <QualityBanner/>
     <ServicesSection/>
     <TeamBanner/>
     <AnimatedAboutHome/>
     <CultureBanner/>
     <ContactSection/>
     
     {/* <main className="min-h-screen">
      
      <h1>About TakDevs Page</h1>
    </main> */}
    </>
  )
}

export default About;