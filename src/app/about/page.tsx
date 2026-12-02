"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Award, Users, Lightbulb, Heart, Target, Zap, CheckCircle, ArrowRight } from "lucide-react";

const stats = [
  { number: "500+", label: "Projects Completed" },
  { number: "15+", label: "Years Experience" },
  { number: "98%", label: "Client Satisfaction" },
  { number: "50+", label: "Design Awards" },
];

const values = [
  {
    icon: <Lightbulb className="w-8 h-8" />,
    title: "Innovation",
    description: "We embrace cutting-edge design trends while respecting timeless principles to create spaces that stand the test of time."
  },
  {
    icon: <Heart className="w-8 h-8" />,
    title: "Passion",
    description: "Every project is treated with genuine care and enthusiasm, ensuring your space reflects your unique personality and lifestyle."
  },
  {
    icon: <Target className="w-8 h-8" />,
    title: "Excellence",
    description: "We maintain the highest standards in craftsmanship, materials, and attention to detail in every aspect of our work."
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: "Collaboration",
    description: "We believe the best results come from working closely with our clients, understanding their vision and bringing it to life."
  },
];

const team = [
  {
    name: "Collin Njogu",
    role: "Founder & Lead Designer",
    image: "/home.webp",
    bio: "With 20 years of experience, Sarah has transformed over 300 spaces into stunning masterpieces."
  },
  {
    name: "Emmanuel Ambundo",
    role: "Senior Interior Architect",
    image: "/kitchen.jpg",
    bio: "Marcus specializes in sustainable design and has won multiple awards for eco-friendly projects."
  },
  {
    name: "Susan Wanjiru",
    role: "Creative Director",
    image: "/home.webp",
    bio: "Emily brings a fresh perspective with her contemporary approach and eye for unique details."
  },
  {
    name: "David Kimani",
    role: "Project Manager",
    image: "/kitchen.jpg",
    bio: "David ensures every project runs smoothly, on time, and exceeds client expectations."
  },
];

const process = [
  { step: "01", title: "Consultation", description: "We meet to understand your vision, needs, and budget" },
  { step: "02", title: "Concept Design", description: "Creating initial designs and mood boards for your approval" },
  { step: "03", title: "Development", description: "Refining details, selecting materials, and finalizing plans" },
  { step: "04", title: "Execution", description: "Bringing your space to life with expert craftsmanship" },
  { step: "05", title: "Completion", description: "Final walkthrough and ensuring your complete satisfaction" },
];

export default function AboutPage() {
  return (
    <div className="bg-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <Image
          src="/home.webp"
          alt="About us"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/50"></div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center text-white px-6"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Crafting Spaces, <span className="text-amber-500">Creating Stories</span>
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            Where your vision meets our expertise to transform ordinary spaces into extraordinary experiences
          </p>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-amber-500">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center text-white"
              >
                <div className="text-4xl md:text-5xl font-bold mb-2">{stat.number}</div>
                <div className="text-sm md:text-base opacity-90">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Our <span className="text-amber-500">Story</span>
              </h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Founded in 2010, we began with a simple belief: every space has the potential to inspire. 
                What started as a small studio has grown into a full-service interior design firm, but our 
                core mission remains unchanged.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                We believe that great design isn't just about aesthetics—it's about creating environments 
                that enhance how you live, work, and connect. Each project is an opportunity to tell a unique 
                story through thoughtful design, quality craftsmanship, and sustainable practices.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Today, we're proud to have transformed hundreds of spaces across residential and commercial 
                sectors, earning the trust of clients who value creativity, integrity, and excellence.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <div className="flex items-center gap-2 text-gray-700">
                  <CheckCircle className="text-amber-500" size={20} />
                  <span>Award-winning designs</span>
                </div>
                <div className="flex items-center gap-2 text-gray-700">
                  <CheckCircle className="text-amber-500" size={20} />
                  <span>Sustainable practices</span>
                </div>
                <div className="flex items-center gap-2 text-gray-700">
                  <CheckCircle className="text-amber-500" size={20} />
                  <span>Client-focused approach</span>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl"
            >
              <Image
                src="/kitchen.jpg"
                alt="Our workspace"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our <span className="text-amber-500">Values</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              The principles that guide every design decision and client interaction
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition"
              >
                <div className="text-amber-500 mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Meet Our <span className="text-amber-500">Team</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Talented professionals dedicated to bringing your vision to life
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <div className="relative h-80 rounded-xl overflow-hidden mb-4 shadow-lg">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover group-hover:scale-110 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-xl font-bold">{member.name}</h3>
                    <p className="text-amber-400 text-sm">{member.role}</p>
                  </div>
                </div>
                <p className="text-gray-600 text-sm">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">
              Our <span className="text-amber-500">Process</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              A proven approach to delivering exceptional results, every time
            </p>
          </motion.div>

          <div className="grid md:grid-cols-5 gap-6">
            {process.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative"
              >
                <div className="bg-gray-800 p-6 rounded-xl hover:bg-gray-700 transition h-full">
                  <div className="text-5xl font-bold text-amber-500/20 mb-4">{item.step}</div>
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-gray-400 text-sm">{item.description}</p>
                </div>
                {index < process.length - 1 && (
                  <ArrowRight className="hidden md:block absolute top-1/2 -right-6 transform -translate-y-1/2 text-amber-500" size={24} />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-amber-500">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold text-white mb-6">
              Ready to Transform Your Space?
            </h2>
            <p className="text-white/90 text-lg mb-8">
              Let's collaborate to create something extraordinary together
            </p>
            <a href="/contact">
            <button className="bg-white text-amber-500 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition shadow-lg cursor-pointer">
              Start Your Project
            </button>
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}