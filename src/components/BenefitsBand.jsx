import React from 'react';

const benefits = [
  { id: 1, label: 'Expanding the Market', icon: '🔄' },
  { id: 2, label: 'Cost-Effective', icon: '💲' },
  { id: 3, label: 'More Professional', icon: '✅' },
  { id: 4, label: 'Attract Client', icon: '👥' },
];

export default function BenefitsBand() {
  return (
    <div className="relative -mt-14">
      <div className="mx-4 md:mx-auto max-w-6xl bg-gradient-to-r from-emerald-700 to-emerald-600 text-white rounded-2xl shadow-xl">
        <div className="px-6 md:px-10 py-6 md:py-7">
          <h3 className="text-center font-semibold">Benefit of improving your business</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-6">
            {benefits.map((b) => (
              <div key={b.id} className="flex flex-col items-center gap-3">
                <div className="h-14 w-14 rounded-full bg-white/20 flex items-center justify-center text-2xl">
                  <span aria-hidden>{b.icon}</span>
                </div>
                <p className="text-sm text-white/90 text-center">{b.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}


