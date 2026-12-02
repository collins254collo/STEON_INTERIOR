// "use client";

// import { JSX, useState } from "react";
// import { Mail, Phone, MapPin, Clock, Send, MessageSquare, User, Building2, CheckCircle2, Shield, Package } from "lucide-react";

// export default function Contact(): JSX.Element {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     subject: "",
//     message: ""
//   });
//   const [submitted, setSubmitted] = useState(false);
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     setIsSubmitting(true);
    
//     // Simulate form submission - replace with actual API call
//     setTimeout(() => {
//       setSubmitted(true);
//       setIsSubmitting(false);
//       setTimeout(() => {
//         setSubmitted(false);
//         setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
//       }, 3000);
//     }, 1500);
//   };

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   return (
//     <section className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
//       {/* Hero Section */}
//       <div className="bg-gradient-to-r from-amber-600 to-orange-600 text-white py-16">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center">
//             <h1 className="text-5xl font-bold mb-4">Get in Touch</h1>
//             <p className="text-xl font-medium max-w-2xl mx-auto">
//               Have a question or want to start your dream interior project? We'd love to hear from you.
//             </p>
//           </div>
//         </div>
//       </div>

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
//         {/* Contact Information Cards */}
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
//           <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border-2 border-gray-200">
//             <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
//               <Phone className="h-8 w-8 text-amber-600" />
//             </div>
//             <h3 className="text-2xl font-bold text-gray-900 mb-3">Call Us</h3>
//             <p className="text-base text-gray-600 mb-4 font-medium">
//               Mon-Fri from 8am to 5pm
//             </p>
//             <a href="tel:+1234567890" className="text-lg font-bold text-amber-600 hover:text-amber-700">
//               +254 712 345 678
//             </a>
//           </div>

//           <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border-2 border-gray-200">
//             <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
//               <Mail className="h-8 w-8 text-blue-600" />
//             </div>
//             <h3 className="text-2xl font-bold text-gray-900 mb-3">Email Us</h3>
//             <p className="text-base text-gray-600 mb-4 font-medium">
//               We'll reply within 24 hours
//             </p>
//             <a href="mailto:support@interiordesign.com" className="text-lg font-bold text-blue-600 hover:text-blue-700">
//               support@steoninteriordesign.com
//             </a>
//           </div>

//           <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border-2 border-gray-200">
//             <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
//               <MapPin className="h-8 w-8 text-green-600" />
//             </div>
//             <h3 className="text-2xl font-bold text-gray-900 mb-3">Visit Us</h3>
//             <p className="text-base text-gray-600 mb-4 font-medium">
//               Come say hello at our studio
//             </p>
//             <address className="text-lg font-bold text-green-600 not-italic">
//               123 Kambi-Nairobi<br />
//               Eldoret, Kenya
//             </address>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//           {/* Contact Form */}
//           <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-gray-200">
//             <div className="flex items-center gap-3 mb-6">
//               <MessageSquare className="h-8 w-8 text-amber-600" />
//               <h2 className="text-3xl font-bold text-gray-900">Send us a Message</h2>
//             </div>

//             {submitted ? (
//               <div className="py-16 text-center">
//                 <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
//                   <CheckCircle2 className="h-10 w-10 text-green-600" />
//                 </div>
//                 <h3 className="text-2xl font-bold text-gray-900 mb-3">Message Sent!</h3>
//                 <p className="text-lg text-gray-600 font-medium">
//                   Thank you for contacting us. We'll get back to you soon.
//                 </p>
//               </div>
//             ) : (
//               <form onSubmit={handleSubmit} className="space-y-6">
//                 <div>
//                   <label htmlFor="name" className="block text-base font-bold text-gray-900 mb-2">
//                     Full Name *
//                   </label>
//                   <div className="relative">
//                     <User className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
//                     <input
//                       type="text"
//                       id="name"
//                       name="name"
//                       value={formData.name}
//                       onChange={handleChange}
//                       required
//                       className="w-full pl-12 pr-4 py-4 text-base border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent font-medium"
//                       placeholder="John Doe"
//                     />
//                   </div>
//                 </div>

//                 <div>
//                   <label htmlFor="email" className="block text-base font-bold text-gray-900 mb-2">
//                     Email Address *
//                   </label>
//                   <div className="relative">
//                     <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
//                     <input
//                       type="email"
//                       id="email"
//                       name="email"
//                       value={formData.email}
//                       onChange={handleChange}
//                       required
//                       className="w-full pl-12 pr-4 py-4 text-base border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent font-medium"
//                       placeholder="john@example.com"
//                     />
//                   </div>
//                 </div>

//                 <div>
//                   <label htmlFor="phone" className="block text-base font-bold text-gray-900 mb-2">
//                     Phone Number
//                   </label>
//                   <div className="relative">
//                     <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
//                     <input
//                       type="tel"
//                       id="phone"
//                       name="phone"
//                       value={formData.phone}
//                       onChange={handleChange}
//                       className="w-full pl-12 pr-4 py-4 text-base border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent font-medium"
//                       placeholder="+1 (234) 567-890"
//                     />
//                   </div>
//                 </div>

//                 <div>
//                   <label htmlFor="subject" className="block text-base font-bold text-gray-900 mb-2">
//                     Subject *
//                   </label>
//                   <div className="relative">
//                     <Building2 className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
//                     <input
//                       type="text"
//                       id="subject"
//                       name="subject"
//                       value={formData.subject}
//                       onChange={handleChange}
//                       required
//                       className="w-full pl-12 pr-4 py-4 text-base border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent font-medium"
//                       placeholder="Interior Design Consultation"
//                     />
//                   </div>
//                 </div>

//                 <div>
//                   <label htmlFor="message" className="block text-base font-bold text-gray-900 mb-2">
//                     Message *
//                   </label>
//                   <textarea
//                     id="message"
//                     name="message"
//                     value={formData.message}
//                     onChange={handleChange}
//                     required
//                     rows={6}
//                     className="w-full px-4 py-4 text-base border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent resize-none font-medium"
//                     placeholder="Tell us about your interior design project..."
//                   />
//                 </div>

//                 <button
//                   type="submit"
//                   disabled={isSubmitting}
//                   className="w-full bg-amber-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-amber-700 transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-3 cursor-pointer"
//                 >
//                   {isSubmitting ? (
//                     <>
//                       <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
//                       Sending...
//                     </>
//                   ) : (
//                     <>
//                       <Send className="h-5 w-5" />
//                       Send Message
//                     </>
//                   )}
//                 </button>
//               </form>
//             )}
//           </div>

//           {/* Map and Additional Info */}
//           <div className="space-y-6">
//             {/* Embedded Map */}
//             <div className="bg-white rounded-2xl shadow-lg border-2 border-gray-200 overflow-hidden h-96">
//               <iframe
//                 src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d14123.954759165956!2d35.28813134918693!3d0.5602485677332133!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e1!3m2!1sen!2ske!4v1760560929693!5m2!1sen!2ske"
//                 width="100%"
//                 height="100%"
//                 style={{ border: 0 }}
//                 allowFullScreen={true}
//                 loading="lazy"
//                 referrerPolicy="no-referrer-when-downgrade"
//                 title="Office Location"
//               />
//             </div>

//             {/* Business Hours */}
//             <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-gray-200">
//               <div className="flex items-center gap-3 mb-6">
//                 <Clock className="h-8 w-8 text-amber-600" />
//                 <h3 className="text-2xl font-bold text-gray-900">Studio Hours</h3>
//               </div>
//               <div className="space-y-3">
//                 <div className="flex justify-between items-center py-3 border-b border-gray-200">
//                   <span className="text-base font-bold text-gray-900">Monday - Friday</span>
//                   <span className="text-base font-medium text-gray-700">8:00 AM - 5:00 PM</span>
//                 </div>
//                 <div className="flex justify-between items-center py-3 border-b border-gray-200">
//                   <span className="text-base font-bold text-gray-900">Saturday</span>
//                   <span className="text-base font-medium text-gray-700">9:00 AM - 2:00 PM</span>
//                 </div>
//                 <div className="flex justify-between items-center py-3">
//                   <span className="text-base font-bold text-gray-900">Sunday</span>
//                   <span className="text-base font-medium text-red-600">Closed</span>
//                 </div>
//               </div>
//             </div>

//             {/* Quick Info */}
//             <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-8 shadow-lg border-2 border-amber-200">
//               <h3 className="text-2xl font-bold text-gray-900 mb-4">Why Choose Us?</h3>
//               <ul className="space-y-3">
//                 <li className="flex items-start gap-3">
//                   <CheckCircle2 className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
//                   <span className="text-base text-gray-700 font-medium">Free initial consultation</span>
//                 </li>
//                 <li className="flex items-start gap-3">
//                   <CheckCircle2 className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
//                   <span className="text-base text-gray-700 font-medium">Expert interior designers</span>
//                 </li>
//                 <li className="flex items-start gap-3">
//                   <CheckCircle2 className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
//                   <span className="text-base text-gray-700 font-medium">Custom design solutions</span>
//                 </li>
//                 <li className="flex items-start gap-3">
//                   <CheckCircle2 className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
//                   <span className="text-base text-gray-700 font-medium">Quick response within 24 hours</span>
//                 </li>
//               </ul>
//             </div>
//           </div>
//         </div>

//         {/* FAQ Teaser */}
//         <div className="mt-12 bg-white rounded-2xl p-8 shadow-lg border-2 border-gray-200 text-center">
//           <h3 className="text-2xl font-bold text-gray-900 mb-3">Have Questions About Our Process?</h3>
//           <p className="text-lg text-gray-600 mb-6 font-medium">
//             Check out our FAQ page for quick answers about interior design services
//           </p>
//           <button className="bg-gray-900 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-800 transition-all transform hover:scale-105 shadow-lg">
//             View FAQ
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// }