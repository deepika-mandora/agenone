import React from 'react';

export default function HeroSection() {
  return (
    <section className="w-full bg-[#0A0F1A] text-white pt-16 pb-24 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 md:px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
          <span className="text-emerald-500">Smart Choices</span>
          <br />
          For Your Business Growth
        </h1>
        <p className="mt-5 text-gray-300 max-w-2xl mx-auto">
          We're a team of experienced designers, developers, and marketers, passionate about delivering exceptional digital solutions.
        </p>
      </div>
    </section>
  );
}


