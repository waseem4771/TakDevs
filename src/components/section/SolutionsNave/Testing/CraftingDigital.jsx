import React from 'react';
import Image from 'next/image';

const CraftingDigital = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white py-4 sm:py-6">
      <div className="w-full max-w-7xl mx-auto flex flex-col md:flex-row items-stretch gap-4 sm:gap-6 px-4">
        {/* Image Section - Stacked first on mobile */}
        <div className="w-full md:w-[62%] flex order-1 md:order-none">
          <div className="w-full h-[280px] sm:h-[320px] md:h-[420px] bg-gray-100 overflow-hidden">
            <Image 
              src="/images/Solutions/dropdown2.jpg" 
              alt="Digital Masterpiece"
              width={1200}
              height={700}
              className="object-cover w-full h-full"
              priority
              sizes="(max-width: 768px) 100vw, 62vw"
            />
          </div>
        </div>

        {/* Text Section - Stacked second on mobile */}
        <div className="w-full md:w-[38%] flex flex-col justify-center space-y-3 sm:space-y-4 py-2 sm:py-2 order-2 md:order-none">
          <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-black leading-snug">
            Crafting Digital Masterpieces, One Web App at a Time.
          </h1>
          
          <p className="text-xs sm:text-xs md:text-sm text-gray-800 leading-normal">
            Is your business in need of a standout web application? TAK Devs is here to craft digital masterpieces that captivate and convert. Discover how our expertise can bring your vision to life.
          </p>
          
          <div className="w-12 sm:w-14 border-t border-gray-300 pt-2 sm:pt-3"></div>
        </div>
      </div>
    </div>
  );
};

export default CraftingDigital;