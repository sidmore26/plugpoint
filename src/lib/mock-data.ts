import { faker } from './faker';
import type { ChargingStation, Slot, ChargingSession } from '../types';

export const generateChargingStations = (count: number): ChargingStation[] => {
  return Array.from({ length: count }, () => {
    const totalSlots = faker.number.int({ min: 4, max: 20 });
    const availableSlots = faker.number.int({ min: 0, max: totalSlots });
    return {
      id: faker.string.uuid(),
      name: `${faker.company.name()} Plaza`,
      address: faker.location.streetAddress(),
      distance: faker.number.float({ min: 0.2, max: 5, precision: 0.1 }),
      availableSlots,
      totalSlots,
      rating: faker.number.float({ min: 3.5, max: 5, precision: 0.1 }),
      pricePerHour: faker.number.float({ min: 8, max: 20, precision: 0.01 }),
      fastCharging: faker.datatype.boolean(),
    };
  });
};

export const generateSlots = (count: number): Slot[] => {
  return Array.from({ length: count }, (_, i) => ({
    id: faker.string.uuid(),
    number: i + 1,
    isAvailable: faker.datatype.boolean(0.7), // 70% chance of being available
    chargingType: faker.helpers.arrayElement(['fast', 'standard']),
    connector: faker.helpers.arrayElement(['Type-C', 'Type-A']),
    estimatedTime: faker.number.int({ min: 30, max: 120 }),
  }));
};

export const generateChargingHistory = (count: number): ChargingSession[] => {
  return Array.from({ length: count }, () => ({
    id: faker.string.uuid(),
    date: faker.date.recent({ days: 30 }).toISOString(),
    stationName: `${faker.company.name()} Station`,
    stationAddress: faker.location.streetAddress(),
    duration: faker.number.int({ min: 15, max: 180 }),
    energyDelivered: faker.number.float({ min: 5, max: 50, precision: 0.1 }),
    cost: faker.number.float({ min: 5, max: 40, precision: 0.01 }),
    status: faker.helpers.arrayElement(['completed', 'completed', 'interrupted']),
    slotNumber: faker.number.int({ min: 1, max: 10 }),
  }));
};

export const mockStations = generateChargingStations(10);
export const mockSlots = generateSlots(8);
export const mockHistory = generateChargingHistory(15);
