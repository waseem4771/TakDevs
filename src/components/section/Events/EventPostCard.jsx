
// import Image from 'next/image';
// import Link from 'next/link';

// const EventPostCard= ({ title, description, imageUrl, slug }) => {
//   return (
//     <div className="flex h-full flex-col overflow-hidden rounded-lg sm:rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:shadow-md sm:hover:shadow-lg pt-2 pb-3 sm:pt-3 sm:pb-4">
      
//       {/* Clickable Image */}
//       <Link href='/Blog/Discription' className="relative block">
//         <div className="relative aspect-video">
//           <Image
//             src={imageUrl}
//             alt={title}
//             width={500}
//             height={281}
//             className="w-full h-full object-cover"
//             priority
//             sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
//           />
//         </div>
//       </Link>

//       {/* Content Area */}
//       <div className="flex flex-1 flex-col px-4 py-3 sm:px-5 sm:py-4">
//         <span className="mb-1 sm:mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
//           Blog
//         </span>

//         <Link href='/Blog/Discription'>
//           <h3 className="mb-2 sm:mb-3 text-lg sm:text-xl font-bold text-gray-900 hover:text-gray-700 cursor-pointer line-clamp-2">
//             {title}
//           </h3>
//         </Link>

//         <p className="flex-grow text-sm sm:text-base text-gray-600 leading-relaxed line-clamp-3">
//           {description}
//         </p>
        
//         <div className="mt-3 sm:mt-4">
//           <Link 
//             href='/Blog/Discription' 
//             className="inline-block text-xs sm:text-sm font-semibold text-gray-800 hover:text-black transition-colors"
//             aria-label={`Read more about ${title}`}
//           >
//             Read more →
//           </Link>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default EventPostCard;








import Image from 'next/image';
import Link from 'next/link';

const EventPostCard = ({ 
  title, 
  duration, 
  location, 
  description, 
  imageUrl, 
  date,
  time,
  slug 
}) => {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-lg sm:rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:shadow-md sm:hover:shadow-lg">
      {/* Image */}
      <Link href={`/events/${slug}`} className="relative block">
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
        <div className="mb-2">
          <Link href={`/events/${slug}`}>
            <h3 className="text-xl font-bold text-gray-900 hover:text-gray-700 cursor-pointer line-clamp-2">
              {title}
            </h3>
          </Link>
          {duration && (
            <p className="text-sm text-gray-600 mt-1">{duration}</p>
          )}
        </div>

        <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span>{location}</span>
        </div>

        <p className="flex-grow text-gray-600 leading-relaxed line-clamp-3 mb-3">
          {description}
        </p>

        <div className="flex justify-between items-center text-sm text-gray-500 border-t pt-3">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span>{date}</span>
          </div>
          {time && (
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{time}</span>
            </div>
          )}
        </div>

        <div className="mt-3">
          <Link 
            href={`/events/${slug}`} 
            className="inline-block text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors"
            aria-label={`Read more about ${title}`}
          >
            Read more →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default EventPostCard;