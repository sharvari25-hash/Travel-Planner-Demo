import { getAdminRecommendationsDemo } from './demoDataStore';

export const getAdminRecommendations = async (token) => {
  if (!token) {
    throw new Error('Unable to load recommendations.');
  }

  return getAdminRecommendationsDemo();
};
