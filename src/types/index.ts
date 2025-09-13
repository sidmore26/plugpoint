export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
}

export interface ChargingStation {
  id: string;
  name: string;
  address: string;
  distance: number;
  availableSlots: number;
  totalSlots: number;
  rating: number;
  pricePerHour: number;
  fastCharging: boolean;
}

export interface Slot {
  id: string;
  number: number;
  isAvailable: boolean;
  chargingType: 'fast' | 'standard';
  connector: string;
  estimatedTime: number;
}

export interface ChargingSession {
  id: string;
  date: string;
  stationName: string;
  stationAddress: string;
  duration: number; // in minutes
  energyDelivered: number; // in kWh
  cost: number;
  status: 'completed' | 'interrupted';
  slotNumber: number;
}
