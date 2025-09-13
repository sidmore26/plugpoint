import { useLocation, useNavigate } from 'react-router-dom';
import { Home, Map, History, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const TabBar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const tabs = [
    { path: '/home', icon: Home, label: 'Home' },
    { path: '/map', icon: Map, label: 'Map' },
    { path: '/history', icon: History, label: 'History' },
    { path: '/profile', icon: User, label: 'Profile' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-lg border-t border-gray-200/80 safe-area-pb">
      <div className="flex justify-around items-center max-w-md mx-auto h-16">
        {tabs.map(({ path, icon: Icon, label }) => {
          const isActive = location.pathname === path;
          
          return (
            <motion.button
              key={path}
              onClick={() => navigate(path)}
              className="relative flex flex-col items-center justify-center w-16 h-16 rounded-lg transition-colors text-gray-500 hover:text-primary"
              whileTap={{ scale: 0.9 }}
              whileHover={{ scale: 1.1 }}
            >
              <Icon size={24} className={`transition-colors ${isActive ? 'text-primary' : ''}`} />
              <span className={`text-xs mt-1 transition-colors ${isActive ? 'text-primary font-semibold' : 'font-medium'}`}>
                {label}
              </span>
              
              <AnimatePresence>
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-1 w-1.5 h-1.5 bg-primary rounded-full"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  />
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

export default TabBar;
