
// import EventPostCard from "./EventPostCard";

// const posts = [
//   {
//     id: 1,
//     title: 'AWS Machine Learning: Advanced AI Solutions For Your Business',
//     description: 'AWS Machine Learning Services offers businesses the tools they need to harness the power of artificial intelligence and machine learning, allowing them to drive innovation.',
//     imageUrl: '/images/event/event6.jpg',
//     slug: 'aws-machine-learning',
//   },
//   {
//     id: 2,
//     title: 'Leading Cloud Migration Service Providers',
//     description: 'When a lift-and-shift approach can be used to move an organization"s SaaS app data, why would you need a cloud migration company or cloud migration?',
//     imageUrl: '/images/event/event7.avif',
//     slug: 'cloud-migration-providers',
//   },
//   {
//     id: 3,
//     title: 'Custom PHP Website Development Services',
//     description: 'Having a strong online presence is crucial for any business. One way to make sure that your website stands out is through custom PHP.',
//     imageUrl: '/images/event/event8.avif',
//     slug: 'custom-php-development',
//   },
//   {
//     id: 4,
//     title: 'Leading Cloud Migration Service Providers',
//     description: 'When a lift-and-shift approach can be used to move an organization"s SaaS app data, why would you need a cloud migration company or cloud migration?',
//     imageUrl: '/images/event/event9.jpg',
//     slug: 'cloud-migration-providers',
//   },
//   {
//     id: 5,
//     title: 'Custom PHP Website Development Services',
//     description: 'Having a strong online presence is crucial for any business. One way to make sure that your website stands out is through custom PHP.',
//     imageUrl: '/images/event/event5.jpg',
//     slug: 'custom-php-development',
//   }
// ];

// const EventGrid = () => {
//   return (
//     <section className="bg-white py-8 sm:py-12 md:py-16 lg:py-20">
//       <div className="mx-auto max-w-7xl px-4 xs:px-6 sm:px-8 lg:px-10">
        
//         {/* Added "Related articles" heading */}
//         <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8 sm:mb-10 md:mb-12">
//         Past Events
//         </h2>
        
//         <div className="grid grid-cols-1 gap-y-6 xs:gap-y-8 sm:gap-x-5 sm:gap-y-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-6 lg:gap-y-12">
//           {posts.map((post) => (
//             <EventPostCard
//               key={post.id}
//               title={post.title}
//               description={post.description}
//               imageUrl={post.imageUrl}
//               slug={post.slug}
//             />
//           ))}
//         </div>

//         {/* Removed the "Load More" button section */}
//       </div>
//     </section>
//   );
// };

// export default EventGrid;











import EventPostCard from "./EventPostCard";

const events = [
  {
    id: 1,
    title: "TAK Dev's 3 Day Malam Jabba & Kalam Valley Trip",
    duration: "3 Days",
    location: "Malam Jabba & Kalam Valley",
    description: "Our team embraced adventure, growth, and team spirit like never before as we explored the lush landscapes of Malam Jabba and Kalam Valley.",
    imageUrl: "/images/event/event10.jpg",
    date: "Tuesday, July 23",
    time: "",
    slug: "malam-jabba-trip"
  },
  {
    id: 2,
    title: "Mango Day Celebration",
    duration: "",
    location: "TAK Devs Headquarters",
    description: "At TAK Devs, we will celebrate Mango Day with enthusiasm, sharing and enjoying the delicious fruit while embracing the vibrant spirit of summer.",
    imageUrl: "/images/event/event7.avif",
    date: "Monday, May 20",
    time: "01 PM – 03 PM",
    slug: "mango-day"
  },
  {
    id: 3,
    title: "Grand Opening of Our New Office",
    duration: "",
    location: "TAK Devs Headquarters",
    description: "We are excited to announce the grand opening of our new office in Islamabad. Our new office isn't just a physical space; it's a center for innovation, collaboration and excellence.",
    imageUrl: "/images/event/event8.avif",
    date: "Saturday, April 06",
    time: "10 AM – 04 PM",
    slug: "office-opening"
  },
  {
    id: 4,
    title: "Team Iftar Dinner in Ramadan",
    duration: "",
    location: "The Monal Islamabad",
    description: "We shared delightful flavors and cherished moments at the team's Iftar dinner during Ramadan.",
    imageUrl: "/images/event/event9.jpg",
    date: "Wednesday, June 26",
    time: "07 PM – 8:30 PM",
    slug: "iftar-dinner"
  },
  {
    id: 5,
    title: "Visit from EU CTO",
    duration: "",
    location: "TAK Devs Headquarters",
    description: "We had the honor of hosting a distinguished Chief Technology Officer from a leading engineering company in the EU, one of our valued clients, at our Islamabad office!",
    imageUrl: "/images/event/event11.jpg",
    date: "Wednesday, June 26",
    time: "11 AM – 1 PM",
    slug: "eu-cto-visit"
  }
];

const EventGrid = () => {
  return (
    <section className="bg-white py-8 sm:py-12 md:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 xs:px-6 sm:px-8 lg:px-10">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8 sm:mb-10 md:mb-12">
          Past Events
        </h2>
        
        <div className="grid grid-cols-1 gap-y-6 xs:gap-y-8 sm:gap-x-5 sm:gap-y-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-6 lg:gap-y-12">
          {events.map((event) => (
            <EventPostCard
              key={event.id}
              title={event.title}
              duration={event.duration}
              location={event.location}
              description={event.description}
              imageUrl={event.imageUrl}
              date={event.date}
              time={event.time}
              slug={event.slug}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventGrid;