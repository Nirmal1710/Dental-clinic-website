
import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="flex flex-col">
      <section className="bg-blue-600 py-24 text-white text-center">
        <h1 className="text-5xl font-extrabold mb-4">About Sparkle Dental</h1>
        <p className="text-blue-100 max-w-2xl mx-auto px-4">
          Dedicated to providing top-notch dental care with a personalized touch.
        </p>
      </section>

      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-900">Our Mission</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              We aim to redefine the dental experience. By combining state-of-the-art technology with compassionate patient care, we ensure every visit is productive, comfortable, and results-oriented.
            </p>
            <div className="space-y-4">
              {[
                "Modern high-tech diagnostic equipment",
                "Gentle treatment methods for all ages",
                "Highly experienced team of specialists",
                "Comfort-focused clinic atmosphere"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center space-x-3">
                  <CheckCircle2 className="w-6 h-6 text-green-500" />
                  <span className="text-gray-700 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <img src="https://picsum.photos/seed/clinic/800/600" alt="Clinic Interior" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-16">Our Expert Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { name: "Dr. Sarah Mitchell", role: "Chief Orthodontist", img: "https://picsum.photos/seed/doc1/400/500" },
              { name: "Dr. James Wilson", role: "Oral Surgeon", img: "https://picsum.photos/seed/doc2/400/500" },
              { name: "Dr. Emily Chen", role: "Pediatric Dentist", img: "https://picsum.photos/seed/doc3/400/500" }
            ].map((doc, idx) => (
              <div key={idx} className="group">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden mb-6 shadow-md">
                  <img src={doc.img} alt={doc.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">{doc.name}</h3>
                <p className="text-blue-600 font-medium">{doc.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
