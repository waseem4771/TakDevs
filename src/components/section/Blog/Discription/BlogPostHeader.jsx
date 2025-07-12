


import Image from 'next/image';

const BlogPostHeader = () => {
  return (
    <div className="bg-white py-8 sm:py-12 md:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        
        {/* Header content container */}
        <div className="mx-auto max-w-3xl text-center">
          
          {/* Category Tag - Responsive */}
          <span className="inline-block bg-gray-100 text-gray-600 text-xs sm:text-sm font-semibold tracking-wide uppercase px-3 py-1 rounded-md mb-3 sm:mb-4">
            Blog
          </span>
          
          {/* Post Title - Responsive */}
          <h1 
            className="mt-2 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl md:text-4xl lg:text-5xl" 
            style={{ color: '#1B2141' }}
          >
            Creating Responsive Web Apps with the Best React UI Framework
          </h1>
        </div>

        {/* Post Meta (Date) - Responsive */}
        <div className="mt-4 sm:mt-6 md:mt-8 text-center">
          <h6 className="text-sm sm:text-base text-gray-500 font-light">
            29 October 2024
          </h6>
        </div>

        {/* Featured Image - Responsive */}
        <div className="mt-6 sm:mt-8 md:mt-10 lg:mt-12">
          <div className="overflow-hidden rounded-xl sm:rounded-2xl border border-gray-200 shadow-sm sm:shadow-md">
            <Image
              src='/images/Blog/blog4.webp'
              alt="Creating Responsive Web Apps with the Best React UI Framework"
              width={1600}
              height={900}
              className="w-full h-auto object-cover"
              priority
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 800px"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogPostHeader;