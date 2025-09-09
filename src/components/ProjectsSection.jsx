import React, { useState } from 'react';

const tabs = [
  'UI/UX Design',
  'Digital Marketing',
  'Sosmed Management',
  'Development',
];

function Tab({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={
        'px-4 py-2 rounded-full text-sm transition-colors ' +
        (active
          ? 'bg-emerald-500 text-white'
          : 'bg-white/10 text-gray-300 hover:bg-white/20')
      }
    >
      {label}
    </button>
  );
}

function ProjectCard({ imageSrc, title = 'Title', desc }) {
  return (
    <div className="rounded-2xl bg-white/5 backdrop-blur border border-white/10 p-4">
      <div className="rounded-xl overflow-hidden bg-gray-200">
        <img src={imageSrc} alt={title} className="w-full h-auto" />
      </div>
      <h4 className="mt-4 text-white text-lg font-semibold">{title}</h4>
      <p className="text-gray-300 text-sm">{desc}</p>
    </div>
  );
}

export default function ProjectsSection() {
  const [active, setActive] = useState(0);

  return (
    <section className="bg-[#0A0F1A] text-white py-14">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-5xl font-extrabold text-center">
          Our Project Have Been <span className="text-emerald-500">Done</span>
        </h2>
        <p className="mt-3 text-center text-gray-300 max-w-3xl mx-auto">
          Take a look at some of our recent projects and see how we've helped other businesses elevate their brand and drive business growth.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {tabs.map((t, idx) => (
            <Tab key={t} label={t} active={idx === active} onClick={() => setActive(idx)} />
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <ProjectCard
            imageSrc="/assets/images/ui-ux-design.jpg"
            desc="We are designed to help your business thrive in the online world."
          />
          <ProjectCard
            imageSrc="/assets/images/digital-marketing.jpg"
            desc="We are designed to help your business thrive in the online world."
          />
        </div>
      </div>
    </section>
  );
}


