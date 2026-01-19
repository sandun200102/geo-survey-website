import PostCard from '../components/PostCard';
import NavBar from '../components/NavBar';
import React, { useEffect, useState } from 'react';
import equipmentStore from '../store/equipStore.jsx';
import GetOneImage from '../components/GetOneImage.jsx';
import { useAuthStore } from '../store/authStore.jsx';
import toast, { Toaster } from "react-hot-toast"; // Added Toaster import
import useBookingStore from '../store/bookingStore';
import BackToTop from '../components/BackToTop.jsx';

function Equipments() {
  const { createBooking } = useBookingStore();
  const [equipment, setEquipment] = useState([]);
  const [selectedEquipment, setSelectedEquipment] = useState(null);
  const [modalType, setModalType] = useState(null); // 'details' or 'hire'
  const { user, isAuthenticated, sendBookingEmail, updateUserBookingStatus } = useAuthStore();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    startDate: '',
    endDate: '',
    notes: ''
  });

  useEffect(() => {
    equipmentStore.fetchEquipment().then((data) => {
      setEquipment(data);
    });
  }, []);

  const handleViewMore = (item) => {
    setSelectedEquipment(item);
    setModalType('details');
  };

  const handleHire = (item) => {
    if (!isAuthenticated) {
      toast.error("You must be logged in to hire equipment");
      return;
    }
    setSelectedEquipment(item);
    setModalType('hire');
  };

  const closeModal = () => {
    setSelectedEquipment(null);
    setModalType(null);
    setFormData({
      name: '',
      email: '',
      phone: '',
      startDate: '',
      endDate: '',
      notes: ''
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const newBooking = {
        equipmentname: selectedEquipment.name,
        equipmentId: selectedEquipment._id,
        userId: user._id,
        userName: formData.name,
        userEmail: formData.email,
        phone: formData.phone,
        startDate: formData.startDate,
        endDate: formData.endDate,
        amount: selectedEquipment.value
      };

      await createBooking(newBooking);
      await updateUserBookingStatus(user._id, true);
      await equipmentStore.updateEquipment(selectedEquipment._id, { status: 'pending' });

      await sendBookingEmail(
        formData.name,
        formData.email,
        formData.phone,
        formData.startDate,
        formData.endDate,
        formData.notes,
        selectedEquipment._id,
        selectedEquipment.name
      );

      toast.success("Booking request submitted successfully!");
      closeModal();
    } catch (err) {
      console.error("Error during submit:", err);
      toast.error("Failed to process request");
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* 1. Global Toaster configuration for 20px top position */}
      <Toaster 
        containerStyle={{ top: 20 }} 
        toastOptions={{ duration: 4000 }}
      />
      
      <NavBar />
      
      <div className="grid grid-cols-1 md:grid-cols-1 gap-6 p-4">
        {equipment.map((item) => (
          <PostCard
            key={item._id}
            image={item.imageKey}
            title={item.name}
            description={item.description}
            onViewMore={() => handleViewMore(item)}
            onHire={() => handleHire(item)}
          />
        ))}
      </div>

      {/* Modal Overlay */}
      {selectedEquipment && (
        <div className="fixed inset-0 bg-black/20 backdrop-blur-md flex items-center justify-center z-50 p-4 top-16 ">
          <div className="bg-green-50 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl transform animate-in fade-in zoom-in duration-200">
            
            {/* Close Button */}
            <div className="flex justify-end p-4">
              <button
                onClick={closeModal}
                className="text-white hover:bg-red-500 transition-colors text-xl font-bold bg-red-400 h-8 w-8 rounded-full flex items-center justify-center"
              >
                ×
              </button>
            </div>

            <div className="p-8 pt-0">
              {/* 2. SIDE-BY-SIDE DETAILS LAYOUT */}
              {modalType === 'details' && (
                <div className="flex flex-col md:flex-row gap-10">
                  {/* Left Side: Image */}
                  <div className="w-full md:w-1/2 flex items-center justify-center bg-white rounded-2xl p-6 shadow-inner border border-green-100">
                    <GetOneImage imageKey={selectedEquipment.imageKey} />
                  </div>

                  {/* Right Side: Content */}
                  <div className="w-full md:w-1/2 space-y-6">
                    <div>
                      <h2 className="text-4xl font-extrabold text-gray-900 mb-2">
                        {selectedEquipment.name}
                      </h2>
                      {selectedEquipment.price && (
                        <p className="text-3xl font-bold text-green-600">${selectedEquipment.price} <span className="text-sm text-gray-500 font-normal">/ day</span></p>
                      )}
                    </div>

                    <div className="space-y-4">
                      <div>
                        <h3 className="text-sm uppercase tracking-widest font-bold text-gray-400">Description</h3>
                        <p className="text-gray-700 leading-relaxed mt-1">{selectedEquipment.description}</p>
                      </div>

                      {selectedEquipment.specifications && (
                        <div>
                          <h3 className="text-sm uppercase tracking-widest font-bold text-gray-400">Specifications</h3>
                          <p className="text-gray-600 bg-white/50 p-3 rounded-lg border border-green-100 mt-1">
                            {selectedEquipment.specifications}
                          </p>
                        </div>
                      )}
                    </div>

                    <button 
                      onClick={() => handleHire(selectedEquipment)}
                      className="w-full py-4 bg-green-500 hover:bg-green-600 text-white font-bold rounded-xl transition-all shadow-lg shadow-green-200"
                    >
                      Request Now
                    </button>
                  </div>
                </div>
              )}

              {/* Hire Form Layout (Vertical is usually better for forms) */}
              {modalType === 'hire' && (
                <div className="max-w-xl mx-auto">
                  <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
                    Hire {selectedEquipment.name}
                  </h2>
                  <form className="space-y-4" onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">Your Name</label>
                        <input
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full bg-white px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">Phone Number</label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full bg-white px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">Email</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-white px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                        required
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">Start Date</label>
                        <input
                          type="date"
                          value={formData.startDate}
                          onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                          className="w-full bg-white px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">End Date</label>
                        <input
                          type="date"
                          value={formData.endDate}
                          onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                          className="w-full bg-white px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">Additional Notes</label>
                      <textarea
                        rows="3"
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        className="w-full bg-white px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                        placeholder="Any special requirements..."
                      ></textarea>
                    </div>
                    <div className="flex justify-end space-x-3 pt-4">
                      <button
                        type="button"
                        onClick={closeModal}
                        className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-8 py-2 bg-green-500 text-white font-bold rounded-lg hover:bg-green-600 transition-all shadow-md"
                      >
                        Submit Request
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      <BackToTop />
    </div>
  );
}

export default Equipments;