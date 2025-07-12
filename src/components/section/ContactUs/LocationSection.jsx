import React from 'react';
// Icons ke liye import
import { FaMapMarkerAlt, FaPhoneAlt, FaArrowRight } from 'react-icons/fa';

// Google Maps Embed URL
const mapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3324.646545199499!2d73.08581677569619!3d33.56230117334703!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38df930eb27f2683%3A0x865b995204481358!2sTAK%20Devs!5e0!3m2!1sen!2s!4v1695555555555";

// Google Maps Direction URL
const directionUrl = "https://www.google.com/maps/dir//TAK+Devs+Sadat+Silk+Center,+Office%23+G43,+St%23+18,+Pakistan+Town+Phase+2+Islamabad,+Islamabad+Capital+Territory+45720,+Pakistan/@33.5623012,73.0858168,17z/data=!4m5!4m4!1m0!1m2!1m1!1s0x38df930eb27f2683:0x865b995204481358";

const LocationSection = () => {
  return (
    // Design Enhancement: Section ka background halka sa grey kar diya hai taake white cards numayan hon.
    <section className="relative bg-slate-50 py-20 sm:py-28">
      {/* Background Pattern - Isko change nahi kiya */}
      <div 
        className="absolute top-0 right-0 h-full w-1/2 z-0 opacity-30" 
        style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23dbeafe\' fill-opacity=\'0.4\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
        }}
      ></div>

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Top Heading and Paragraph */}
        <div className="text-center lg:text-left mb-20 max-w-4xl mx-auto lg:mx-0">
          {/* Mobile Responsive: Heading ka size mobile pe chota rakha hai */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-gray-800" style={{ color: '#1e2d5a' }}>
            Our Location
          </h2>
          <p className="mt-5 text-lg text-slate-600 leading-relaxed">
            When you partner with TAK Devs, you can expect more than just a transactional relationship. We are invested in your success and we will work tirelessly to bring your vision to life.
          </p>
        </div>

        {/* Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-x-12 gap-y-16 items-center">
          
          {/* Left Column: Address Details in a Card */}
          {/* Design Enhancement: Address ko aek khoobsurat card mein daal diya hai */}
          <div className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
            <h3 className="text-2xl font-bold tracking-tight" style={{ color: '#1e2d5a' }}>
              Pakistan
            </h3>
            <div className="mt-8 space-y-6">
              <div>
                <div className="flex items-center gap-3">
                  <FaMapMarkerAlt className="text-indigo-500 text-xl" />
                  <h4 className="text-xl font-semibold text-gray-800">
                    Islamabad
                  </h4>
                </div>
                <address className="mt-2 pl-8 text-slate-600 not-italic leading-relaxed">
                  Office# G43, St# 18, Sadat Silk Center,
                  <br />
                  Town Phase 2, Islamabad, Pakistan
                </address>
              </div>

              <div className="flex items-center gap-3">
                <FaPhoneAlt className="text-indigo-500" />
                <a href="tel:+923004212395" className="text-slate-600 font-medium hover:text-indigo-600 transition-colors">
                  +92 300 421 2395
                </a>
              </div>
              
              <div className="pt-4">
                <a 
                  href={directionUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline-flex items-center gap-2 text-indigo-600 font-bold group"
                >
                  <span>Get direction</span>
                  {/* Design Enhancement: Arrow icon jo hover pe move hota hai */}
                  <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Google Map */}
          <div className="lg:col-span-3 h-96 lg:h-[480px] rounded-2xl overflow-hidden shadow-xl border-4 border-white lg:-mr-16">
            <iframe
              src={mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="TAK Devs Location on Google Maps"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};  

export default LocationSection;












