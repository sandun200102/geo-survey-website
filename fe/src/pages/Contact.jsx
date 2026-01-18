import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, ChevronRight, AlertCircle, ExternalLink } from 'lucide-react';
import NavBar from '../components/NavBar';
import { useAuthStore } from '../store/authStore';

export default function Contact() {
  const { sendContactEmail } = useAuthStore();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    projectType: '',
    message: '',
    urgency: 'normal'
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (error) setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    
    try {
      await sendContactEmail(
        formData.name, formData.email, formData.phone, 
        formData.company, formData.projectType, formData.message
      );
      setIsSubmitting(false);
      setIsSubmitted(true);
      
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          name: '', email: '', phone: '', company: '',
          projectType: '', message: '', urgency: 'normal'
        });
      }, 5000);
    } catch (err) {
      setIsSubmitting(false);
      setError("We encountered an issue sending your request. Please try again.");
    }
  };

  const projectTypes = [
    'Land Surveying', 'Topographic Survey', 'Boundary Survey',
    'Construction Layout', 'ALTA/NSPS Survey', 'Subdivision Survey',
    'Elevation Certificate', 'Other'
  ];

  return (
    <div className="min-h-screen bg-white selection:bg-blue-100">
      <NavBar />

      {/* Hero Section */}
      <div className="relative py-14 border-b border-slate-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest text-blue-700 uppercase bg-blue-50 rounded-full">
            Connect with Experts
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-6">
            Contact Our <span className="text-green-700">Surveying Team</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Ready to start your next project? Get in touch with our engineering 
            specialists for technical consultations and precise site assessments.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 pb-24 relative z-10">
        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Sidebar: Info & Map */}
          <div className="lg:col-span-1 space-y-8">
            {/* Contact Information Card */}
            <div className="bg-blue-50 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-200 p-8">
              <h2 className="text-xl font-bold text-slate-900 mb-8 pb-4 border-b border-slate-100">Office Details</h2>
              <div className="space-y-8">
                <InfoBlock 
                  icon={<MapPin className="w-5 h-5" />} 
                  title="HQ Location"
                  content={<>University of Peradeniya, <br/>Peradeniya, Kandy</>}
                />
                <InfoBlock 
                  icon={<Phone className="w-5 h-5" />} 
                  title="Direct Line"
                  content="078 699 2914"
                />
                <InfoBlock 
                  icon={<Mail className="w-5 h-5" />} 
                  title="Email"
                  content="geosurveyweb@.com"
                />
              </div>
            </div>

            {/* Map Integration */}
            <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-200 overflow-hidden">
              <div className="p-4 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Office Location</span>
                <a 
                  href="https://maps.google.com" 
                  target="_blank" 
                  rel="noreferrer"
                  className="text-blue-600 hover:text-blue-800 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
              <div className="h-64 bg-slate-100 w-full relative">
                {/* Embedded Google Map */}
                <iframe
                  title="Office Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3957.6019557434193!2d80.59218687588667!3d7.285994914104278!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae368d400000001%3A0x673c683ee302c347!2sUniversity%20of%20Peradeniya!5e0!3m2!1sen!2slk!4v1700000000000!5m2!1sen!2slk"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>

          {/* Form Card */}
          <div className="lg:col-span-2">
            <div className="bg-green-100 rounded-2xl shadow-2xl shadow-slate-200/60 border border-slate-200 p-8 md:p-10">
              {isSubmitted ? (
                <div className="text-center py-24">
                  <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-10 h-10 text-green-600" />
                  </div>
                  <h3 className="text-3xl font-bold text-slate-900 mb-3">Request Sent</h3>
                  <p className="text-slate-600 text-lg">Thank you for your inquiry. A project manager will review your technical requirements and contact you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="text-2xl font-bold text-slate-900">Project Inquiry Form</h2>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">* Required</span>
                  </div>

                  {error && (
                    <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-100 text-red-700 rounded-xl text-sm">
                      <AlertCircle className="w-5 h-5 flex-shrink-0" />
                      {error}
                    </div>
                  )}

                  <div className="grid md:grid-cols-2 gap-6">
                    <InputField label="Full Name *" name="name" value={formData.name} onChange={handleInputChange} placeholder="John Smith" required />
                    <InputField label="Email Address *" name="email" type="email" value={formData.email} onChange={handleInputChange} placeholder="jsmith@company.com" required />
                    <InputField label="Phone Number" name="phone" value={formData.phone} onChange={handleInputChange} placeholder="+94 7X XXX XXXX" />
                    <InputField label="Company Name" name="company" value={formData.company} onChange={handleInputChange} placeholder="BuildCorp Ltd." />
                    
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-bold text-slate-700">Service Category *</label>
                      <select
                        name="projectType"
                        value={formData.projectType}
                        onChange={handleInputChange}
                        required
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-slate-900 focus:ring-2 focus:ring-blue-600 outline-none transition-all cursor-pointer appearance-none"
                      >
                        <option value="">Select a service</option>
                        {projectTypes.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-bold text-slate-700">Urgency</label>
                      <select
                        name="urgency"
                        value={formData.urgency}
                        onChange={handleInputChange}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-slate-900 focus:ring-2 focus:ring-blue-600 outline-none transition-all cursor-pointer appearance-none"
                      >
                        <option value="normal">Standard Timeline</option>
                        <option value="urgent">Urgent</option>
                        <option value="immediate">Immediate Attention</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-bold text-slate-700">Project Details *</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={5}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-slate-900 focus:ring-2 focus:ring-blue-600 outline-none transition-all placeholder:text-slate-400"
                      placeholder="Please include project site details, requirements, and deadlines..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-slate-900 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-3 disabled:bg-slate-300 shadow-lg shadow-slate-200 group"
                  >
                    {isSubmitting ? (
                      <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                        <span>Submit Project Proposal</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Sub-components
function InfoBlock({ icon, title, content }) {
  return (
    <div className="flex items-start gap-4">
      <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center text-blue-700 flex-shrink-0">
        {icon}
      </div>
      <div>
        <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">{title}</h4>
        <div className="text-slate-800 font-semibold leading-relaxed text-sm">{content}</div>
      </div>
    </div>
  );
}

function InputField({ label, ...props }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-bold text-slate-700">{label}</label>
      <input
        {...props}
        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-slate-900 focus:ring-2 focus:ring-blue-600 outline-none transition-all placeholder:text-slate-400 hover:border-slate-400"
      />
    </div>
  );
}