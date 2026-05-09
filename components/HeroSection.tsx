'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/invertis-univ.png)',
          filter: 'brightness(0.4)',
        }}
      />

      {/* Animated Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />

      {/* Animated Blobs */}
      <div className="absolute top-10 right-10 w-72 h-72 bg-red-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
      <div className="absolute bottom-10 left-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-2000" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
        <div className="flex flex-col items-center text-center gap-6 sm:gap-8">
          {/* Animated Badge */}
          <div
            className={`inline-flex items-center rounded-full border-2 border-red-500/50 bg-white/10 backdrop-blur-md px-6 py-3 transform transition-all duration-700 ${
              isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
          >
            <span className="text-sm sm:text-base font-semibold text-red-300 flex items-center gap-2">
              <span className="animate-bounce">🎓</span> Your Voice Matters
            </span>
          </div>

          {/* Main Heading - Animated */}
          <div
            className={`transform transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <h1 className="max-w-4xl text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-tight">
              <span className="text-white">Raise Your </span>
              <span className="bg-gradient-to-r from-red-400 via-red-500 to-red-600 bg-clip-text text-transparent">Concerns</span>
              <br />
              <span className="text-white">Shape Your </span>
              <span className="bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 bg-clip-text text-transparent">Campus</span>
            </h1>
          </div>

          {/* Subheading - Animated */}
          <div
            className={`transform transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <p className="max-w-2xl text-lg sm:text-xl text-gray-200 leading-relaxed">
              A safe, transparent, and effective platform for college students to voice complaints, grievances, and suggestions. Your feedback drives positive change.
            </p>
          </div>

          {/* Stats */}
          <div
            className={`grid grid-cols-3 gap-4 sm:gap-8 w-full max-w-2xl transform transition-all duration-700 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 border border-white/20 hover:border-red-500/50 transition-colors">
              <div className="text-2xl sm:text-3xl font-bold text-red-400">500+</div>
              <div className="text-xs sm:text-sm text-gray-300 mt-1">Complaints Resolved</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 border border-white/20 hover:border-blue-500/50 transition-colors">
              <div className="text-2xl sm:text-3xl font-bold text-blue-400">2500+</div>
              <div className="text-xs sm:text-sm text-gray-300 mt-1">Active Students</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 border border-white/20 hover:border-purple-500/50 transition-colors">
              <div className="text-2xl sm:text-3xl font-bold text-purple-400">24/7</div>
              <div className="text-xs sm:text-sm text-gray-300 mt-1">Support Available</div>
            </div>
          </div>

          {/* CTA Buttons - Animated */}
          <div
            className={`flex flex-col sm:flex-row gap-4 pt-8 w-full sm:w-auto justify-center transform transition-all duration-700 delay-400 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <Link
              href="/login"
              className="group px-8 py-4 rounded-full bg-gradient-to-r from-red-500 to-red-600 text-white font-bold text-lg hover:from-red-600 hover:to-red-700 transition-all transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-red-500/50 flex items-center justify-center gap-2"
            >
              <span>📝 File a Complaint</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
            <Link
              href="/complaint"
              className="px-8 py-4 rounded-full border-2 border-white/50 text-white font-bold text-lg hover:bg-white/10 hover:border-white transition-all backdrop-blur-sm flex items-center justify-center gap-2"
            >
              <span>🎯 View Status</span>
            </Link>
          </div>

          {/* Scroll Indicator */}
          <div className={`absolute bottom-10 left-1/2 transform -translate-x-1/2 transition-all duration-700 delay-500 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}>
            <div className="animate-bounce">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </section>
  );
}
