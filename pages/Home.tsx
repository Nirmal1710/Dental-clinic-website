
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageSquare, Play, Users, Award, Stethoscope, Sparkles } from 'lucide-react';
import { getDailyQuote } from '../services/geminiService';
import { SERVICES, BLOGS, SERVICE_ICONS } from '../constants';

const Home: React.FC = () => {
  const [quote, setQuote] = useState("Your smile is our greatest priority.");

  useEffect(() => {
    getDailyQuote().then(setQuote);
  }, []);

  const stats = [
    { label: 'Happy Patients', value: '10,000+', icon: <Users className="w-6 h-6" />, color: 'bg-blue-100 text-blue-600' },
    { label: 'Years Experience', value: '15+', icon: <Award className="w-6 h-6" />, color: 'bg-green-100 text-green-600' },
    { label: 'Expert Specialists', value: '12', icon: <Stethoscope className="w-6 h-6" />, color: 'bg-purple-100 text-purple-600' },
    { label: 'Awards Won', value: '25+', icon: <Sparkles className="w-6 h-6" />, color: 'bg-yellow-100 text-yellow-600' },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center bg-dental-gradient overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-in fade-in slide-in-from-left-8 duration-700">
            <div className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-bold tracking-wide">
              WELCOME TO SPARKLE DENTAL
            </div>
            <h1 className="text-5xl lg:text-7xl font-extrabold text-gray-900 leading-tight">
              {quote}
            </h1>
            <p className="text-xl text-gray-600 max-w-lg leading-relaxed">
              Experience modern dentistry in a comfortable environment. We focus on gentle care and long-lasting results.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/book"
                className="flex items-center justify-center space-x-2 bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-200"
              >
                <span>Book Appointment</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/contact"
                className="flex items-center justify-center space-x-2 bg-white text-gray-800 border border-gray-200 px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-50 transition-all"
              >
                <MessageSquare className="w-5 h-5" />
                <span>Let's Connect</span>
              </Link>
            </div>
          </div>
          <div className="relative flex justify-center items-center">
            <div className="absolute w-72 h-72 bg-blue-400/20 rounded-full blur-3xl animate-pulse"></div>
            <img
              src="https://picsum.photos/seed/dentist/600/600"
              alt="Professional Dentist"
              className="relative w-full max-w-md rounded-3xl shadow-2xl animate-float border-8 border-white"
            />
          </div>
        </div>
      </section>

      {/* Brief Section: Expert Care You Can Trust */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-10 mb-20">
            <h2 className="text-4xl font-black text-gray-900">Expert Care You Can Trust</h2>
            <div className="space-y-6">
              <p className="text-xl text-gray-600 leading-relaxed italic border-l-4 border-blue-600 pl-6 text-left mx-auto max-w-3xl">
                "At Sparkle Dental, we aren't just treating teeth; we're caring for people. Our mission is to provide an anxiety-free experience where every patient leaves with a confident, healthy smile they're proud to show off."
              </p>
              <p className="text-lg text-gray-500 max-w-3xl mx-auto leading-relaxed">
                We believe in a holistic approach to dental health. Our clinic is equipped with the latest digital scanning technology, enabling us to provide precise diagnoses and personalized treatment plans with minimal discomfort. Whether it's a routine check-up or a complex surgical procedure, our commitment to excellence remains unwavering.
              </p>
            </div>
            <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="bg-gray-50 p-8 rounded-[2rem] border border-gray-100 flex flex-col items-center text-center group hover:bg-white hover:shadow-xl hover:shadow-blue-50 transition-all duration-300 transform hover:-translate-y-2">
                <div className={`p-4 rounded-2xl mb-4 ${stat.color} transition-transform group-hover:scale-110`}>
                  {stat.icon}
                </div>
                <span className="text-3xl font-black text-gray-900 mb-2">{stat.value}</span>
                <span className="text-sm font-semibold text-gray-500 uppercase tracking-widest">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Here's how we can help you</h2>
          <p className="text-gray-600 mb-16 max-w-2xl mx-auto">Comprehensive solutions tailored to your unique dental needs.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-[2.5rem] shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 group overflow-hidden flex flex-col h-full"
              >
                <div className="h-56 overflow-hidden relative">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md p-3 rounded-2xl shadow-xl transform group-hover:rotate-6 transition-transform">
                    {SERVICE_ICONS[service.icon]}
                  </div>
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <h3 className="text-2xl font-black text-gray-900 mb-4">{service.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed flex-grow">{service.description}</p>
                  <div className="mt-6 pt-6 border-t border-gray-50">
                    <Link to="/book" className="text-blue-600 font-bold text-sm flex items-center space-x-2 group-hover:translate-x-2 transition-transform">
                      <span>Learn More</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog/Videos Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Articles & Blogs</h2>
              <p className="text-gray-600">Educational videos to help you maintain your oral health.</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BLOGS.map((blog) => (
              <div key={blog.id} className="group cursor-pointer">
                <div className="relative aspect-video rounded-3xl overflow-hidden mb-4 shadow-lg">
                  <img src={blog.thumbnail} alt={blog.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/40 transition-colors">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                      <Play className="w-6 h-6 text-blue-600 fill-current ml-1" />
                    </div>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{blog.title}</h3>
                <p className="text-sm text-gray-500 mt-2">5 min read • Health Tips</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
