import React from 'react';
import { Plus, Minus } from 'lucide-react';

const FAQSection = () => {
  const [activeIndex, setActiveIndex] = React.useState(null);

  const faqs = [
    {
      question: "Does Cubix develop apps for all iPhone models?",
      answer: "Yes, we develop apps for all iPhone models running the latest iOS versions. Our apps are optimized to work across different screen sizes and hardware capabilities.",
    },
    {
      question: "What are some advantages to hiring an iPhone app development agency?",
      answer: "Hiring a professional agency ensures access to experienced developers, industry best practices, quality assurance, ongoing support, and faster time-to-market for your app.",
    },
    {
      question: "How much does iPhone app development cost?",
      answer: "The cost varies depending on complexity, features, and design requirements. Basic apps start around $10,000, while more complex applications can range from $50,000 to $100,000+.",
    },
    {
      question: "How long does it take to develop an iPhone app?",
      answer: "Development time depends on the app's complexity. Simple apps take 2-3 months, medium complexity apps 4-6 months, and highly complex apps can take 6+ months to develop.",
    },
    {
      question: "Do you provide maintenance and support services after app deployment?",
      answer: "Yes, we offer support and maintenance that includes regular updates to ensure compatibility with new iOS versions, bug fixes, performance enhancements, and technical support to address any issues that may arise.",
    },
    {
      question: "What types of web applications do you develop?",
      answer: "We develop all types of web applications including e-commerce platforms, SaaS applications, enterprise solutions, CMS systems, progressive web apps (PWAs), and custom web portals tailored to specific business needs.",
    },
    {
      question: "How long does it take to develop a web application?",
      answer: "The timeline varies based on complexity. Simple web apps take 4-8 weeks, medium complexity apps take 2-4 months, and large-scale enterprise applications can take 6+ months from conception to deployment.",
    },
    {
      question: "What is your web app development process?",
      answer: "Our process includes requirements gathering, planning, UI/UX design, development, rigorous testing, deployment, and ongoing maintenance. We follow agile methodologies to ensure flexibility and continuous improvement throughout the project.",
    },
    {
      question: "What technologies and frameworks do you use for web app development?",
      answer: "We use modern technologies like React.js, Angular, Vue.js for frontend, Node.js, Django, and Laravel for backend, along with databases like MongoDB, PostgreSQL, and MySQL. We choose the best stack based on project requirements.",
    },
    {
      question: "What is the difference between a website and a web app?",
      answer: "Websites are primarily informational with static content, while web applications are interactive software accessed through browsers with dynamic functionality, user accounts, and complex features like processing transactions or managing data.",
    },
    {
      question: "How do you ensure the security of the web applications you develop?",
      answer: "We implement multiple security layers including data encryption, secure authentication, regular security audits, input validation, and follow OWASP guidelines to protect against common vulnerabilities.",
    },
    {
      question: "Do you offer post-launch support and maintenance?",
      answer: "Yes, we provide comprehensive maintenance packages that include bug fixes, performance optimization, security updates, feature enhancements, and 24/7 technical support.",
    },
    {
      question: "How do you handle web app scalability and performance?",
      answer: "We build applications with scalability in mind using cloud architectures, load balancing, efficient database design, caching strategies, and performance optimization techniques to handle growing user bases.",
    }
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="bg-white py-8 sm:py-16 px-4 sm:px-8 lg:px-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-8 sm:mb-12">
          Frequently asked questions
        </h1>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-gray-200 pb-4">
              <button
                className="flex justify-between items-center w-full text-left group"
                onClick={() => toggleFAQ(index)}
                aria-expanded={activeIndex === index}
                aria-controls={`faq-${index}`}
              >
                <h3 className={`text-base sm:text-lg md:text-xl font-medium ${activeIndex === index ? 'text-green-600' : 'text-gray-900'} group-hover:text-green-600 transition-colors pr-4`}>
                  {faq.question}
                </h3>
                <div className="ml-4 flex-shrink-0">
                  {activeIndex === index ? (
                    <Minus className="h-5 w-5 text-green-600" />
                  ) : (
                    <Plus className="h-5 w-5 text-gray-500 group-hover:text-green-600 transition-colors" />
                  )}
                </div>
              </button>

              {activeIndex === index && (
                <div className="mt-3 sm:mt-4">
                  <p className="text-sm sm:text-base text-gray-600">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;