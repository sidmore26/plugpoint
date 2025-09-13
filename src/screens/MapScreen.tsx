import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Filter, Search, Zap, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { mockStations } from '../lib/mock-data';
import { ChargingStation } from '../types';

const StationCard = ({ station, index }: { station: ChargingStation, index: number }) => {
  const navigate = useNavigate();
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ scale: 1.02, y: -4, boxShadow: '0px 15px 25px rgba(0,0,0,0.08)' }}
      className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100 cursor-pointer"
      onClick={() => station.availableSlots > 0 && navigate('/slot-selection', { state: { station } })}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 pr-4">
          <h3 className="font-bold text-gray-900 text-lg">{station.name}</h3>
          <p className="text-gray-600 text-sm mt-1">{station.address}</p>
          <div className="flex items-center mt-2">
            <MapPin size={14} className="text-gray-400 mr-1" />
            <span className="text-gray-600 text-sm">{station.distance} km away</span>
          </div>
        </div>
        <div className="flex items-center bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">
          <Star size={14} className="text-yellow-500 mr-1" />
          <span className="font-medium text-sm">{station.rating}</span>
        </div>
      </div>

      <div className="flex items-center justify-between mb-4">
        <div className="flex space-x-4">
          <div className="flex items-center">
            <div className={`w-3 h-3 rounded-full mr-2 ${station.availableSlots > 0 ? 'bg-green-500' : 'bg-red-500'}`} />
            <span className="text-sm font-medium">{station.availableSlots}/{station.totalSlots} available</span>
          </div>
          {station.fastCharging && (
            <div className="flex items-center text-sm text-gray-600 bg-gray-100 px-2 py-1 rounded-md">
              <Zap size={14} className="text-yellow-500 mr-1" />
              Fast
            </div>
          )}
        </div>
        <div className="text-right">
          <p className="text-lg font-bold text-gray-900">${station.pricePerHour.toFixed(2)}</p>
          <p className="text-sm text-gray-600">per hour</p>
        </div>
      </div>

      <motion.button
        disabled={station.availableSlots === 0}
        whileHover={{ scale: station.availableSlots > 0 ? 1.02 : 1 }}
        whileTap={{ scale: station.availableSlots > 0 ? 0.98 : 1 }}
        className={`w-full py-3 rounded-xl font-semibold transition-colors ${station.availableSlots > 0 ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-200 text-gray-500 cursor-not-allowed'}`}
      >
        {station.availableSlots > 0 ? 'Select Slot' : 'No Slots Available'}
      </motion.button>
    </motion.div>
  );
};


const MapScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');

  const filters = [
    { id: 'all', label: 'All' },
    { id: 'available', label: 'Available' },
    { id: 'fast', label: 'Fast Charging' },
    { id: 'nearby', label: 'Nearby' }
  ];

  const filteredStations = useMemo(() => mockStations.filter(station => {
    if (selectedFilter === 'available' && station.availableSlots === 0) return false;
    if (selectedFilter === 'fast' && !station.fastCharging) return false;
    if (selectedFilter === 'nearby' && station.distance > 2) return false;
    if (searchQuery && !station.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  }), [searchQuery, selectedFilter]);

  return (
    <div className="pb-24">
      {/* Header */}
      <header className="bg-white px-6 pt-12 pb-4 shadow-sm sticky top-0 z-10">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Find Stations</h1>
        <div className="relative mb-4">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for stations..."
            className="w-full pl-12 pr-4 py-3 bg-gray-100 rounded-xl border-2 border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
          />
        </div>
        <div className="flex space-x-2 overflow-x-auto pb-2 -mx-6 px-6">
          {filters.map((filter) => (
            <motion.button
              key={filter.id}
              onClick={() => setSelectedFilter(filter.id)}
              whileTap={{ scale: 0.95 }}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${selectedFilter === filter.id ? 'bg-blue-600 text-white shadow-md' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              {filter.label}
            </motion.button>
          ))}
        </div>
      </header>

      {/* Map Placeholder */}
      <div className="mx-6 my-4 h-48 bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl flex items-center justify-center border-2 border-dashed border-blue-300 shadow-inner">
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
          <MapPin className="w-12 h-12 text-blue-600 mx-auto mb-2" />
          <p className="text-blue-700 font-medium">Interactive Map Coming Soon</p>
          <p className="text-blue-600 text-sm">View stations on map</p>
        </motion.div>
      </div>

      {/* Station List */}
      <main className="px-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900">
            {filteredStations.length} Stations Found
          </h2>
          <button className="flex items-center text-blue-600 font-medium hover:text-blue-800">
            <Filter size={16} className="mr-1" />
            Sort
          </button>
        </div>

        <div className="space-y-4">
          {filteredStations.map((station, index) => (
            <StationCard key={station.id} station={station} index={index} />
          ))}
        </div>
      </main>
    </div>
  );
};

export default MapScreen;
