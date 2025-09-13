import { Settings, CreditCard, HelpCircle, Shield, MapPin, QrCode, Clock, Battery } from 'lucide-react';

export const QUICK_ACTIONS = [
  {
    id: 'find-station',
    title: 'Find Stations',
    description: 'Locate nearby charging points',
    icon: MapPin,
    color: 'bg-blue-600',
    path: '/map'
  },
  {
    id: 'scan-qr',
    title: 'Scan QR Code',
    description: 'Start charging instantly',
    icon: QrCode,
    color: 'bg-green-600',
    path: '/qr-scanner'
  },
  {
    id: 'charging-history',
    title: 'Charging History',
    description: 'View past sessions',
    icon: Clock,
    color: 'bg-purple-600',
    path: '/history'
  },
  {
    id: 'current-session',
    title: 'Current Session',
    description: 'Manage active charging',
    icon: Battery,
    color: 'bg-orange-600',
    path: '/charging-session'
  }
];

export const PROFILE_MENU_ITEMS = [
  {
    icon: Settings,
    title: 'Settings',
    subtitle: 'App preferences and notifications',
    path: '/settings'
  },
  {
    icon: CreditCard,
    title: 'Payment Methods',
    subtitle: 'Manage your payment options',
    path: '#'
  },
  {
    icon: HelpCircle,
    title: 'Help & Support',
    subtitle: 'Get help and contact support',
    path: '#'
  },
  {
    icon: Shield,
    title: 'Privacy & Security',
    subtitle: 'Manage your privacy settings',
    path: '#'
  }
];
