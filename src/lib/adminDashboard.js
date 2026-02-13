import { getAdminDashboardOverviewDemo } from './demoDataStore';

export const getAdminDashboardOverview = async (token) => {
  if (!token) {
    throw new Error('Unable to load admin dashboard overview.');
  }

  return getAdminDashboardOverviewDemo();
};
