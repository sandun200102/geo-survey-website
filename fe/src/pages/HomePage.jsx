import React, { useState, useEffect } from 'react';
import { ArrowRight, Play, MapPin, Users, FileText, ChevronDown, Calendar, Compass, Mail, Phone, Clock, Facebook, Twitter, Linkedin, Instagram, Github } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import NavBar from '../components/NavBar';
import { motion } from 'framer-motion';
import VideoBanner from '../components/Video';
import { Link } from 'react-router-dom';
import SideAdSlider from '../components/SideAdSlider';
import BackgroundLogo from '../components/BackgroundLogo';
import CompactServiceList from '../components/CompactServiceList';
import MobileAdSlider from '../components/MobileAdSlider';
import BackToTop from '../components/BackToTop';

export default function GeologicalSurveyHomePage() {
  const [isMobile, setIsMobile] = useState(false);
  const countryCode = "94"; // Updated to match your footer phone number (+94)
  const localNumber = "786992914"; 
  const fullNumber = countryCode + localNumber;
  const message = encodeURIComponent("Hello! I'm interested in seeing a demo of GeoSurvey Pro.");
  const whatsappUrl = `https://wa.me/${fullNumber}?text=${message}`;

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <NavBar />

      <BackgroundLogo imageName='eeee.png' desktopLeft='-8%' desktopTop='10%' mobileLeft='-5%' mobileTop='2%' mobileRotation='' desktopRotation='0deg'/>
      <MobileAdSlider /> 
      <SideAdSlider />

      {/* Hero Section - Changed min-h-screen to py-20 for better spacing control */}
      <section className="relative pt-2 pb-20 md:pt-20 md:pb-50 flex items-center justify-center px-4 bg-cover bg-center bg-no-repeat" 
        style={{ backgroundImage: `url('/images/yy.jpg')` }}>
        
        <div className="relative text-center max-w-5xl mx-auto z-10">
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-emerald-500 via-emerald-900 to-teal-800 bg-clip-text text-transparent">
              Geological Survey
            </span>
          </h1>
          
          <p className="text-lg md:text-xl lg:text-2xl text-blue-800 mb-8 max-w-3xl mx-auto leading-relaxed">
            Streamline your geological surveys with our comprehensive platform. Manage equipment bookings, track projects, and generate reports all in one place.
          </p>
          
          {/* Fixed mb-100 to mb-8 to remove massive white space */}
          <div className="flex flex-col xs:flex-row gap-4 justify-center items-center mb-8">
            <Link to="/aboutus">
            <button className="group bg-blue-400 hover:bg-blue-500 text-white px-25 py-4 rounded-full font-semibold text-lg transition-all duration-300 shadow-xl hover:shadow-emerald-500/25 transform hover:scale-105 flex items-center">
              <span>About US</span>
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            </Link>
            
            <a 
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center bg-[#25D366] text-white px-8 py-4 mt- rounded-full border border-white/20 hover:bg-[#128C7E] transition-all duration-300 shadow-xl transform hover:scale-105"
            >
              <FaWhatsapp className="mr-2 w-6 h-6" />
              <span>Connect With whatsapp</span>
            </a>
           <div className="mt-6 flex">
  <p className="px-6 py-3 rounded-2xl bg-white/30 backdrop-blur-md border border-white/20 text-sm text-blue-900/80 italic font-medium shadow-sm">
    <span className="flex items-center gap-2">
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
      </span>
      Need a custom quote? Our survey experts are online now.
    </span>
  </p>
</div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce hidden xs:block">
          <ChevronDown className="w-6 h-6 text-emerald-900/60" />
        </div>
      </section>

      {/* Service List - Tightened spacing */}
      <div className="relative z-20 -mt-10">
        <CompactServiceList />
      </div>
      
      {/* Video Section - Balanced padding */}
      <section className="py-12 md:py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <VideoBanner />
        </div>
      </section>

      {/* Quick Actions Section
      <section className="py-16 px-4 bg-slate-800">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Quick Actions</h2>
            <p className="text-white/70">Get started with the most common survey management tasks</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <ActionCard Icon={Calendar} title="Book Equipment" desc="Reserve geological instruments for your next survey" color="emerald" />
            <ActionCard Icon={MapPin} title="View Projects" desc="Monitor active surveys and project progress" color="blue" />
            <ActionCard Icon={FileText} title="Generate Reports" desc="Create professional geological survey reports" color="teal" />
            <ActionCard Icon={Users} title="Manage Team" desc="Coordinate field teams and assign tasks" color="cyan" />
          </div>
        </div>
      </section> */}

      {/* CTA Section */}
      <section className="py-5 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-blue-950 mb-6">
            Ready to Modernize Your Surveys?
          </h2>
          <p className="text-lg text-slate-600 mb-10">
            Join geological teams worldwide who trust GeoSurvey Pro for their field operations.
          </p>
          <Link to="/contact">
            <button className="bg-gradient-to-r from-emerald-500 to-blue-600 text-white px-10 py-4 rounded-full font-bold text-lg hover:shadow-2xl transition-all transform hover:-translate-y-1">
              Schedule a Private Demo
            </button>
          </Link>
        </div>
      </section>

     {/* Footer */}
      <footer className="bg-slate-800 text-white pt-16 pb-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-12">
            
            {/* Left Side: Brand and Description (Spans 2 columns on large screens) */}
            <div className="lg:col-span-2">
              <div className="flex items-center mb-6">
                <Compass className="w-8 h-8 text-emerald-400 mr-2" />
                <span className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
                  GeoSurvey Pro
                </span>
              </div>
              <p className="text-slate-400 mb-8 max-w-md">
                The leading geological survey management platform trusted by professionals worldwide. Streamline your field operations with our comprehensive suite of tools.
              </p>
              <div className="flex space-x-4">
                <SocialIcon Icon={Facebook} />
                <SocialIcon Icon={Twitter} />
                <SocialIcon Icon={Linkedin} />
                <SocialIcon Icon={Instagram} />
              </div>
            </div>

            {/* Right Side: Contact Info */}
            <div className="text-left md:text-right">
              <h3 className="font-bold text-lg mb-6">Contact</h3>
              <ul className="space-y-4 text-slate-400">
                {/* Email Row */}
                <li className="flex items-center justify-start md:justify-end">
                  <span className="mr-3 order-2 md:order-1">support@geosurvey.pro</span>
                  <Mail className="w-5 h-5 text-emerald-400 order-1 md:order-2" />
                </li>

                {/* Phone Row */}
                <li className="flex items-center justify-start md:justify-end">
                  <span className="mr-3 order-2 md:order-1">+94 786992914</span>
                  <Phone className="w-5 h-5 text-emerald-400 order-1 md:order-2" />
                </li>

                {/* Support Row */}
                <li className="flex items-center justify-start md:justify-end">
                  <span className="mr-3 order-2 md:order-1">24/7 Field Support</span>
                  <Clock className="w-5 h-5 text-emerald-400 order-1 md:order-2" />
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-slate-500 text-sm">
            <p>© 2026 GeoSurvey Pro. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
      <BackToTop />
    </div>
  );
}

// Helper Components for cleaner code
const ActionCard = ({ Icon, title, desc, color }) => (
  <div className="group p-8 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all duration-300 cursor-pointer">
    <Icon className={`w-10 h-10 mb-4 text-${color}-400 group-hover:scale-110 transition-transform`} />
    <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
    <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
  </div>
);

const SocialIcon = ({ Icon }) => (
  <a href="#" className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center hover:bg-emerald-500 hover:border-emerald-500 transition-all group">
    <Icon className="w-5 h-5 text-slate-400 group-hover:text-white" />
  </a>
);