import {
  deleteAdminContactMessageDemo,
  listAdminContactMessagesDemo,
  markAdminContactMessageReadDemo,
  markAllAdminContactMessagesReadDemo,
  submitContactMessageDemo,
} from './demoDataStore';

export const CONTACT_MESSAGES_UPDATED_EVENT = 'contact-messages-updated';

const emitContactMessagesUpdated = () => {
  if (typeof window === 'undefined') {
    return;
  }

  window.dispatchEvent(new Event(CONTACT_MESSAGES_UPDATED_EVENT));
};

const normalizeContactMessages = (payload) => (Array.isArray(payload) ? payload : []);

export const submitContactMessage = async ({ fullName, email, subject, message }) => {
  const response = submitContactMessageDemo({
    fullName,
    email,
    subject,
    message,
  });
  emitContactMessagesUpdated();
  return response;
};

export const getAdminContactMessages = async (token) => {
  if (!token) {
    throw new Error('Unable to load contact messages.');
  }
  return normalizeContactMessages(listAdminContactMessagesDemo());
};

export const markAdminContactMessageRead = async (token, messageId) => {
  if (!token) {
    throw new Error('Unable to mark contact message as read.');
  }
  const payload = markAdminContactMessageReadDemo(messageId);
  emitContactMessagesUpdated();
  return payload;
};

export const markAllAdminContactMessagesRead = async (token) => {
  if (!token) {
    throw new Error('Unable to mark all contact messages as read.');
  }
  const payload = markAllAdminContactMessagesReadDemo();
  emitContactMessagesUpdated();
  return normalizeContactMessages(payload);
};

export const deleteAdminContactMessage = async (token, messageId) => {
  if (!token) {
    throw new Error('Unable to delete contact message.');
  }
  deleteAdminContactMessageDemo(messageId);
  emitContactMessagesUpdated();
};
