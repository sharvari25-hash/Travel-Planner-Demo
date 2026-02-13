import { getTravelerDashboardDemo } from './demoDataStore';

export const getTravelerDashboard = async (token) => {
  if (!token) {
    throw new Error('Unable to load traveler dashboard.');
  }

  return getTravelerDashboardDemo();
};
