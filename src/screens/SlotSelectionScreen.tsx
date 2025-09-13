import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Zap, Clock, Wifi, Shield } from 'lucide-react';
import { motion } from 'framer-motion';
import { mockSlots } from '../lib/mock-data';
import { Slot } from '../types';

const SlotSelectionScreen: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const station = location.state?.station;
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  const slots: Slot[] = mockSlots;
  const selectedSlotInfo = slots.find(slot => slot.id === selectedSlot);

  const handleReserveSlot = () => {
    if (selectedSlot && selectedSlotInfo) {
      navigate('/charging-session', { 
        state: { 
          station, 
          slot: selectedSlotInfo 
        } 
      });
    }
  };

  if (!station) {
    return (
      <div className="flex-1 bg-gray-50 flex items-center justify-center p-4 text-center">
        <div>
          <h2 className="text-xl font-bold mb-2">Oops!</h2>
          <p className="text-gray-600 mb-4">No station was selected. Please go back to the map and choose a station.</p>
          <button onClick={() => navigate('/map')} className="bg-blue-600 text-white px-4 py-2 rounded-lg">Go to Map</button>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-20">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-6 shadow-sm sticky top-0 z-10">
        <div className="flex items-center mb-4">
          <button
            onClick={() => navigate(-1)}
            className="mr-4 p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft size={24} className="text-gray-700" />
          </button>
          <div>
            <h1 className="text-xl font-bold text-gray-900">{station.name}</h1>
            <p className="text-gray-600 text-sm">{station.address}</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-6 py-4">
        <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100 mb-6">
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center"><div className="bg-blue-100 p-3 rounded-xl mx-auto w-fit mb-2"><Zap className="w-6 h-6 text-blue-600" /></div><p className="text-sm text-gray-600">Fast Charging</p><p className="font-bold text-gray-900">Available</p></div>
            <div className="text-center"><div className="bg-green-100 p-3 rounded-xl mx-auto w-fit mb-2"><Wifi className="w-6 h-6 text-green-600" /></div><p className="text-sm text-gray-600">Free WiFi</p><p className="font-bold text-gray-900">Included</p></div>
            <div className="text-center"><div className="bg-purple-100 p-3 rounded-xl mx-auto w-fit mb-2"><Shield className="w-6 h-6 text-purple-600" /></div><p className="text-sm text-gray-600">Security</p><p className="font-bold text-gray-900">24/7</p></div>
          </div>
        </div>

        <h2 className="text-lg font-bold text-gray-900 mb-4">Select Charging Slot</h2>
        
        <div className="grid grid-cols-2 gap-4 mb-6">
          {slots.map((slot) => (
            <motion.button
              key={slot.id}
              onClick={() => slot.isAvailable && setSelectedSlot(slot.id)}
              disabled={!slot.isAvailable}
              whileTap={{ scale: slot.isAvailable ? 0.95 : 1 }}
              className={`p-4 rounded-2xl border-2 transition-all text-left ${
                selectedSlot === slot.id
                  ? 'border-blue-600 bg-blue-50'
                  : slot.isAvailable
                  ? 'border-gray-200 bg-white hover:border-gray-300'
                  : 'border-gray-200 bg-gray-100 cursor-not-allowed'
              }`}
            >
              <div className="flex items-center justify-between mb-3"><span className="font-bold text-lg">#{slot.number}</span><div className={`w-3 h-3 rounded-full ${slot.isAvailable ? 'bg-green-500' : 'bg-red-500'}`} /></div>
              <div className="flex items-center mb-2">{slot.chargingType === 'fast' ? <Zap size={16} className="text-yellow-500 mr-2" /> : <div className="w-4 h-4 bg-gray-400 rounded mr-2" />}<span className="text-sm font-medium capitalize">{slot.chargingType}</span></div>
              <p className="text-sm text-gray-600 mb-1">{slot.connector} Connector</p>
              {slot.isAvailable ? <div className="flex items-center"><Clock size={14} className="text-gray-400 mr-1" /><span className="text-sm text-gray-600">~{slot.estimatedTime} min</span></div> : <p className="text-sm text-red-600 font-medium">In Use</p>}
            </motion.button>
          ))}
        </div>

        {selectedSlotInfo && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-blue-50 rounded-2xl p-4 mb-6 border border-blue-200">
            <h3 className="font-bold text-gray-900 mb-2">Selected Slot #{selectedSlotInfo.number}</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div><p className="text-gray-600">Type:</p><p className="font-medium capitalize">{selectedSlotInfo.chargingType}</p></div>
              <div><p className="text-gray-600">Est. Time:</p><p className="font-medium">~{selectedSlotInfo.estimatedTime} min</p></div>
              <div><p className="text-gray-600">Connector:</p><p className="font-medium">{selectedSlotInfo.connector}</p></div>
              <div><p className="text-gray-600">Rate:</p><p className="font-medium">${station.pricePerHour.toFixed(2)}/hr</p></div>
            </div>
          </motion.div>
        )}

        <motion.button onClick={handleReserveSlot} disabled={!selectedSlot} whileTap={{ scale: selectedSlot ? 0.98 : 1 }} className={`w-full py-4 rounded-2xl font-bold text-lg transition-colors ${selectedSlot ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-200 text-gray-500 cursor-not-allowed'}`}>
          {selectedSlot ? 'Reserve & Start' : 'Select a Slot'}
        </motion.button>
      </div>
    </div>
  );
};

export default SlotSelectionScreen;
