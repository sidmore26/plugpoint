import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Camera, QrCode, Flashlight, RotateCcw } from 'lucide-react';
import { motion } from 'framer-motion';

const QRScannerScreen: React.FC = () => {
  const navigate = useNavigate();
  const [isFlashOn, setIsFlashOn] = useState(false);
  const [isScanning, setIsScanning] = useState(true);

  const handleScanSuccess = () => {
    // Simulate successful QR scan
    setIsScanning(false);
    setTimeout(() => {
      navigate('/slot-selection', {
        state: {
          station: {
            id: 'qr-station',
            name: 'Quick Charge Station',
            address: 'Scanned via QR Code',
            distance: 0.1,
            availableSlots: 4,
            totalSlots: 6,
            rating: 4.7,
            pricePerHour: 11.00,
            fastCharging: true
          }
        }
      });
    }, 1500);
  };

  return (
    <div className="flex-1 bg-black relative">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-10 bg-gradient-to-b from-black to-transparent px-6 pt-12 pb-6">
        <div className="flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="p-2 bg-white bg-opacity-20 rounded-lg"
          >
            <ArrowLeft size={24} className="text-white" />
          </button>
          <h1 className="text-white text-lg font-semibold">Scan QR Code</h1>
          <button
            onClick={() => setIsFlashOn(!isFlashOn)}
            className={`p-2 rounded-lg ${
              isFlashOn ? 'bg-yellow-500' : 'bg-white bg-opacity-20'
            }`}
          >
            <Flashlight size={24} className="text-white" />
          </button>
        </div>
      </div>

      {/* Camera Placeholder */}
      <div className="flex-1 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
        {isScanning ? (
          <div className="relative">
            {/* Scanning Frame */}
            <div className="w-64 h-64 border-4 border-white border-opacity-50 rounded-2xl relative">
              {/* Corner animations */}
              <div className="absolute top-0 left-0 w-8 h-8">
                <div className="w-full h-1 bg-blue-500"></div>
                <div className="w-1 h-full bg-blue-500"></div>
              </div>
              <div className="absolute top-0 right-0 w-8 h-8">
                <div className="w-full h-1 bg-blue-500"></div>
                <div className="w-1 h-full bg-blue-500 ml-auto"></div>
              </div>
              <div className="absolute bottom-0 left-0 w-8 h-8">
                <div className="w-1 h-full bg-blue-500"></div>
                <div className="w-full h-1 bg-blue-500 mt-auto"></div>
              </div>
              <div className="absolute bottom-0 right-0 w-8 h-8">
                <div className="w-1 h-full bg-blue-500 ml-auto"></div>
                <div className="w-full h-1 bg-blue-500 mt-auto"></div>
              </div>

              {/* Scanning line */}
              <motion.div
                className="absolute left-0 right-0 h-0.5 bg-blue-500"
                animate={{
                  y: [0, 256, 0]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />

              {/* Center camera icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <Camera size={48} className="text-white opacity-50" />
              </div>
            </div>
          </div>
        ) : (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center"
          >
            <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <QrCode size={40} className="text-white" />
            </div>
            <h2 className="text-white text-xl font-bold mb-2">QR Code Detected!</h2>
            <p className="text-gray-300">Connecting to charging station...</p>
          </motion.div>
        )}
      </div>

      {/* Bottom Instructions */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent px-6 pt-6 pb-8">
        <div className="text-center mb-6">
          <p className="text-white text-lg font-medium mb-2">
            {isScanning ? 'Point camera at QR code' : 'QR Code Scanned!'}
          </p>
          <p className="text-gray-300 text-sm">
            {isScanning 
              ? 'Position the QR code within the frame to start charging'
              : 'Redirecting to station...'}
          </p>
        </div>

        {isScanning && (
          <div className="flex justify-center space-x-4">
            <motion.button
              onClick={handleScanSuccess}
              whileTap={{ scale: 0.95 }}
              className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold flex items-center"
            >
              <QrCode size={20} className="mr-2" />
              Simulate Scan
            </motion.button>
            
            <motion.button
              whileTap={{ scale: 0.95 }}
              className="bg-white bg-opacity-20 text-white px-6 py-3 rounded-xl font-semibold flex items-center"
            >
              <RotateCcw size={20} className="mr-2" />
              Flip Camera
            </motion.button>
          </div>
        )}
      </div>

      {/* Flash overlay */}
      {isFlashOn && (
        <div className="absolute inset-0 bg-white opacity-10 pointer-events-none" />
      )}
    </div>
  );
};

export default QRScannerScreen;
