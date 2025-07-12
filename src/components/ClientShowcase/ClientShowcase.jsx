// import { Building2, Globe, Wrench, BarChart3, Plane, Search } from "lucide-react";

// const ClientShowcase = () => {
//   const companies = [
//     { name: "Volumebilling", description: "Business Software Solutions", icon: Building2 },
//     { name: "Nexity Network", description: "Network Infrastructure", icon: Globe },
//     { name: "BERD", description: "Engineering Solutions", icon: Wrench },
//     { name: "InfoMotion", description: "Data Visualization", icon: BarChart3 },
//     { name: "holiday.horse", description: "Travel & Hospitality", icon: Plane },
//     { name: "Social Cities", description: "Urban Technology", icon: Search }
//   ];

//   return (
//     <section className="py-20 px-6 bg-background">
//       <div className="max-w-7xl mx-auto">
//         {/* Left side content */}
//         <div className="grid lg:grid-cols-2 gap-16 items-center">
//           <div className="space-y-6">
//             <div className="space-y-2">
//               <p className="text-muted-foreground text-sm font-medium tracking-wide uppercase">
//                 DISCOVER WHY
//               </p>
//             </div>
            
//             <h1 className="text-4xl lg:text-5xl font-bold leading-tight text-primary">
//               TAK Devs – Talk of the Town
//             </h1>
            
//             <p className="text-lg text-muted-foreground leading-relaxed max-w-md">
//               Join a growing list of satisfied clients who trust us to bring their ideas to life.
//             </p>
//           </div>

//           {/* Right side - Company logos */}
//           <div className="relative">
//             <div className="bg-gradient-card rounded-2xl p-12 shadow-elegant">
//               <div className="grid grid-cols-2 gap-8">
//                 {companies.map((company, index) => {
//                   const IconComponent = company.icon;
//                   return (
//                     <div 
//                       key={company.name}
//                       className="group flex flex-col items-center space-y-3 p-6 rounded-xl hover:bg-accent/50 transition-smooth"
//                     >
//                       <div className="w-24 h-12 bg-muted rounded-lg flex items-center justify-center shadow-logo group-hover:shadow-lg transition-smooth">
//                         {company.name === "BERD" ? (
//                           <div className="text-center">
//                             <IconComponent className="w-5 h-5 text-primary mx-auto mb-1" />
//                             <span className="text-[10px] font-semibold text-primary block">BERD</span>
//                             <span className="text-[8px] text-destructive block leading-tight">ONE BRIDGE, ONE SOLUTION</span>
//                           </div>
//                         ) : company.name === "Nexity Network" ? (
//                           <div className="text-center">
//                             <IconComponent className="w-5 h-5 text-primary mx-auto mb-1" />
//                             <span className="text-xs font-semibold text-primary block">Nexity</span>
//                             <span className="text-[10px] text-primary block">NETWORK</span>
//                           </div>
//                         ) : (
//                           <div className="text-center">
//                             <IconComponent className="w-6 h-6 text-primary mx-auto mb-1" />
//                             <span className="text-xs font-semibold text-primary text-center leading-tight">
//                               {company.name}
//                             </span>
//                           </div>
//                         )}
//                       </div>
//                       <p className="text-xs text-muted-foreground text-center">
//                         {company.description}
//                       </p>
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>
            
//             {/* Decorative elements */}
//             <div className="absolute -top-4 -right-4 w-8 h-8 bg-primary/10 rounded-full"></div>
//             <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-primary/5 rounded-full"></div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ClientShowcase;












// import { Building2, Globe, Wrench, BarChart3, Plane, Search } from "lucide-react";

// const ClientShowcase = () => {
//   const companies = [
//     { name: "Volumebilling", description: "Business Software Solutions", icon: Building2 },
//     { name: "Nexity Network", description: "Network Infrastructure", icon: Globe },
//     { name: "BERD", description: "Engineering Solutions", icon: Wrench },
//     { name: "InfoMotion", description: "Data Visualization", icon: BarChart3 },
//     { name: "holiday.horse", description: "Travel & Hospitality", icon: Plane },
//     { name: "Social Cities", description: "Urban Technology", icon: Search }
//   ];

//   const renderCompanyCard = (company) => {
//     const IconComponent = company.icon;
    
//     if (company.name === "BERD") {
//       return (
//         <div className="text-center">
//           <IconComponent className="w-4 h-4 md:w-5 md:h-5 text-primary mx-auto mb-1" />
//           <span className="text-[10px] md:text-xs font-semibold text-primary block">BERD</span>
//           <span className="text-[8px] md:text-[10px] text-destructive block leading-tight">
//             ONE BRIDGE, ONE SOLUTION
//           </span>
//         </div>
//       );
//     }
    
//     if (company.name === "Nexity Network") {
//       return (
//         <div className="text-center">
//           <IconComponent className="w-4 h-4 md:w-5 md:h-5 text-primary mx-auto mb-1" />
//           <span className="text-[10px] md:text-xs font-semibold text-primary block">Nexity</span>
//           <span className="text-[8px] md:text-[10px] text-primary block">NETWORK</span>
//         </div>
//       );
//     }
    
//     return (
//       <div className="text-center">
//         <IconComponent className="w-5 h-5 md:w-6 md:h-6 text-primary mx-auto mb-1" />
//         <span className="text-xs md:text-sm font-semibold text-primary block">
//           {company.name === "holiday.horse" ? "holiday.horse" : company.name}
//         </span>
//       </div>
//     );
//   };

//   return (
//     <section className="py-12 md:py-20 px-4 sm:px-6 bg-background">
//       <div className="max-w-7xl mx-auto">
//         <div className="flex flex-col lg:grid lg:grid-cols-2 gap-10 md:gap-16 items-center">
//           {/* Left side content */}
//           <div className="space-y-4 md:space-y-6 order-2 lg:order-1">
//             <div className="space-y-1 md:space-y-2">
//               <p className="text-muted-foreground text-xs sm:text-sm font-medium tracking-wide uppercase">
//                 DISCOVER WHY
//               </p>
//             </div>
            
//             <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-primary">
//               TAK Devs – Talk of the Town
//             </h1>
            
//             <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-md">
//               Join a growing list of satisfied clients who trust us to bring their ideas to life.
//             </p>
//           </div>

//           {/* Right side - Company logos */}
//           <div className="relative order-1 lg:order-2">
//             <div className="bg-gradient-card rounded-xl md:rounded-2xl p-6 sm:p-8 md:p-12 shadow-elegant">
//               <div className="grid grid-cols-2 gap-4 sm:gap-6 md:gap-8">
//                 {companies.map((company) => (
//                   <div 
//                     key={company.name}
//                     className="group flex flex-col items-center space-y-2 sm:space-y-3 p-3 sm:p-4 md:p-6 rounded-lg md:rounded-xl hover:bg-accent/50 transition-all duration-300"
//                   >
//                     <div className="w-16 h-10 sm:w-20 sm:h-12 md:w-24 md:h-12 bg-muted rounded-md md:rounded-lg flex items-center justify-center shadow-logo group-hover:shadow-lg transition-all duration-300">
//                       {renderCompanyCard(company)}
//                     </div>
//                     <p className="text-[10px] sm:text-xs text-muted-foreground text-center">
//                       {company.description}
//                     </p>
//                   </div>
//                 ))}
//               </div>
//             </div>
            
//             {/* Decorative elements */}
//             <div className="absolute -top-2 -right-2 md:-top-4 md:-right-4 w-6 h-6 md:w-8 md:h-8 bg-primary/10 rounded-full"></div>
//             <div className="absolute -bottom-2 -left-2 md:-bottom-4 md:-left-4 w-5 h-5 md:w-6 md:h-6 bg-primary/5 rounded-full"></div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ClientShowcase;








import { Building2, Globe, Wrench, BarChart3, Plane, Search } from "lucide-react";

