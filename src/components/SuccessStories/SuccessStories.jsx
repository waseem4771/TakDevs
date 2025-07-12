import React from 'react';

const SuccessStories = () => {
  return (
    <div className="min-h-screen py-4 md:py-8"> {/* Reduced vertical padding */}
      <div className="max-w-6xl mx-auto">
        {/* WHERE WE DO - With its own background */}
        <div className="bg-sky-50 inline-block px-4 py-2 rounded-lg mb-3 md:mb-4">
          <h6 className="text-lg md:text-xl font-semibold text-gray-700">
            WHERE WE DO
          </h6>
        </div>
        
        {/* Success Stories - Left aligned heading */}
        <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4 md:mb-6"> {/* Reduced margin */}
          Success Stories
        </h1>
        
        {/* Coming Soon - Full width background with huge text */}
        <div className="mt-8 md:mt-12 w-full bg-sky-50 py-8 md:py-12 rounded-xl"> {/* Reduced padding */}
          <div className="text-center">
            <p className="text-3xl md:text-5xl italic text-sky-500 font-medium"> {/* Slightly smaller text */}
              Coming Soon!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuccessStories;