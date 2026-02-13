import {
  deleteTravelerNotificationDemo,
  listTravelerNotificationsDemo,
  markAllTravelerNotificationsReadDemo,
  markTravelerNotificationReadDemo,
} from './demoDataStore';

export const TRAVELER_NOTIFICATIONS_UPDATED_EVENT = 'traveler-notifications-updated';

const emitUpdated = () => {
  if (typeof window === 'undefined') {
    return;
  }

  window.dispatchEvent(new Event(TRAVELER_NOTIFICATIONS_UPDATED_EVENT));
};

export const getTravelerNotifications = async (token) => {
  if (!token) {
    return [];
  }

  return listTravelerNotificationsDemo();
};

export const markTravelerNotificationRead = async (token, notificationId) => {
  if (!token) {
    throw new Error('Unable to mark notification as read.');
  }

  const updated = markTravelerNotificationReadDemo(notificationId);
  emitUpdated();
  return updated;
};

export const markAllTravelerNotificationsRead = async (token) => {
  if (!token) {
    throw new Error('Unable to mark all notifications as read.');
  }

  const updated = markAllTravelerNotificationsReadDemo();
  emitUpdated();
  return updated;
};

export const deleteTravelerNotification = async (token, notificationId) => {
  if (!token) {
    throw new Error('Unable to delete notification.');
  }

  deleteTravelerNotificationDemo(notificationId);
  emitUpdated();
};
