import React, { useState, useEffect } from 'react';
import { Camera, Mail, Phone, Calendar, BadgeCheck, Save, User, Briefcase, Activity, Shield ,Lock, Link, ArrowLeft, Loader} from 'lucide-react';
import NavBar from '../components/NavBar';
import { useAuthStore } from '../store/authStore';
import Avatar from '../components/Avtar';
import axios from 'axios';
import ForgotPassword from '../components/ForgotPassword';
import { motion } from "framer-motion";
import Input from "../components/Input";

const API_URL = import.meta.env.MODE === "development" 
  ? import.meta.env.VITE_API_URL_DEV 
  : import.meta.env.VITE_API_URL_PROD;
axios.defaults.withCredentials = true;

export default function UserProfile() {
  const { user, logout, setAuthUser } = useAuthStore();
  const [activeTab, setActiveTab] = useState('profile');
  const [message, setMessage] = useState('');

  // Form fields
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [primaryEmail, setPrimaryEmail] = useState('');
  const [secondaryEmail, setSecondaryEmail] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [secondaryContactNumber, setSecondaryContactNumber] = useState('');
  const [address, setAddress] = useState('');
  const [bio, setBio] = useState('');
  

  useEffect(() => {
    if (user) {
      setFirstName(user.firstName || '');
      setLastName(user.lastName || '');
      setPrimaryEmail(user.email || '');
      setSecondaryEmail(user.secondaryEmail || '');
      setContactNumber(user.contactNumber || '');
      setSecondaryContactNumber(user.secondaryContactNumber || '');
      setAddress(user.address || '');
      setBio(user.bio || '');
    }
  }, [user]);

  const handleProfileSave = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.put(`${API_URL}/update/${user._id}`, {
        firstName,
        lastName,
        email: primaryEmail,
        secondaryEmail,
        contactNumber,
        secondaryContactNumber,
        address,
        bio,
      });
      setAuthUser(res.data.updatedUser);
      setMessage('Profile updated successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      console.error(err);
      setMessage('Update failed!');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  

  return (
    <div className="min-h-screen bg-transparent">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <div className="bg-green-200 backdrop-blur-sm rounded-xl p-8 border border-slate-100 mb-8">
          <div className="flex flex-col md:flex-row items-start md:items-center space-y-6 md:space-y-0 md:space-x-8">
            <div className="relative group">
              <Avatar fname={firstName} lname={lastName} size={128} />
              <button className="absolute inset-0 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Camera className="w-8 h-8 text-black" />
              </button>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-4 mb-4">
                <h1 className="text-3xl font-bold bg-gradient-to-r from-black to-gray-800 bg-clip-text text-transparent">
                  {firstName} {lastName}
                </h1>
              </div>
              <div className="flex flex-wrap gap-4 text-sm text-gray-700">
                <div className="flex items-center"><Mail className="w-4 h-4 mr-2" />{primaryEmail}</div>
                <div className="flex items-center"><Phone className="w-4 h-4 mr-2" />{contactNumber}</div>
                <div className="flex items-center"><Calendar className="w-4 h-4 mr-2" />Joined </div>
                <div className="flex items-center"><BadgeCheck className="w-4 h-4 mr-2" /></div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6 text-center">
              <div><p className="text-2xl font-bold text-gray-700">47</p><p className="text-gray-500 text-sm">Total Bookings</p></div>
              <div><p className="text-2xl font-bold text-gray-700">156</p><p className="text-gray-500 text-sm">Total Days</p></div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-green-200 backdrop-blur-sm rounded-xl border border-slate-100 mb-8">
          <div className="flex space-x-0 overflow-x-auto">
            {[
              { id: 'profile', label: 'Profile Details', icon: User },
              { id: 'security', label: 'Security', icon: Shield }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center px-6 py-4 text-sm font-medium transition-all duration-300 border-b-2 ${
                  activeTab === tab.id
                    ? 'text-black border-slate-100 bg-white'
                    : 'text-black border-transparent hover:text-white hover:bg-green-200'
                }`}
              >
                <tab.icon className="w-4 h-4 mr-2" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="bg-green-100 backdrop-blur-sm rounded-xl p-8 border border-slate-100">
          {activeTab === 'profile' && (
            <form onSubmit={handleProfileSave} className="space-y-8">
              <h2 className="text-2xl font-bold text-black">Profile Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Left Column */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-gray-900 text-sm mb-2">First Name</label>
                    <input
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-gray-900"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-900 text-sm mb-2">Primary Email</label>
                    <input
                      type="email"
                      value={primaryEmail}
                      onChange={(e) => setPrimaryEmail(e.target.value)}
                      className="w-full bg-white border border-white/20 rounded-lg px-4 py-3 text-gray-900"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-900 text-sm mb-2">Primary Phone</label>
                    <input
                      type="text"
                      value={contactNumber}
                      onChange={(e) => setContactNumber(e.target.value)}
                      className="w-full bg-white border border-white/20 rounded-lg px-4 py-3 text-gray-900"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-900 text-sm mb-2">Address</label>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full bg-white border border-white/20 rounded-lg px-4 py-3 text-gray-900"
                    />
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-gray-900 text-sm mb-2">Last Name</label>
                    <input
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      className="w-full bg-white border border-white/20 rounded-lg px-4 py-3 text-gray-900"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-900 text-sm mb-2">Secondary Email</label>
                    <input
                      type="email"
                      value={secondaryEmail}
                      onChange={(e) => setSecondaryEmail(e.target.value)}
                      className="w-full bg-white border border-white/20 rounded-lg px-4 py-3 text-gray-900"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-900 text-sm mb-2">Secondary Phone</label>
                    <input
                      type="text"
                      value={secondaryContactNumber}
                      onChange={(e) => setSecondaryContactNumber(e.target.value)}
                      className="w-full bg-white border border-white/20 rounded-lg px-4 py-3 text-gray-900"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-900 text-sm mb-2">Bio</label>
                    <textarea
                      rows={4}
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      className="w-full bg-white border border-white/20 rounded-lg px-4 py-3 text-gray-900 resize-none"
                    />
                  </div>
                </div>
              </div>

              {message && <p className="text-sm text-black">{message}</p>}

              <button
                type="submit"
                className="flex items-center px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg transition"
              >
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </button>
            </form>
          )}
          {activeTab === 'security' && <div>

            
              <div className="flex items-center justify-center">
              <ForgotPassword />
              </div>
          </div>
          }
        </div>
      </div>
    </div>
  );
}
