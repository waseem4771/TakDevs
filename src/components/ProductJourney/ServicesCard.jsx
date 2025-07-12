'use client';

const ServicesCard = ({ title, description, checked }) => {
  return (
    <div className="bg-gray-900/80 backdrop-blur-sm p-8 rounded-lg border border-gray-800 hover:border-gray-700 transition-all duration-300 h-full flex flex-col">
      <div className="flex-grow">
        <h3 className="text-xl font-semibold mb-4">{title}</h3>
        <p className="text-gray-300 mb-6">{description}</p>
      </div>
      <div className="flex items-center">
        <input 
          type="checkbox" 
          checked={checked}
          readOnly
          className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 bg-gray-800 border-gray-600"
        />
        <span className="ml-2 text-gray-300 hover:text-white transition-colors duration-200 cursor-pointer">
          View more
        </span>
      </div>
    </div>
  );
};

export default ServicesCard;