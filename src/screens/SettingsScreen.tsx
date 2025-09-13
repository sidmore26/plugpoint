import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Bell, Moon, MapPin, Smartphone, Volume2, Wifi } from 'lucide-react';
import { motion } from 'framer-motion';

const SettingsScreen: React.FC = () => {
  const navigate = useNavigate();
  const [settings, setSettings] = useState({
    notifications: true,
    darkMode: false,
    locationServices: true,
    soundEffects: true,
    autoConnect: false,
    wifiOnly: false
  });

  const toggleSetting = (key: keyof typeof settings) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const settingsSections = [
    {
      title: 'Notifications',
      items: [
        {
          key: 'notifications' as keyof typeof settings,
          icon: Bell,
          title: 'Push Notifications',
          subtitle: 'Receive alerts about charging status'
        }
      ]
    },
    {
      title: 'Appearance',
      items: [
        {
          key: 'darkMode' as keyof typeof settings,
          icon: Moon,
          title: 'Dark Mode',
          subtitle: 'Use dark theme for better night viewing'
        }
      ]
    },
    {
      title: 'Location & Connectivity',
      items: [
        {
          key: 'locationServices' as keyof typeof settings,
          icon: MapPin,
          title: 'Location Services',
          subtitle: 'Allow app to access your location'
        },
        {
          key: 'autoConnect' as keyof typeof settings,
          icon: Smartphone,
          title: 'Auto-Connect',
          subtitle: 'Automatically connect to saved stations'
        },
        {
          key: 'wifiOnly' as keyof typeof settings,
          icon: Wifi,
          title: 'WiFi Only Updates',
          subtitle: 'Download updates only on WiFi'
        }
      ]
    },
    {
      title: 'Audio',
      items: [
        {
          key: 'soundEffects' as keyof typeof settings,
          icon: Volume2,
          title: 'Sound Effects',
          subtitle: 'Play sounds for interactions'
        }
      ]
    }
  ];

  return (
    <div className="flex-1 bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-6 shadow-sm">
        <div className="flex items-center">
          <button
            onClick={() => navigate(-1)}
            className="mr-4 p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft size={24} className="text-gray-700" />
          </button>
          <h1 className="text-xl font-bold text-gray-900">Settings</h1>
        </div>
      </div>

      {/* Settings Sections */}
      <div className="px-6 py-4 space-y-6">
        {settingsSections.map((section, sectionIndex) => (
          <motion.div
            key={section.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: sectionIndex * 0.1 }}
            className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden"
          >
            <div className="px-4 py-3 bg-gray-50 border-b border-gray-100">
              <h2 className="font-semibold text-gray-900">{section.title}</h2>
            </div>
            
            <div className="divide-y divide-gray-100">
              {section.items.map((item, itemIndex) => (
                <div key={item.key} className="px-4 py-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center flex-1">
                      <div className="bg-gray-100 p-2 rounded-lg mr-3">
                        <item.icon className="w-5 h-5 text-gray-700" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900">{item.title}</h3>
                        <p className="text-gray-600 text-sm">{item.subtitle}</p>
                      </div>
                    </div>
                    
                    {/* Toggle Switch */}
                    <motion.button
                      onClick={() => toggleSetting(item.key)}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        settings[item.key] ? 'bg-blue-600' : 'bg-gray-300'
                      }`}
                      whileTap={{ scale: 0.95 }}
                    >
                      <motion.div
                        className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform"
                        animate={{
                          translateX: settings[item.key] ? '24px' : '4px'
                        }}
                      />
                    </motion.button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}

        {/* Additional Options */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl shadow-lg border border-gray-100"
        >
          <div className="px-4 py-3 bg-gray-50 border-b border-gray-100">
            <h2 className="font-semibold text-gray-900">About</h2>
          </div>
          
          <div className="px-4 py-4 space-y-4">
            <div className="flex justify-between">
              <span className="text-gray-600">App Version</span>
              <span className="font-medium text-gray-900">1.0.0</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Build Number</span>
              <span className="font-medium text-gray-900">2024.01.15</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Privacy Policy</span>
              <button className="text-blue-600 font-medium">View</button>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Terms of Service</span>
              <button className="text-blue-600 font-medium">View</button>
            </div>
          </div>
        </motion.div>

        {/* Reset Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="w-full bg-red-50 border border-red-200 text-red-600 py-4 rounded-2xl font-semibold hover:bg-red-100 transition-colors"
        >
          Reset All Settings
        </motion.button>
      </div>
    </div>
  );
};

export default SettingsScreen;
