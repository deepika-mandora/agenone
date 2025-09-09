import React from 'react';

const stats = [
  { id: 1, value: '10+', label: 'Years of Experiences' },
  { id: 2, value: '666+', label: 'Project Completed' },
  { id: 3, value: '555+', label: 'Satisfied Client' },
  { id: 4, value: '10+', label: 'Awards Achieved' },
];

export default function StatsSection() {
  return (
    <section className="bg-gradient-to-br from-[#E7F6F2] to-[#ECFDF5] py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <h3 className="text-2xl md:text-3xl font-semibold text-gray-900 max-w-4xl">
          We are passionate about helping businesses grow and succeed in the digital age. We take pride in our work and strive to exceed your expectations every time.
        </h3>

        <div className="mt-8 rounded-2xl bg-gradient-to-r from-emerald-700 to-emerald-600 text-white">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/20">
            {stats.map((s) => (
              <div key={s.id} className="px-6 py-8 text-center">
                <div className="text-3xl md:text-4xl font-extrabold">{s.value}</div>
                <div className="mt-2 text-sm md:text-base text-white/90">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


