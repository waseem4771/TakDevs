'use client'
import React from 'react'

import ContactSection from '@/components/ContactSection/ContactSection';
import ContactTakDev from './ContactTakDev';
import LocationSection from './LocationSection';


const ContactUs = () => {
  return (
    <>
     <ContactTakDev/>
     <LocationSection/>
     <ContactSection/>
     
    </>
  )
}

export default ContactUs;