import React, { useState } from 'react';
import DigitalImg from '../assets/images/digitalimg.png'; // Import the image here



const servicesData = [
  {
    id: 1,
    title: 'UI/UX Design',
    description:
      'Lorem ipsum dolor sit amet consectetur. Nibh luctus nisi ac eu. Ultricies nisl enim lacus id aliquam montes euismod urna sem.',
    image: DigitalImg,
  },
  {
    id: 2,
    title: 'Digital Marketing',
    description:
      'Grow your reach and conversions with performance-focused campaigns across channels.',
    // image: , // Use the imported image here
  },
  {
    id: 3,
    title: 'Social Media Management',
    description:
      'Build community and brand affinity with consistent, on-brand social content.',
    image: '/public/assets/images/social-media.jpg',
  },
  {
    id: 4,
    title: 'Development',
    description:
      'Reliable web and app development with scalability and performance in mind.',
    image: '/public/assets/images/development.jpg',
  },
];

function ServicesItem({ index, title, description, image, isOpen, onToggle }) {
  return (
    <div className="rounded-xl bg-white shadow-sm border border-gray-200 overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-gray-50"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-6">
          <span className="text-green-600 font-semibold text-lg min-w-[2.5rem]">
            {String(index).padStart(2, '0')}
          </span>
          <span className="font-medium text-gray-900">{title}</span>
        </div>
        <span className="text-gray-400">{isOpen ? '▾' : '▸'}</span>
      </button>

      {isOpen && (
        <div className="px-6 pb-6">
          <p className="text-gray-600 mb-4 max-w-3xl">{description}</p>
          {image && (
            <img
              src={image}
              alt={title}
              className="w-full h-auto rounded-lg border border-gray-200"
            />
          )}
        </div>
      )}
    </div>
  );
}

export default function Services() {
  const [openId, setOpenId] = useState(1);

  return (
    <section className="px-4 md:px-8 lg:px-16 py-12 md:py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-8">
          The Services We Offer <span className="text-green-600">For You</span>
        </h2>

        <div className="space-y-4">
          {servicesData.map((service, idx) => (
            <ServicesItem
              key={service.id}
              index={idx + 1}
              title={service.title}
              description={service.description}
              image={openId === service.id ? service.image : undefined} // Show image only when open
              isOpen={openId === service.id}
              onToggle={() =>
                setOpenId((prev) => (prev === service.id ? 0 : service.id))
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}


