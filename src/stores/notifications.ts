import { Color } from '@material-ui/lab';
import { nanoid } from 'nanoid';
import { create } from 'zustand';

export type Notification = {
  id: string;
  messages?: string[] | JSX.Element[];
  severity: Color;
  errors?: Error[];
  title?: string;
  time?: number;
  icon?: JSX.Element;
};

type Error = {
  code: string;
  message: string;
  path: string[];
};

type NotificationsStore = {
  notifications: Notification[];
  addNotification: (
    notification: Omit<Notification, 'id'>
  ) => void;
  dismissNotification: (id: string) => void;
  dismissAllNotifications: () => void;
};

export const useNotificationStore =
  create<NotificationsStore>((set) => ({
    notifications: [],
    addNotification: (notification) =>
      set((state) => ({
        notifications: [
          ...state.notifications,
          { id: nanoid(), ...notification },
        ],
      })),
    dismissNotification: (id) =>
      set((state) => ({
        notifications: state.notifications.filter(
          (notification) => notification.id !== id
        ),
      })),
    dismissAllNotifications: () =>
      set((state) => ({
        notifications: [],
      })),
  }));
