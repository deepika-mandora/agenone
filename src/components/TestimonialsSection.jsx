import React from 'react';

const leftTestimonials = [
  {
    quote:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. aliquam diam sagittis sagittis ullamcorper.',
    name: 'Sabrina Car Panther',
    role: 'Star Founder',
    avatar: 'https://i.pravatar.cc/80?img=1',
    highlight: false,
  },
  {
    quote:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. aliquam diam sagittis sagittis ullamcorper. Lorem ipsum dolor sit amet, consectetur adipiscing elit. aliquam.',
    name: 'Clara Insomnia',
    role: 'Occupation',
    avatar: 'https://i.pravatar.cc/80?img=2',
    highlight: true,
  },
  {
    quote:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. aliquam diam sagittis sagittis ullamcorper.',
    name: 'John Doe',
    role: 'Earth Founder',
    avatar: 'https://i.pravatar.cc/80?img=3',
    highlight: false,
  },
];

const rightTestimonials = [
  {
    quote:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. aliquam diam sagittis sagittis ullamcorper. Lorem ipsum dolor sit amet, consectetur adipiscing elit. aliquam.',
    name: 'Lil Nas',
    role: 'Moon Founder',
    avatar: 'https://i.pravatar.cc/80?img=4',
  },
  {
    quote:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. aliquam diam sagittis sagittis ullamcorper.',
    name: 'Alan Runner',
    role: 'Sun Founder',
    avatar: 'https://i.pravatar.cc/80?img=5',
  },
  {
    quote:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. aliquam diam sagittis sagittis ullamcorper.',
    name: 'John Doe',
    role: 'Earth Founder',
    avatar: 'https://i.pravatar.cc/80?img=6',
  },
];

function TestimonialCard({ quote, name, role, avatar, highlight }) {
  return (
    <div
      className={
        'rounded-2xl p-5 border ' +
        (highlight
          ? 'bg-gradient-to-r from-emerald-600 to-emerald-500 text-white border-emerald-500'
          : 'bg-white text-gray-900 border-gray-200')
      }
    >
      <p className={highlight ? 'text-white/95' : 'text-gray-600'}>{quote}</p>
      <div className="mt-5 flex items-center gap-3">
        <img src={avatar} alt={name} className="h-10 w-10 rounded-full object-cover" />
        <div>
          <div className={highlight ? 'text-white font-semibold' : 'text-gray-900 font-semibold'}>
            {name}
          </div>
          <div className={highlight ? 'text-white/90 text-sm' : 'text-gray-500 text-sm'}>{role}</div>
        </div>
      </div>
    </div>
  );
}

export default function TestimonialsSection() {
  return (
    <section className="bg-[#0A0F1A] py-14">
      <div className="max-w-6xl mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-6">
        <div className="space-y-6">
          {leftTestimonials.map((t, i) => (
            <TestimonialCard key={i} {...t} />
          ))}
        </div>
        <div className="space-y-6">
          {rightTestimonials.map((t, i) => (
            <TestimonialCard key={i} {...t} />
          ))}
        </div>
      </div>
    </section>
  );
}