const ClientShowcase = () => {
  const companies = [
    { 
      name: "Volumebilling", 
      description: "Business Software Solutions", 
      icon: Building2,
      color: "text-blue-600"
    },
    { 
      name: "Nexity Network", 
      description: "Network Infrastructure", 
      icon: Globe,
      color: "text-green-600"
    },
    { 
      name: "BERD", 
      description: "Engineering Solutions", 
      icon: Wrench,
      color: "text-red-600"
    },
    { 
      name: "InfoMotion", 
      description: "Data Visualization", 
      icon: BarChart3,
      color: "text-purple-600"
    },
    { 
      name: "holiday.horse", 
      description: "Travel & Hospitality", 
      icon: Plane,
      color: "text-yellow-600"
    },
    { 
      name: "Social Cities", 
      description: "Urban Technology", 
      icon: Search,
      color: "text-indigo-600"
    }
  ];

  const renderCompanyCard = (company) => {
    const IconComponent = company.icon;
    
    if (company.name === "BERD") {
      return (
        <div className="text-center">
          <IconComponent className={`w-4 h-4 md:w-5 md:h-5 ${company.color} mx-auto mb-1`} />
          <span className={`text-[10px] md:text-xs font-bold ${company.color} block`}>BERD</span>
          <span className="text-[8px] md:text-[10px] text-gray-600 block leading-tight">
            ONE BRIDGE, ONE SOLUTION
          </span>
        </div>
      );
    }
    
    if (company.name === "Nexity Network") {
      return (
        <div className="text-center">
          <IconComponent className={`w-4 h-4 md:w-5 md:h-5 ${company.color} mx-auto mb-1`} />
          <span className={`text-[10px] md:text-xs font-bold ${company.color} block`}>Nexity</span>
          <span className={`text-[8px] md:text-[10px] ${company.color} block`}>NETWORK</span>
        </div>
      );
    }
    
    return (
      <div className="text-center">
        <IconComponent className={`w-5 h-5 md:w-6 md:h-6 ${company.color} mx-auto mb-1`} />
        <span className={`text-xs md:text-sm font-bold ${company.color} block`}>
          {company.name === "holiday.horse" ? "holiday.horse" : company.name}
        </span>
      </div>
    );
  };

  return (
    <section className="py-12 md:py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-10 md:gap-16 items-center">
          {/* Left side content */}
          <div className="space-y-4 md:space-y-6 order-2 lg:order-1">
            <div className="space-y-1 md:space-y-2">
              <p className="bg-sky-50 px-3 py-2 rounded-lg inline-block text-muted-foreground text-xs sm:text-sm font-medium tracking-wide uppercase">
                DISCOVER WHY
              </p>
            </div>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-primary">
              TAK Devs – Talk of the Town
            </h1>
            
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-md">
              Join a growing list of satisfied clients who trust us to bring their ideas to life.
            </p>
          </div>

          {/* Right side - Company logos */}
          <div className="relative order-1 lg:order-2">
            <div className="p-6 sm:p-8 md:p-12">
              <div className="grid grid-cols-2 gap-4 sm:gap-6 md:gap-8">
                {companies.map((company) => (
                  <div 
                    key={company.name}
                    className="group flex flex-col items-center space-y-2 sm:space-y-3 p-3 sm:p-4 md:p-6 transition-all duration-300"
                  >
                    <div className="w-16 h-10 sm:w-20 sm:h-12 md:w-24 md:h-12 rounded-md md:rounded-lg flex items-center justify-center">
                      {renderCompanyCard(company)}
                    </div>
                    <p className="text-[10px] sm:text-xs text-gray-600 text-center">
                      {company.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-2 -right-2 md:-top-4 md:-right-4 w-6 h-6 md:w-8 md:h-8 bg-blue-100 rounded-full"></div>
            <div className="absolute -bottom-2 -left-2 md:-bottom-4 md:-left-4 w-5 h-5 md:w-6 md:h-6 bg-green-100 rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientShowcase;