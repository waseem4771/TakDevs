// 'use client'
// import React, { useState } from 'react';

// const ContactForm = () => {
//   const [formData, setFormData] = useState({
//     firstName: '',
//     lastName: '',
//     company: '',
//     email: '',
//     phone: '',
//     country: 'Afghanistan',
//     service: '',
//     message: ''
//   });

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log('Form submitted:', formData);
//     // Handle form submission here
//   };

//   return (
//     <div className="bg-white rounded-lg shadow-2xl p-6 lg:p-8">
//       <div className="text-center mb-6">
//         <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
//           Schedule a Free Consultation
//         </h2>
//         <div className="w-12 h-1 bg-blue-600 mx-auto"></div>
//       </div>

//       <form onSubmit={handleSubmit} className="space-y-6">
//         {/* Name Fields */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Full Name <span className="text-red-500">*</span>
//             </label>
//             <input
//               type="text"
//               name="firstName"
//               placeholder="First"
//               value={formData.firstName}
//               onChange={handleInputChange}
//               className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//               required
//             />
//           </div>
//           <div className="mt-6 md:mt-8">
//             <input
//               type="text"
//               name="lastName"
//               placeholder="Last"
//               value={formData.lastName}
//               onChange={handleInputChange}
//               className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//               required
//             />
//           </div>
//         </div>

//         {/* Company */}
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-2">
//             Company / Organization <span className="text-red-500">*</span>
//           </label>
//           <input
//             type="text"
//             name="company"
//             value={formData.company}
//             onChange={handleInputChange}
//             className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//             required
//           />
//         </div>

//         {/* Email */}
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-2">
//             Company Email <span className="text-red-500">*</span>
//           </label>
//           <input
//             type="email"
//             name="email"
//             value={formData.email}
//             onChange={handleInputChange}
//             className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//             required
//           />
//         </div>

//         {/* Phone */}
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-2">
//             Phone Number <span className="text-red-500">*</span>
//           </label>
//           <input
//             type="tel"
//             name="phone"
//             value={formData.phone}
//             onChange={handleInputChange}
//             className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//             required
//           />
//         </div>

//         {/* Country */}
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-2">
//             Country <span className="text-red-500">*</span>
//           </label>
//           <select
//             name="country"
//             value={formData.country}
//             onChange={handleInputChange}
//             className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
//           >
//             <option value="Afghanistan">Afghanistan</option>
//             <option value="Pakistan">Pakistan</option>
//             <option value="India">India</option>
//             <option value="USA">USA</option>
//             <option value="UK">UK</option>
//             <option value="Canada">Canada</option>
//             <option value="Australia">Australia</option>
//           </select>
//         </div>

//         {/* Service */}
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-2">
//             How Can We Help You?
//           </label>
//           <select
//             name="service"
//             value={formData.service}
//             onChange={handleInputChange}
//             className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
//           >
//             <option value="">Select Option</option>
//             <option value="web-development">Web Development</option>
//             <option value="mobile-development">Mobile Development</option>
//             <option value="consulting">Consulting</option>
//             <option value="other">Other</option>
//           </select>
//         </div>

//         {/* Message */}
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-2">
//             Message
//           </label>
//           <textarea
//             name="message"
//             rows="4"
//             value={formData.message}
//             onChange={handleInputChange}
//             className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
//             placeholder="Tell us about your project..."
//           ></textarea>
//         </div>

//         {/* Captcha Placeholder */}
//         <div className="bg-gray-50 p-4 rounded-md border">
//           <div className="flex items-center space-x-3">
//             <input type="checkbox" className="w-5 h-5" />
//             <span className="text-sm text-gray-700">I'm not a robot</span>
//           </div>
//         </div>

//         {/* Submit Button */}
//         <button
//           type="submit"
//           className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-6 rounded-md transition-colors duration-200 text-lg"
//         >
//           Submit
//         </button>
//       </form>
//     </div>
//   );
// };

// export default ContactForm;








// 'use client'
// import React from 'react';
// import { Check } from 'lucide-react';
// import ContactForm from './ContactForm';

// const ContactSection = () => {
//   const benefits = [
//     { text: 'Client-oriented' },
//     { text: 'Results-driven' },
//     { text: 'Independent' },
//     { text: 'Problem-solving' },
//     { text: 'Competent' },
//     { text: 'Transparent' }
//   ];

//   const processSteps = [
//     {
//       number: '1',
//       title: 'We Schedule a call at your convenience'
//     },
//     {
//       number: '2', 
//       title: 'We do a discovery and consulting meeting'
//     },
//     {
//       number: '3',
//       title: 'We prepare a proposal'
//     }
//   ];

//   return (
//     <section className="relative min-h-screen">
//       {/* Header with black background */}
//       <div className="bg-black text-white py-3 px-4">
//         <p className="text-sm font-medium">CONTACT US</p>
//       </div>

//       {/* Main content with background image */}
//       <div 
//         className="relative min-h-screen"
//         style={{
//           backgroundImage: `url('https://images.unsplash.com/photo-1470813740244-df37b8c1edcb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')`,
//           backgroundSize: 'cover',
//           backgroundPosition: 'center',
//           backgroundRepeat: 'no-repeat'
//         }}
//       >
//         {/* Overlay for better text readability */}
//         <div className="absolute inset-0 bg-black bg-opacity-30"></div>
        
//         <div className="relative z-10">
//           {/* Black header section with form */}
//           <div className="bg-black text-white py-12">
//             <div className="container mx-auto px-4">
//               <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-start">
//                 {/* Left side - Header text */}
//                 <div>
//                   <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
//                     Partner with us to<br />
//                     Rise Above the Rest
//                   </h1>
//                 </div>
                
//                 {/* Right side - Form */}
//                 <div>
//                   <ContactForm />
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Main content area */}
//           <div className="container mx-auto px-4 py-8 lg:py-16">
//             <div className="grid lg:grid-cols-1 gap-8 lg:gap-16 items-start">
              
//               {/* Content */}
//               <div className="text-white space-y-8">
//                 <div>
//                   <p className="text-lg md:text-xl text-white mb-8">
//                     We're happy to answer any questions you may have and help you determine which of our services best fit your needs.
//                   </p>

//                   <div className="mb-8">
//                     <p className="text-xl font-semibold">
//                       Call us at: <span className="text-blue-300">+92 300 421 2395</span>
//                     </p>
//                   </div>
//                 </div>

//                 {/* Benefits */}
//                 <div>
//                   <h3 className="text-2xl font-bold mb-6">Your benefits:</h3>
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                     {benefits.map((benefit, index) => (
//                       <div key={index} className="flex items-center space-x-3">
//                         <div className="flex-shrink-0 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
//                           <Check className="w-4 h-4 text-white" />
//                         </div>
//                         <span className="text-lg">{benefit.text}</span>
//                       </div>
//                     ))}
//                   </div>
//                 </div>

//                 {/* What happens next */}
//                 <div>
//                   <h3 className="text-2xl font-bold mb-6">What happens next?</h3>
//                   <div className="space-y-6">
//                     {processSteps.map((step, index) => (
//                       <div key={index} className="flex items-start space-x-4">
//                         <div className="flex-shrink-0 w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
//                           <span className="text-xl font-bold text-white">{step.number}</span>
//                         </div>
//                         <div className="pt-2">
//                           <p className="text-lg">{step.title}</p>
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ContactSection;










"use client"

import { useState } from "react"

const ContactForm = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    company: "",
    email: "",
    phone: "",
    country: "Afghanistan",
    service: "",
    message: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))
      console.log("Form submitted:", formData)
      alert("Thank you for your message! We will get back to you soon.")

      setFormData({
        firstName: "",
        lastName: "",
        company: "",
        email: "",
        phone: "",
        country: "Afghanistan",
        service: "",
        message: "",
      })
    } catch (error) {
      console.error("Error submitting form:", error)
      alert("There was an error submitting your form. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-xl p-4 sm:p-6 w-full max-w-md mx-auto">
      <div className="text-center mb-6">
        <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">Schedule a Free Consultation</h2>
        <div className="w-8 h-1 bg-green-500 mx-auto"></div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
        {/* Full Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Full Name <span className="text-red-500">*</span>
          </label>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
              <label className="text-xs text-gray-500 mt-1 block">First</label>
            </div>
            <div>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
              <label className="text-xs text-gray-500 mt-1 block">Last</label>
            </div>
          </div>
        </div>

        {/* Company */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Company / Organization <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="company"
            value={formData.company}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>

        {/* Company Email */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Company Email <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>

        {/* Phone Number */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Phone Number <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>

        {/* Country */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Country <span className="text-red-500">*</span>
          </label>
          <select
            name="country"
            value={formData.country}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            <option value="Afghanistan">Afghanistan</option>
            <option value="Pakistan">Pakistan</option>
            <option value="India">India</option>
            <option value="USA">USA</option>
            <option value="UK">UK</option>
            <option value="Canada">Canada</option>
            <option value="Australia">Australia</option>
          </select>
        </div>

        {/* How Can We Help You */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">How Can We Help You?</label>
          <select
            name="service"
            value={formData.service}
            onChange={handleChange}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            <option value="">Select Option</option>
            <option value="web-development">Web Development</option>
            <option value="mobile-app">Mobile App Development</option>
            <option value="ui-ux-design">UI/UX Design</option>
            <option value="digital-marketing">Digital Marketing</option>
            <option value="consultation">Consultation</option>
          </select>
        </div>

        {/* Message */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows={3}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 resize-vertical min-h-[80px]"
            placeholder="Tell us about your project..."
          />
        </div>

        {/* reCAPTCHA */}
        <div className="flex items-center space-x-2 p-3 border border-gray-300 rounded-md bg-gray-50">
          <input type="checkbox" required className="w-4 h-4" />
          <span className="text-sm text-gray-700">I'm not a robot</span>
          <div className="ml-auto text-xs text-gray-500">reCAPTCHA</div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 transition-colors font-medium text-sm sm:text-base touch-manipulation"
        >
          {isSubmitting ? "Submitting..." : "Submit"}
        </button>
      </form>
    </div>
  )
}

export default ContactForm



