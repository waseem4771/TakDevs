
import React from 'react';

const LifeTakDev = () => {
  return (
    <div className="container mx-auto px-6 py-20"> {/* Removed bg-gray-50 */}
      {/* WHY US Header */}
      <div className="text-center mb-6 mx-auto max-w-2xl">
        <span className="text-xs font-medium text-gray-500 tracking-wider uppercase">
          WHY US
        </span>
      </div>
      
      {/* Main Heading */}
      <div className="text-center mb-6 mx-auto max-w-2xl">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
        Life at TAK Devs
        </h1>
      </div>
      
      {/* Subheading */}
      <div className="text-center mb-3">
        <h6 className="text-lg font-light text-gray-500">
        View upcoming and past events at TAK Devs.
        </h6>
      </div>
      
      {/* Skyblue Button */}
      {/* <div className="text-center mb-12">
        <button className="bg-sky-500 hover:bg-sky-600 text-white font-medium py-2 px-6 rounded-lg transition-colors duration-300 text-sm">
          Explore Open Positions
        </button>
      </div> */}
      
      {/* Image Box */}
      <div className="flex justify-center mb-16">
        <div className="relative w-screen h-[400px] -mx-[10%]">
          <div className="absolute inset-0 rounded-lg border-2 border-gray-200/50 overflow-hidden">
            <div 
              className="absolute inset-0 rounded-md overflow-hidden"
              style={{
                backgroundImage: "url('/images/AboutTD/team1.jpg')",
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundAttachment: 'fixed',
                left: '-15%',
                right: '-15%',
                width: '130%'
              }}
            ></div>
          </div>
        </div>
      </div>
      
      {/* Description Text */}
      <div className="absolute left-0 w-full">
  <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mt-10 mb-4 ml-0">
    Upcoming Events
  </h2>
</div>





    </div>
  );
};

export default LifeTakDev;