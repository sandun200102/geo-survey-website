import React from 'react';
import { Compass, HardHat, Mountain, Map, Microscope, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import NavBar from '../components/NavBar';
import BackToTop from '../components/BackToTop';


const AboutUs = () => {
  const navigate = useNavigate();

  const stats = [
    { label: 'Surveys Completed', value: '500+' },
    { label: 'Years Experience', value: '15+' },
    { label: 'Regions Covered', value: '25+' },
    { label: 'Rock Samples Analyzed', value: '10k+' },
  ];

  const values = [
    {
      icon: <Compass className="w-8 h-8 text-emerald-600" />,
      title: "Precision Mapping",
      description: "Utilizing advanced GIS and satellite data to provide centimeter-level accuracy in every survey."
    },
    {
      icon: <HardHat className="w-8 h-8 text-emerald-600" />,
      title: "On-Site Expertise",
      description: "Direct field investigation to understand the stratigraphic layers that remote sensing might miss."
    },
    {
      icon: <Microscope className="w-8 h-8 text-emerald-600" />,
      title: "Scientific Integrity",
      description: "Evidence-based reporting that meets the highest international geological standards."
    }
  ];

  return (
    <div className="bg-white min-h-screen">
      <NavBar />
      {/* Hero Section */}
      <section className="relative py-20 bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=2000" 
            alt="Geological Background" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6">
            Decoding the Earth’s Story
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Professional geological surveying services providing critical subsurface data 
            for engineering, mining, and environmental protection.
          </p>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Mountain className="text-emerald-600" />
              Our Mission
            </h2>
            <p className="text-lg text-slate-600 mb-6">
              Founded by a team of dedicated geologists, our practice specializes in translating 
              complex lithological data into actionable insights for developers and engineers. 
            </p>
            <p className="text-lg text-slate-600">
              We believe that every successful project starts with a deep understanding of the 
              ground beneath. Our surveys have supported massive infrastructure projects, 
              ensuring stability, safety, and environmental compliance.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, index) => (
              <div key={index} className="p-6 bg-slate-50 rounded-2xl border border-slate-100 text-center">
                <div className="text-3xl font-bold text-emerald-600 mb-1">{stat.value}</div>
                <div className="text-sm text-slate-500 uppercase tracking-wider font-semibold">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      

      {/* Core Values */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Why Work With Us?</h2>
          <p className="text-slate-500">The foundation of our expertise lies in three core principles.</p>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
              <div className="mb-4">{value.icon}</div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{value.title}</h3>
              <p className="text-slate-600 leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 text-center bg-emerald-600 rounded-3xl py-12 text-white shadow-xl shadow-emerald-200">
          <Award className="w-16 h-16 mx-auto mb-6 opacity-80" />
          <h2 className="text-3xl font-bold mb-4">Ready to Analyze Your Site?</h2>
          <p className="text-emerald-50 mb-8 text-lg">
            Join the hundreds of engineers who trust our geological assessments.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button 
              onClick={() => navigate('/contact')}
              className="bg-white text-emerald-600 font-bold py-3 px-8 rounded-xl hover:bg-slate-100 transition-colors"
            >
              Get a Consultation
            </button>
            <button 
              onClick={() => navigate('/projects')}
              className="bg-emerald-700 text-white font-bold py-3 px-8 rounded-xl hover:bg-emerald-800 transition-colors border border-emerald-500"
            >
              View Past Projects
            </button>
          </div>
        </div>
      </section>
      <BackToTop />
    </div>
  );
};

export default AboutUs;