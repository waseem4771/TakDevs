// import Image from 'next/image';
// import Link from 'next/link';

// const BlogPostCard = ({ title, description, imageUrl, slug }) => {
//   return (
//     // Card container with border, shadow, and hover effect
//     <div className="flex h-full flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:shadow-lg">
      
//       {/* Blog Post Image */}
//       <div className="relative">
//         <Image
//           src={imageUrl}
//           alt={title}
//           width={500}
//           height={281} // 16:9 aspect ratio
//           className="h-auto w-full object-cover"
//         />
//       </div>

//       {/* Content Area */}
//       <div className="flex flex-1 flex-col p-6">
        
//         {/* Category Tag */}
//         <span className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
//           Blog
//         </span>

//         {/* Post Title */}
//         <h3 className="mb-3 text-xl font-bold text-gray-900">
//           {title}
//         </h3>

//         {/* Post Description */}
//         <p className="flex-grow text-base text-gray-600 leading-relaxed">
//           {description}
//         </p>
        
//         {/* Read More Link */}
//         <div className="mt-6">
//            <Link href={`/blog/${slug}`} legacyBehavior>
//             <a className="text-sm font-semibold text-gray-800 hover:text-black">
//               Read more
//             </a>
//           </Link>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default BlogPostCard;











// import Image from 'next/image';
// import Link from 'next/link';

// const BlogPostCard = ({ title, description, imageUrl, slug }) => {
//   return (
//     // Card container with reduced vertical padding
//     <div className="flex h-full flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:shadow-lg pt-3 pb-4">
      
//       {/* Clickable Blog Post Image with Link */}
//       <Link href={`/blog/${slug}`} className="relative block">
//         <div className="relative aspect-video">
//           <Image
//             src={imageUrl}
//             alt={title}
//             width={500}
//             height={281}
//             className="w-full h-full object-cover"
//             priority
//           />
//         </div>
//       </Link>

//       {/* Content Area with reduced padding */}
//       <div className="flex flex-1 flex-col px-5 py-4">
//         {/* Category Tag */}
//         <span className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
//           Blog
//         </span>

//         {/* Clickable Post Title with Link */}
//         <Link href={`/blog/${slug}`}>
//           <h3 className="mb-3 text-xl font-bold text-gray-900 hover:text-gray-700 cursor-pointer">
//             {title}
//           </h3>
//         </Link>

//         {/* Post Description */}
//         <p className="flex-grow text-base text-gray-600 leading-relaxed">
//           {description}
//         </p>
        
//         {/* Read More Link */}
//         <div className="mt-4">
//           <Link href={`/blog/${slug}`} className="text-sm font-semibold text-gray-800 hover:text-black transition-colors">
//             Read more →
//           </Link>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default BlogPostCard;















import Image from 'next/image';
import Link from 'next/link';

const BlogPostCard = ({ title, description, imageUrl, slug }) => {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-lg sm:rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:shadow-md sm:hover:shadow-lg pt-2 pb-3 sm:pt-3 sm:pb-4">
      
      {/* Clickable Image */}
      <Link href='/Blog/Discription' className="relative block">
        <div className="relative aspect-video">
          <Image
            src={imageUrl}
            alt={title}
            width={500}
            height={281}
            className="w-full h-full object-cover"
            priority
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>
      </Link>

      {/* Content Area */}
      <div className="flex flex-1 flex-col px-4 py-3 sm:px-5 sm:py-4">
        <span className="mb-1 sm:mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
          Blog
        </span>

        <Link href='/Blog/Discription'>
          <h3 className="mb-2 sm:mb-3 text-lg sm:text-xl font-bold text-gray-900 hover:text-gray-700 cursor-pointer line-clamp-2">
            {title}
          </h3>
        </Link>

        <p className="flex-grow text-sm sm:text-base text-gray-600 leading-relaxed line-clamp-3">
          {description}
        </p>
        
        <div className="mt-3 sm:mt-4">
          <Link 
            href='/Blog/Discription' 
            className="inline-block text-xs sm:text-sm font-semibold text-gray-800 hover:text-black transition-colors"
            aria-label={`Read more about ${title}`}
          >
            Read more →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BlogPostCard;