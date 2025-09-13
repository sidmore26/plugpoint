import { useNavigate } from 'react-router-dom';
import { Wifi } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { QUICK_ACTIONS } from '../constants';
import { mockHistory } from '../lib/mock-data';

const StatCard = ({ label, value, change, delay }: { label: string, value: string, change: string, delay: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    className="bg-white/20 backdrop-blur-sm rounded-xl p-4 border border-white/20"
  >
    <p className="text-blue-100 text-xs font-medium">{label}</p>
    <p className="text-white text-xl font-bold mt-1">{value}</p>
    <p className="text-green-300 text-xs mt-1">{change}</p>
  </motion.div>
);

const QuickActionButton = ({ title, description, icon: Icon, color, action, delay }: { title: string, description: string, icon: React.ElementType, color: string, action: () => void, delay: number }) => (
  <motion.button
    onClick={action}
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay }}
    whileHover={{ scale: 1.05, y: -5, boxShadow: '0px 10px 20px rgba(0,0,0,0.1)' }}
    whileTap={{ scale: 0.95 }}
    className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 text-left"
  >
    <div className={`${color} w-12 h-12 rounded-xl flex items-center justify-center mb-4 shadow-lg`}>
      <Icon className="w-6 h-6 text-white" />
    </div>
    <h3 className="font-semibold text-gray-900 mb-1">{title}</h3>
    <p className="text-gray-600 text-sm">{description}</p>
  </motion.button>
);

const RecentActivityItem = ({ icon: Icon, iconBg, title, subtitle, value, isPositive }: { icon: React.ElementType, iconBg: string, title: string, subtitle: string, value: string, isPositive: boolean }) => (
  <motion.div
    whileHover={{ backgroundColor: '#F9FAFB' }}
    className="flex items-center justify-between p-4 cursor-pointer"
  >
    <div className="flex items-center">
      <div className={`${iconBg} p-2 rounded-xl mr-3`}>
        <Icon className={`w-5 h-5 ${isPositive ? 'text-green-600' : 'text-blue-600'}`} />
      </div>
      <div>
        <p className="font-medium text-gray-900">{title}</p>
        <p className="text-gray-600 text-sm">{subtitle}</p>
      </div>
    </div>
    <p className={`font-semibold ${isPositive ? 'text-green-600' : 'text-gray-500'}`}>{value}</p>
  </motion.div>
);

const HomeScreen = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const recentActivities = mockHistory.slice(0, 2);

  const stats = [
    { label: 'Total Sessions', value: '24', change: '+12%' },
    { label: 'Hours Charged', value: '48.5', change: '+8%' },
    { label: 'Money Saved', value: '$127', change: '+15%' }
  ];

  return (
    <div className="pb-24">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 pt-12 pb-8 rounded-b-3xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-white text-2xl font-bold">Welcome back!</h1>
            <p className="text-blue-100 mt-1">Hi {user?.name || 'User'}</p>
          </div>
          <div className="bg-white/20 p-3 rounded-full">
            <Wifi className="w-6 h-6 text-white" />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {stats.map((stat, index) => (
            <StatCard key={stat.label} {...stat} delay={index * 0.1} />
          ))}
        </div>
      </header>

      {/* Quick Actions */}
      <section className="px-6 py-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 gap-4">
          {QUICK_ACTIONS.map((action, index) => (
            <QuickActionButton
              key={action.id}
              {...action}
              action={() => navigate(action.path)}
              delay={index * 0.1 + 0.2}
            />
          ))}
        </div>
      </section>

      {/* Recent Activity */}
      <section className="px-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Activity</h2>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-2xl shadow-md border border-gray-100 divide-y divide-gray-100"
        >
          {recentActivities.map(activity => (
             <RecentActivityItem
                key={activity.id}
                icon={QUICK_ACTIONS[2].icon}
                iconBg={activity.status === 'completed' ? 'bg-green-100' : 'bg-yellow-100'}
                title={activity.status === 'completed' ? 'Charging Complete' : 'Session Interrupted'}
                subtitle={`${activity.stationName} • ${new Date(activity.date).toLocaleDateString()}`}
                value={`$${activity.cost.toFixed(2)}`}
                isPositive={activity.status === 'completed'}
             />
          ))}
        </motion.div>
      </section>
    </div>
  );
};

export default HomeScreen;
