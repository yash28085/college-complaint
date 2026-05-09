'use client';

import React, { useState, useEffect } from "react";

interface Feature {
  icon: string;
  title: string;
  description: string;
  color: string;
}

const features: Feature[] = [
  {
    icon: "📝",
    title: "Easy Filing",
    description: "Submit complaints in just a few clicks with our intuitive form",
    color: "from-red-500 to-pink-500",
  },
  {
    icon: "🔍",
    title: "Real-time Tracking",
    description: "Track your complaint status and get instant updates",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: "🔒",
    title: "Complete Privacy",
    description: "Your identity is protected with end-to-end encryption",
    color: "from-purple-500 to-indigo-500",
  },
  {
    icon: "⚡",
    title: "Fast Response",
    description: "Get faster resolution with our priority system",
    color: "from-yellow-500 to-orange-500",
  },
  {
    icon: "📊",
    title: "Analytics Dashboard",
    description: "View comprehensive analytics and insights",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: "🤝",
    title: "24/7 Support",
    description: "Our team is always ready to help you",
    color: "from-rose-500 to-pink-500",
  },
];

export default function FeaturesSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section id="features" className="w-full py-20 px-4 sm:py-32 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-red-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className={`text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-4 transform transition-all duration-700 ${
            isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}>
            Why Choose <span className="bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">Our Portal</span>
          </h2>
          <p className={`text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto transform transition-all duration-700 delay-100 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            Experience seamless complaint management with cutting-edge features designed for your needs
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`group relative flex flex-col gap-4 p-8 rounded-xl border border-gray-700/50 bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm hover:border-gray-600 transition-all duration-500 transform ${
                hoveredIndex === index ? 'scale-105 shadow-2xl' : 'hover:scale-102'
              } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{
                transitionDelay: isVisible ? `${index * 100}ms` : '0ms',
              }}
            >
              {/* Gradient Background on Hover */}
              <div className={`absolute inset-0 rounded-xl opacity-0 group-hover:opacity-20 transition-all duration-500 bg-gradient-to-br ${feature.color} blur-xl -z-10`} />

              {/* Icon */}
              <div className={`text-5xl transform transition-all duration-500 ${hoveredIndex === index ? 'scale-110' : 'group-hover:scale-110'}`}>
                {feature.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                {feature.description}
              </p>

              {/* Animated Border */}
              <div className={`absolute inset-0 rounded-xl border-2 opacity-0 group-hover:opacity-100 transition-all duration-500 bg-gradient-to-r ${feature.color}`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
