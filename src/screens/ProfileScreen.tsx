import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Edit, Camera, ChevronRight, Save, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { PROFILE_MENU_ITEMS } from '../constants';

const ProfileMenuItem = ({ icon: Icon, title, subtitle, action, delay }: { icon: React.ElementType, title: string, subtitle: string, action: () => void, delay: number }) => (
  <motion.button
    onClick={action}
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay }}
    whileHover={{ scale: 1.03, x: 5, boxShadow: '0px 10px 20px rgba(0,0,0,0.05)' }}
    whileTap={{ scale: 0.98 }}
    className="w-full bg-white rounded-2xl p-4 shadow-md border border-gray-100"
  >
    <div className="flex items-center">
      <div className="bg-gray-100 p-3 rounded-xl mr-4">
        <Icon className="w-6 h-6 text-gray-700" />
      </div>
      <div className="flex-1 text-left">
        <h3 className="font-semibold text-gray-900">{title}</h3>
        <p className="text-gray-600 text-sm">{subtitle}</p>
      </div>
      <ChevronRight className="w-5 h-5 text-gray-400" />
    </div>
  </motion.button>
);

const ProfileScreen = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(user?.name || '');

  const handleLogout = async () => {
    await logout();
    navigate('/login', { replace: true });
  };

  const handleSaveProfile = () => {
    if (user) user.name = editedName; // Simulate update
    setIsEditing(false);
  };

  const stats = [
    { label: 'Total Sessions', value: '24' },
    { label: 'Energy Charged', value: '145.2 kWh' },
    { label: 'Money Saved', value: '$127' },
    { label: 'CO₂ Avoided', value: '68 kg' }
  ];

  return (
    <div className="pb-24">
      <header className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 pt-12 pb-24 rounded-b-3xl">
        <div className="text-center relative">
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="relative mb-4 inline-block">
            <img src={user?.avatarUrl} alt="User Avatar" className="w-24 h-24 rounded-full object-cover mx-auto border-4 border-white/30 shadow-lg" />
            <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} className="absolute bottom-0 right-0 bg-white rounded-full p-2 shadow-lg">
              <Camera className="w-4 h-4 text-gray-700" />
            </motion.button>
          </motion.div>

          {isEditing ? (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-4">
              <input type="text" value={editedName} onChange={(e) => setEditedName(e.target.value)} className="bg-white/20 text-white text-xl font-bold text-center rounded-lg px-4 py-2 placeholder-blue-200 border-2 border-white/30 focus:border-white focus:outline-none" placeholder="Your name" />
              <div className="flex justify-center space-x-2 mt-3">
                <motion.button onClick={handleSaveProfile} whileTap={{ scale: 0.95 }} className="bg-white text-blue-600 px-3 py-2 rounded-lg font-medium text-sm flex items-center"><Save size={16} className="mr-1" /> Save</motion.button>
                <motion.button onClick={() => setIsEditing(false)} whileTap={{ scale: 0.95 }} className="bg-white/20 text-white px-3 py-2 rounded-lg font-medium text-sm flex items-center"><X size={16} className="mr-1" /> Cancel</motion.button>
              </div>
            </motion.div>
          ) : (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-4">
              <div className="flex items-center justify-center">
                <h1 className="text-white text-2xl font-bold mr-2">{user?.name || 'User'}</h1>
                <motion.button onClick={() => setIsEditing(true)} whileTap={{ scale: 0.9 }} className="text-white p-1 opacity-80 hover:opacity-100"><Edit size={16} /></motion.button>
              </div>
              <p className="text-blue-100">{user?.email}</p>
            </motion.div>
          )}
        </div>
      </header>

      <main className="px-6 -mt-16">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white rounded-2xl shadow-lg border border-gray-100 p-4 grid grid-cols-2 gap-4 mb-6">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-lg font-bold text-gray-900">{stat.value}</p>
              <p className="text-sm text-gray-600">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        <div className="space-y-3">
          {PROFILE_MENU_ITEMS.map((item, index) => (
            <ProfileMenuItem key={item.title} {...item} action={() => item.path !== '#' && navigate(item.path)} delay={index * 0.05 + 0.2} />
          ))}
        </div>
      </main>

      <footer className="px-6 mt-6">
        <motion.button onClick={handleLogout} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full bg-red-50 border border-red-200 text-red-600 py-4 rounded-2xl font-semibold hover:bg-red-100 hover:border-red-300 transition-colors flex items-center justify-center">
          <LogOut className="w-5 h-5 mr-2" /> Sign Out
        </motion.button>
        <div className="text-center py-4">
          <p className="text-gray-500 text-sm">PlugPoint v1.0.0</p>
        </div>
      </footer>
    </div>
  );
};

export default ProfileScreen;
