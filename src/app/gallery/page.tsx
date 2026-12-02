// "use client";

// import Image from "next/image";
// import { motion } from "framer-motion";
// import { useState } from "react";
// import { X, Clock, Ruler, DollarSign, Star } from "lucide-react";

// const projects = [
//   { 
//     src: "/home.webp", 
//     title: "Modern Living Room", 
//     category: "Residential",
//     description: "Contemporary design featuring clean lines and natural materials with a warm, inviting atmosphere.",
//     features: ["Smart lighting system", "Custom built-in shelving", "Premium hardwood flooring", "Designer furniture"],
//     materials: ["Oak wood", "Marble accents", "Linen upholstery", "Brass fixtures"],
//     dimensions: "450 sq ft",
//     duration: "6 weeks",
//     priceRange: "$25,000 - $35,000",
//     rating: 4.9
//   },
//   { 
//     src: "/kitchen.jpg", 
//     title: "Elegant Office Space", 
//     category: "Commercial",
//     description: "Professional workspace designed for productivity with ergonomic considerations and modern aesthetics.",
//     features: ["Soundproof meeting rooms", "Collaborative workstations", "Green wall installation", "Climate control"],
//     materials: ["Tempered glass", "Steel frames", "Cork flooring", "Acoustic panels"],
//     dimensions: "1,200 sq ft",
//     duration: "10 weeks",
//     priceRange: "$65,000 - $85,000",
//     rating: 4.8
//   },
//   { 
//     src: "/home.webp", 
//     title: "Luxury Kitchen", 
//     category: "Residential",
//     description: "Chef-inspired kitchen with high-end appliances and sophisticated design elements for culinary excellence.",
//     features: ["Italian marble countertops", "Commercial-grade appliances", "Custom cabinetry", "Wine storage"],
//     materials: ["Carrara marble", "Walnut wood", "Stainless steel", "Quartz composite"],
//     dimensions: "320 sq ft",
//     duration: "8 weeks",
//     priceRange: "$45,000 - $60,000",
//     rating: 5.0
//   },
//   { 
//     src: "/kitchen.jpg", 
//     title: "Minimalist Bedroom", 
//     category: "Residential",
//     description: "Serene sleeping sanctuary with Japanese-inspired minimalism and calming neutral palette.",
//     features: ["Built-in wardrobes", "Ambient lighting", "Floating nightstands", "Blackout window treatments"],
//     materials: ["Bamboo flooring", "Organic cotton", "Plaster walls", "Natural stone"],
//     dimensions: "280 sq ft",
//     duration: "5 weeks",
//     priceRange: "$18,000 - $25,000",
//     rating: 4.7
//   },
// ];

// export default function Gallery() {
//   const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

//   return (
//     <section className="py-16 bg-gray-50">
//       <div className="max-w-7xl mx-auto px-6 text-center">
//         <h2 className="text-4xl font-bold text-gray-900 mb-12">
//           Our <span className="text-amber-500">Gallery</span>
//         </h2>

//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//           {projects.map((project, index) => (
//             <motion.div
//               key={index}
//               initial={{ opacity: 0, scale: 0.9 }}
//               whileInView={{ opacity: 1, scale: 1 }}
//               transition={{ duration: 0.5, delay: index * 0.1 }}
//               className="relative group overflow-hidden rounded-xl shadow-lg cursor-pointer"
//               onClick={() => setSelectedProject(project)}
//             >
//               <Image
//                 src={project.src}
//                 alt={project.title}
//                 width={600}
//                 height={400}
//                 className="w-full h-64 object-cover transform group-hover:scale-110 transition duration-500"
//               />
//               {/* Overlay */}
//               <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-500 flex flex-col items-center justify-center text-white">
//                 <h3 className="text-lg font-semibold">{project.title}</h3>
//                 <p className="text-sm mb-2">{project.category}</p>
//                 <div className="flex items-center gap-1 text-amber-400">
//                   <Star size={16} fill="currentColor" />
//                   <span className="text-sm">{project.rating}</span>
//                 </div>
//                 <button className="mt-3 px-4 py-2 bg-amber-500 text-white rounded-lg text-sm hover:bg-amber-600 transition cursor-pointer">
//                   View Details
//                 </button>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>

//       {/* Modal */}
//       {selectedProject && (
//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4"
//           onClick={() => setSelectedProject(null)}
//         >
//           <motion.div
//             initial={{ scale: 0.9, opacity: 0 }}
//             animate={{ scale: 1, opacity: 1 }}
//             className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
//             onClick={(e) => e.stopPropagation()}
//           >
//             {/* Modal Header */}
//             <div className="relative h-64 md:h-80">
//               <Image
//                 src={selectedProject.src}
//                 alt={selectedProject.title}
//                 width={1200}
//                 height={600}
//                 className="w-full h-full object-cover rounded-t-2xl"
//               />
//               <button
//                 onClick={() => setSelectedProject(null)}
//                 className="absolute top-4 right-4 bg-white/900 hover:bg-white p-2 rounded-full transition cursor-pointer"
//               >
//                 <X size={24} />
//               </button>
//               <div className="absolute bottom-4 left-4 bg-amber-500 text-white px-3 py-1 rounded-full text-sm">
//                 {selectedProject.category}
//               </div>
//             </div>

//             {/* Modal Content */}
//             <div className="p-6 md:p-8">
//               <div className="flex items-start justify-between mb-4">
//                 <div>
//                   <h2 className="text-3xl font-bold text-gray-900 mb-2">
//                     {selectedProject.title}
//                   </h2>
//                   <div className="flex items-center gap-2 text-amber-500">
//                     <Star size={20} fill="currentColor" />
//                     <span className="font-semibold">{selectedProject.rating}</span>
//                     <span className="text-gray-400 text-sm">rating</span>
//                   </div>
//                 </div>
//               </div>

//               <p className="text-gray-600 mb-6 leading-relaxed">
//                 {selectedProject.description}
//               </p>

//               {/* Quick Info */}
//               <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
//                 <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
//                   <Ruler className="text-amber-500" size={24} />
//                   <div>
//                     <p className="text-xs text-gray-500 uppercase">Size</p>
//                     <p className="font-semibold text-gray-900">{selectedProject.dimensions}</p>
//                   </div>
//                 </div>
//                 <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
//                   <Clock className="text-amber-500" size={24} />
//                   <div>
//                     <p className="text-xs text-gray-500 uppercase">Duration</p>
//                     <p className="font-semibold text-gray-900">{selectedProject.duration}</p>
//                   </div>
//                 </div>
//                 <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
//                   <DollarSign className="text-amber-500" size={24} />
//                   <div>
//                     <p className="text-xs text-gray-500 uppercase">Investment</p>
//                     <p className="font-semibold text-gray-900">{selectedProject.priceRange}</p>
//                   </div>
//                 </div>
//               </div>

//               {/* Features */}
//               <div className="mb-6">
//                 <h3 className="text-xl font-bold text-gray-900 mb-3">Key Features</h3>
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
//                   {selectedProject.features.map((feature, idx) => (
//                     <div key={idx} className="flex items-center gap-2">
//                       <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
//                       <span className="text-gray-700">{feature}</span>
//                     </div>
//                   ))}
//                 </div>
//               </div>

//               {/* Materials */}
//               <div className="mb-6">
//                 <h3 className="text-xl font-bold text-gray-900 mb-3">Premium Materials</h3>
//                 <div className="flex flex-wrap gap-2">
//                   {selectedProject.materials.map((material, idx) => (
//                     <span
//                       key={idx}
//                       className="px-4 py-2 bg-amber-50 text-amber-700 rounded-full text-sm font-medium"
//                     >
//                       {material}
//                     </span>
//                   ))}
//                 </div>
//               </div>

            
//             </div>
//           </motion.div>
//         </motion.div>
//       )}
//     </section>
//   );
// }