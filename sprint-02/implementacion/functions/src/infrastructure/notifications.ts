import { getMessaging, type Message } from 'firebase-admin/messaging';
import type { NotificationSender } from '../application/ports.js';
export const firebaseNotifications: NotificationSender = { send: message => getMessaging().send(message as Message) };
