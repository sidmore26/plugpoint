import React, { useState, useMemo } from 'react';
import { Calendar, Filter, Clock, Zap, DollarSign, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { mockHistory } from '../lib/mock-data';
import { ChargingSession } from '../types';

const SessionCard = ({ session, index }: { session: ChargingSession, index: number }) => {
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const formatTime = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h4 className="font-bold text-gray-900">{session.stationName}</h4>
          <div className="flex items-center mt-1">
            <MapPin size={14} className="text-gray-400 mr-1" />
            <p className="text-gray-600 text-sm">{session.stationAddress}</p>
          </div>
          <p className="text-gray-500 text-sm mt-1">
            Slot #{session.slotNumber} • {formatDate(session.date)} at {formatTime(session.date)}
          </p>
        </div>
        <div className={`px-3 py-1 rounded-full text-xs font-medium ${
          session.status === 'completed'
            ? 'bg-green-100 text-green-700'
            : 'bg-yellow-100 text-yellow-700'
        }`}>
          {session.status}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-4">
        <div className="text-center">
          <Clock size={16} className="text-gray-400 mx-auto mb-1" />
          <p className="font-bold text-gray-900">{Math.floor(session.duration / 60)}h {session.duration % 60}m</p>
        </div>
        <div className="text-center">
          <Zap size={16} className="text-gray-400 mx-auto mb-1" />
          <p className="font-bold text-gray-900">{session.energyDelivered.toFixed(1)} kWh</p>
        </div>
        <div className="text-center">
          <DollarSign size={16} className="text-gray-400 mx-auto mb-1" />
          <p className="font-bold text-gray-900">${session.cost.toFixed(2)}</p>
        </div>
      </div>

      <button className="w-full bg-gray-100 text-gray-700 py-2 rounded-xl font-medium hover:bg-gray-200 transition-colors">
        View Receipt
      </button>
    </motion.div>
  );
};

const HistoryScreen = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');

  const filters = [
    { id: 'all', label: 'All' },
    { id: 'completed', label: 'Completed' },
    { id: 'interrupted', label: 'Interrupted' },
    { id: 'this-month', label: 'This Month' }
  ];

  const filteredSessions = useMemo(() => mockHistory.filter(session => {
    if (selectedFilter === 'completed' && session.status !== 'completed') return false;
    if (selectedFilter === 'interrupted' && session.status !== 'interrupted') return false;
    if (selectedFilter === 'this-month') {
      const sessionDate = new Date(session.date);
      const now = new Date();
      return sessionDate.getMonth() === now.getMonth() && sessionDate.getFullYear() === now.getFullYear();
    }
    return true;
  }), [selectedFilter]);

  const totalStats = useMemo(() => ({
    sessions: mockHistory.filter(s => s.status === 'completed').length,
    totalEnergy: mockHistory.reduce((sum, s) => s.status === 'completed' ? sum + s.energyDelivered : sum, 0),
    totalCost: mockHistory.reduce((sum, s) => s.status === 'completed' ? sum + s.cost : sum, 0),
    totalTime: mockHistory.reduce((sum, s) => s.status === 'completed' ? sum + s.duration : sum, 0)
  }), []);

  return (
    <div className="pb-20">
      <header className="bg-white px-6 pt-12 pb-4 shadow-sm sticky top-0 z-10">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Charging History</h1>
        <div className="flex space-x-2 overflow-x-auto pb-2">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setSelectedFilter(filter.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                selectedFilter === filter.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </header>

      <main className="px-6 py-4">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-6 text-white mb-6">
          <h2 className="text-lg font-bold mb-4">Total Overview</h2>
          <div className="grid grid-cols-2 gap-4">
            <div><p className="text-blue-100 text-sm">Sessions</p><p className="text-2xl font-bold">{totalStats.sessions}</p></div>
            <div><p className="text-blue-100 text-sm">Energy</p><p className="text-2xl font-bold">{totalStats.totalEnergy.toFixed(1)} kWh</p></div>
            <div><p className="text-blue-100 text-sm">Total Cost</p><p className="text-2xl font-bold">${totalStats.totalCost.toFixed(2)}</p></div>
            <div><p className="text-blue-100 text-sm">Total Time</p><p className="text-2xl font-bold">{Math.floor(totalStats.totalTime / 60)}h {totalStats.totalTime % 60}m</p></div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-gray-900">{filteredSessions.length} Session{filteredSessions.length !== 1 ? 's' : ''}</h3>
            <button className="flex items-center text-blue-600 font-medium"><Filter size={16} className="mr-1" />Sort</button>
          </div>

          {filteredSessions.length > 0 ? filteredSessions.map((session, index) => (
            <SessionCard key={session.id} session={session} index={index} />
          )) : (
            <div className="text-center py-12">
              <Calendar size={48} className="text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No sessions found</h3>
              <p className="text-gray-600">Try adjusting your filters or start your first charging session.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default HistoryScreen;
