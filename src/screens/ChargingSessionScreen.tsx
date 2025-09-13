import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Zap, Battery, Clock, DollarSign, Square, Play } from 'lucide-react';
import { motion } from 'framer-motion';

const ChargingSessionScreen: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const station = location.state?.station;
  const slot = location.state?.slot;
  
  const [isCharging, setIsCharging] = useState(false);
  const [batteryLevel, setBatteryLevel] = useState(45);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [currentCost, setCurrentCost] = useState(0);
  const [estimatedTimeRemaining, setEstimatedTimeRemaining] = useState(35);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isCharging) {
      interval = setInterval(() => {
        setTimeElapsed(prev => prev + 1);
        setBatteryLevel(prev => Math.min(100, prev + 0.5));
        setCurrentCost(prev => prev + (station?.pricePerHour || 12) / 3600);
        setEstimatedTimeRemaining(prev => Math.max(0, prev - 1));
      }, 1000);
    }
    
    return () => clearInterval(interval);
  }, [isCharging, station?.pricePerHour]);

  const formatTime = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStartStop = () => {
    if (isCharging) {
      setIsCharging(false);
      // Navigate to payment after stopping
      setTimeout(() => {
        navigate('/payment', {
          state: {
            station,
            slot,
            sessionData: {
              timeElapsed,
              batteryLevel,
              totalCost: currentCost,
              energyDelivered: (batteryLevel - 45) * 0.8 // Approximate kWh
            }
          }
        });
      }, 1000);
    } else {
      setIsCharging(true);
    }
  };

  if (!station || !slot) {
    return (
      <div className="flex-1 bg-gray-50 flex items-center justify-center">
        <p className="text-gray-600">No session data available</p>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-6 shadow-sm">
        <div className="flex items-center mb-4">
          <button
            onClick={() => navigate(-1)}
            className="mr-4 p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft size={24} className="text-gray-700" />
          </button>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Charging Session</h1>
            <p className="text-gray-600 text-sm">{station.name} - Slot #{slot.number}</p>
          </div>
        </div>
        
        {/* Status Indicator */}
        <div className={`flex items-center justify-center py-3 px-4 rounded-xl ${
          isCharging ? 'bg-green-100' : 'bg-gray-100'
        }`}>
          <div className={`w-3 h-3 rounded-full mr-2 ${
            isCharging ? 'bg-green-500 animate-pulse' : 'bg-gray-400'
          }`} />
          <span className={`font-medium ${
            isCharging ? 'text-green-700' : 'text-gray-700'
          }`}>
            {isCharging ? 'Charging in Progress' : 'Ready to Start'}
          </span>
        </div>
      </div>

      {/* Battery Level Display */}
      <div className="px-6 py-6">
        <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100 mb-6">
          <div className="text-center mb-6">
            <Battery 
              size={80} 
              className={`mx-auto mb-4 ${
                batteryLevel > 20 ? 'text-green-500' : 'text-red-500'
              }`}
            />
            <h2 className="text-4xl font-bold text-gray-900 mb-2">{batteryLevel.toFixed(0)}%</h2>
            <p className="text-gray-600">Current Battery Level</p>
          </div>
          
          {/* Battery Progress Bar */}
          <div className="relative">
            <div className="w-full h-6 bg-gray-200 rounded-full overflow-hidden">
              <motion.div
                className={`h-full rounded-full ${
                  batteryLevel > 20 ? 'bg-green-500' : 'bg-red-500'
                }`}
                style={{ width: `${batteryLevel}%` }}
                initial={{ width: '45%' }}
                animate={{ width: `${batteryLevel}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
            <p className="text-center text-sm text-gray-600 mt-2">
              Target: 80% • Estimated: {estimatedTimeRemaining} min remaining
            </p>
          </div>
        </div>

        {/* Session Stats */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100">
            <div className="flex items-center mb-2">
              <Clock className="w-5 h-5 text-blue-600 mr-2" />
              <span className="text-gray-600 text-sm">Time Elapsed</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{formatTime(timeElapsed)}</p>
          </div>
          
          <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100">
            <div className="flex items-center mb-2">
              <DollarSign className="w-5 h-5 text-green-600 mr-2" />
              <span className="text-gray-600 text-sm">Current Cost</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">${currentCost.toFixed(2)}</p>
          </div>
        </div>

        {/* Additional Info */}
        <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100 mb-6">
          <h3 className="font-bold text-gray-900 mb-3">Session Details</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Charging Type:</span>
              <span className="font-medium">{slot.chargingType === 'fast' ? 'DC Fast Charging' : 'AC Standard'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Connector:</span>
              <span className="font-medium">{slot.connector}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Rate:</span>
              <span className="font-medium">${station.pricePerHour.toFixed(2)}/hour</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Energy Delivered:</span>
              <span className="font-medium">{((batteryLevel - 45) * 0.8).toFixed(1)} kWh</span>
            </div>
          </div>
        </div>

        {/* Control Button */}
        <motion.button
          onClick={handleStartStop}
          whileTap={{ scale: 0.98 }}
          className={`w-full py-4 rounded-2xl font-bold text-lg transition-colors flex items-center justify-center ${
            isCharging
              ? 'bg-red-600 text-white hover:bg-red-700'
              : 'bg-green-600 text-white hover:bg-green-700'
          }`}
        >
          {isCharging ? (
            <>
              <Square size={24} className="mr-2" />
              Stop Charging
            </>
          ) : (
            <>
              <Play size={24} className="mr-2" />
              Start Charging
            </>
          )}
        </motion.button>

        {isCharging && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-gray-600 text-sm mt-4"
          >
            Charging will automatically stop at 80% or you can stop manually anytime
          </motion.p>
        )}
      </div>
    </div>
  );
};

export default ChargingSessionScreen;
