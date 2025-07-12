
// import BlogPostCard from "./BlogPostCard";

// const posts = [
//   {
//     id: 1,
//     title: 'AWS Machine Learning: Advanced AI Solutions For Your Business',
//     description: 'AWS Machine Learning Services offers businesses the tools they need to harness the power of artificial intelligence and machine learning, allowing them to drive innovation.',
//     imageUrl: '/images/Blog/blog4.webp',
//     slug: 'aws-machine-learning',
//   },
//   {
//     id: 2,
//     title: 'Leading Cloud Migration Service Providers',
//     description: 'When a lift-and-shift approach can be used to move an organization"s SaaS app data, why would you need a cloud migration company or cloud migration?',
//     imageUrl: '/images/Blog/blog7.jpeg',
//     slug: 'cloud-migration-providers',
//   },
//   {
//     id: 3,
//     title: 'Custom PHP Website Development Services',
//     description: 'Having a strong online presence is crucial for any business. One way to make sure that your website stands out is through custom PHP.',
//     imageUrl: '/images/Blog/blog1.webp',
//     slug: 'custom-php-development',
//   }
  
// ];

// const BlogGrid = () => {
//   return (
//     <section className="bg-white py-8 sm:py-12 md:py-16 lg:py-20">
//       <div className="mx-auto max-w-7xl px-4 xs:px-6 sm:px-8 lg:px-10">
        
//         <div className="grid grid-cols-1 gap-y-6 xs:gap-y-8 sm:gap-x-5 sm:gap-y-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-6 lg:gap-y-12">
//           {posts.map((post) => (
//             <BlogPostCard
//               key={post.id}
//               title={post.title}
//               description={post.description}
//               imageUrl={post.imageUrl}
//               slug={post.slug}
//             />
//           ))}
//         </div>

//         <div className="mt-10 sm:mt-12 md:mt-14 lg:mt-16 text-center">
//           <button
//             type="button"
//             className="rounded-lg border border-gray-300 bg-white px-5 py-2 text-sm sm:text-base font-medium text-gray-800 shadow-sm transition-colors hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
//             aria-label="Load more blog posts"
//           >
//             Load More
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default BlogGrid;












import BlogPostCard from "./BlogPostCard";

const posts = [
  {
    id: 1,
    title: 'AWS Machine Learning: Advanced AI Solutions For Your Business',
    description: 'AWS Machine Learning Services offers businesses the tools they need to harness the power of artificial intelligence and machine learning, allowing them to drive innovation.',
    imageUrl: '/images/Blog/blog4.webp',
    slug: 'aws-machine-learning',
  },
  {
    id: 2,
    title: 'Leading Cloud Migration Service Providers',
    description: 'When a lift-and-shift approach can be used to move an organization"s SaaS app data, why would you need a cloud migration company or cloud migration?',
    imageUrl: '/images/Blog/blog7.jpeg',
    slug: 'cloud-migration-providers',
  },
  {
    id: 3,
    title: 'Custom PHP Website Development Services',
    description: 'Having a strong online presence is crucial for any business. One way to make sure that your website stands out is through custom PHP.',
    imageUrl: '/images/Blog/blog1.webp',
    slug: 'custom-php-development',
  }
];

const BlogGrid = () => {
  return (
    <section className="bg-white py-8 sm:py-12 md:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 xs:px-6 sm:px-8 lg:px-10">
        
        {/* Added "Related articles" heading */}
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8 sm:mb-10 md:mb-12">
          Related articles
        </h2>
        
        <div className="grid grid-cols-1 gap-y-6 xs:gap-y-8 sm:gap-x-5 sm:gap-y-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-6 lg:gap-y-12">
          {posts.map((post) => (
            <BlogPostCard
              key={post.id}
              title={post.title}
              description={post.description}
              imageUrl={post.imageUrl}
              slug={post.slug}
            />
          ))}
        </div>

        {/* Removed the "Load More" button section */}
      </div>
    </section>
  );
};

export default BlogGrid;