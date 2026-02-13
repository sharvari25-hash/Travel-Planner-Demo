import { getTravelerTripDetailsDemo, listTravelerTripsDemo } from './demoDataStore';

export const getMyTrips = async (token) => {
  if (!token) {
    throw new Error('Unable to load trips.');
  }
  return listTravelerTripsDemo();
};

export const getMyTripDetails = async (token, tripId) => {
  if (!token) {
    throw new Error('Unable to load trip details.');
  }
  return getTravelerTripDetailsDemo(tripId);
};
