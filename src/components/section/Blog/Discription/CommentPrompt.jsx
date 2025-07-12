import Link from 'next/link';

const CommentPrompt = () => {
  return (
    <div className="bg-white py-8 sm:py-12 md:py-16">
      <div className="mx-auto max-w-3xl sm:max-w-4xl px-4 xs:px-5 sm:px-6 lg:px-8">
        
        {/* "TAGS" Label Section */}
        <div className="text-center mb-4 sm:mb-6">
          <span className="inline-block bg-gray-100 text-gray-500 text-xs font-semibold uppercase tracking-wider px-3 py-1.5 sm:px-4 sm:py-2 rounded-md">
            Tags
          </span>
        </div>

        {/* Main Content Box */}
        <div className="bg-gray-50 rounded-lg sm:rounded-xl md:rounded-2xl p-4 sm:p-6 md:p-8 text-center">
          
          {/* Title */}
          <h2 
            className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold tracking-tight text-[#1B2141]"
          >
            What do you think?
          </h2>

          {/* Divider Line */}
          <hr className="my-4 sm:my-6 md:my-8 border-t border-gray-200" />

          {/* Action Links */}
          <div className="flex flex-wrap justify-center items-center gap-x-2 gap-y-1">
            <Link 
              href="#comments"
              className="text-xs sm:text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition-colors duration-200 whitespace-nowrap"
            >
              Show comments
            </Link>
            
            <span className="text-xs sm:text-sm text-gray-400">/</span>
            
            <Link 
              href="#leave-comment"
              className="text-xs sm:text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition-colors duration-200 whitespace-nowrap"
            >
              Leave a comment
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommentPrompt;