// import BlogPostCard from './BlogPostCard';

// // Dummy data to simulate fetching blog posts.
// // In a real app, you would fetch this from a CMS or API.
// const posts = [
//   {
//     id: 1,
//     title: 'AWS Machine Learning: Advanced AI Solutions For Your Business',
//     description: 'AWS Machine Learning Services offers businesses the tools they need to harness the power of artificial intelligence and machine learning, allowing them to drive innovation.',
//     imageUrl: '/images/Blog/blog4.webp', // Replace with your actual image path
//     slug: 'aws-machine-learning',
//   },
//   {
//     id: 2,
//     title: 'Leading Cloud Migration Service Providers',
//     description: 'When a lift-and-shift approach can be used to move an organization’s SaaS app data, why would you need a cloud migration company or cloud migration?',
//     imageUrl: '/images/Blog/blog7.jpeg', // Replace with your actual image path
//     slug: 'cloud-migration-providers',
//   },
//   {
//     id: 3,
//     title: 'Custom PHP Website Development Services',
//     description: 'Having a strong online presence is crucial for any business. One way to make sure that your website stands out is through custom PHP.',
//     imageUrl: '/images/Blog/blog4.webp', // Replace with your actual image path
//     slug: 'custom-php-development',
//   },
//   {
//     id: 4,
//     title: 'Top Angular Best Practices for 2024',
//     description: 'As Angular keeps changing as a leading framework for creating energetic web applications, following best practices is critical for scalability, performance and maintainability.',
//     imageUrl: '/images/Blog/blog7.jpeg', // Replace with your actual image path
//     slug: 'top-angular-practices',
//   },
//   {
//     id: 5,
//     title: 'Is Kubernetes an Alternative to Docker?',
//     description: 'Docker and Kubernetes are the tools that have revolutionized how we build, deploy and manage applications, but they serve different purposes.',
//     imageUrl: '/images/Blog/blog4.webp', // Replace with your actual image path
//     slug: 'kubernetes-vs-docker',
//   },
//   {
//     id: 6,
//     title: 'Top Insurance App Development Services',
//     description: 'Insurance as we know it today, has its roots deep in history, tracing back to ancient civilizations. Earliest forms of insurance can be found around.',
//     imageUrl: '/images/Blog/blog7.jpeg', // Replace with your actual image path
//     slug: 'insurance-app-development',
//   },
//   {
//     id: 7,
//     title: 'Is Kubernetes an Alternative to Docker?',
//     description: 'Docker and Kubernetes are the tools that have revolutionized how we build, deploy and manage applications, but they serve different purposes.',
//     imageUrl: '/images/Blog/blog7.jpeg', // Replace with your actual image path
//     slug: 'kubernetes-vs-docker',
//   },
//   {
//     id: 8,
//     title: 'Top Insurance App Development Services',
//     description: 'Insurance as we know it today, has its roots deep in history, tracing back to ancient civilizations. Earliest forms of insurance can be found around.',
//     imageUrl: '/images/Blog/blog7.jpeg', // Replace with your actual image path
//     slug: 'insurance-app-development',
//   },
//   {
//     id: 9,
//     title: 'Top Insurance App Development Services',
//     description: 'Insurance as we know it today, has its roots deep in history, tracing back to ancient civilizations. Earliest forms of insurance can be found around.',
//     imageUrl: '/images/Blog/blog1.webp', // Replace with your actual image path
//     slug: 'insurance-app-development',
//   }
  
// ];

// const BlogGrid = () => {
//   return (
//     <section className="bg-white py-16 sm:py-24">
//       <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
//         {/* Responsive Grid Container */}
//         <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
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

//         {/* Load More Button */}
//         <div className="mt-16 text-center">
//           <button
//             type="button"
//             className="rounded-lg border border-gray-300 bg-white px-8 py-3 text-base font-medium text-gray-800 shadow-sm transition-colors hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
//           >
//             Load More
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default BlogGrid;











// import BlogPostCard from './BlogPostCard';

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
//     imageUrl: '/images/Blog/blog4.webp',
//     slug: 'custom-php-development',
//   },
//   {
//     id: 4,
//     title: 'Top Angular Best Practices for 2024',
//     description: 'As Angular keeps changing as a leading framework for creating energetic web applications, following best practices is critical for scalability, performance and maintainability.',
//     imageUrl: '/images/Blog/blog7.jpeg',
//     slug: 'top-angular-practices',
//   },
//   {
//     id: 5,
//     title: 'Is Kubernetes an Alternative to Docker?',
//     description: 'Docker and Kubernetes are the tools that have revolutionized how we build, deploy and manage applications, but they serve different purposes.',
//     imageUrl: '/images/Blog/blog4.webp',
//     slug: 'kubernetes-vs-docker',
//   },
//   {
//     id: 6,
//     title: 'Top Insurance App Development Services',
//     description: 'Insurance as we know it today, has its roots deep in history, tracing back to ancient civilizations. Earliest forms of insurance can be found around.',
//     imageUrl: '/images/Blog/blog7.jpeg',
//     slug: 'insurance-app-development',
//   },
//   {
//     id: 7,
//     title: 'Is Kubernetes an Alternative to Docker?',
//     description: 'Docker and Kubernetes are the tools that have revolutionized how we build, deploy and manage applications, but they serve different purposes.',
//     imageUrl: '/images/Blog/blog7.jpeg',
//     slug: 'kubernetes-vs-docker',
//   },
//   {
//     id: 8,
//     title: 'Top Insurance App Development Services',
//     description: 'Insurance as we know it today, has its roots deep in history, tracing back to ancient civilizations. Earliest forms of insurance can be found around.',
//     imageUrl: '/images/Blog/blog7.jpeg',
//     slug: 'insurance-app-development',
//   },
//   {
//     id: 9,
//     title: 'Top Insurance App Development Services',
//     description: 'Insurance as we know it today, has its roots deep in history, tracing back to ancient civilizations. Earliest forms of insurance can be found around.',
//     imageUrl: '/images/Blog/blog1.webp',
//     slug: 'insurance-app-development',
//   }
// ];

// const BlogGrid = () => {
//   return (
//     <section className="bg-white py-12 sm:py-20">
//       <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
//         {/* Responsive Grid Container with reduced gap */}
//         <div className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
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

//         {/* Load More Button */}
//         <div className="mt-12 text-center">
//           <button
//             type="button"
//             className="rounded-lg border border-gray-300 bg-white px-6 py-2 text-base font-medium text-gray-800 shadow-sm transition-colors hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
//           >
//             Load More
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default BlogGrid;


















import BlogPostCard from './BlogPostCard';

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
    imageUrl: '/images/Blog/blog4.webp',
    slug: 'custom-php-development',
  },
  {
    id: 4,
    title: 'Top Angular Best Practices for 2024',
    description: 'As Angular keeps changing as a leading framework for creating energetic web applications, following best practices is critical for scalability, performance and maintainability.',
    imageUrl: '/images/Blog/blog7.jpeg',
    slug: 'top-angular-practices',
  },
  {
    id: 5,
    title: 'Is Kubernetes an Alternative to Docker?',
    description: 'Docker and Kubernetes are the tools that have revolutionized how we build, deploy and manage applications, but they serve different purposes.',
    imageUrl: '/images/Blog/blog4.webp',
    slug: 'kubernetes-vs-docker',
  },
  {
    id: 6,
    title: 'Top Insurance App Development Services',
    description: 'Insurance as we know it today, has its roots deep in history, tracing back to ancient civilizations. Earliest forms of insurance can be found around.',
    imageUrl: '/images/Blog/blog7.jpeg',
    slug: 'insurance-app-development',
  },
  {
    id: 7,
    title: 'Is Kubernetes an Alternative to Docker?',
    description: 'Docker and Kubernetes are the tools that have revolutionized how we build, deploy and manage applications, but they serve different purposes.',
    imageUrl: '/images/Blog/blog7.jpeg',
    slug: 'kubernetes-vs-docker',
  },
  {
    id: 8,
    title: 'Top Insurance App Development Services',
    description: 'Insurance as we know it today, has its roots deep in history, tracing back to ancient civilizations. Earliest forms of insurance can be found around.',
    imageUrl: '/images/Blog/blog7.jpeg',
    slug: 'insurance-app-development',
  },
  {
    id: 9,
    title: 'Top Insurance App Development Services',
    description: 'Insurance as we know it today, has its roots deep in history, tracing back to ancient civilizations. Earliest forms of insurance can be found around.',
    imageUrl: '/images/Blog/blog1.webp',
    slug: 'insurance-app-development',
  }
  
];

const BlogGrid = () => {
  return (
    <section className="bg-white py-8 sm:py-12 md:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 xs:px-6 sm:px-8 lg:px-10">
        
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

        <div className="mt-10 sm:mt-12 md:mt-14 lg:mt-16 text-center">
          <button
            type="button"
            className="rounded-lg border border-gray-300 bg-white px-5 py-2 text-sm sm:text-base font-medium text-gray-800 shadow-sm transition-colors hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
            aria-label="Load more blog posts"
          >
            Load More
          </button>
        </div>
      </div>
    </section>
  );
};

export default BlogGrid;