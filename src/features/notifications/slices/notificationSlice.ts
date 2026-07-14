import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface NotificationMessage {
  id: string;
  title: string;
  body: string;
  read: boolean;
  createdAt: string;
}

interface NotificationState {
  messages: NotificationMessage[];
  unread: number;
}

const initialState: NotificationState = {
  messages: [],
  unread: 0
};

const notificationSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    addNotification: (state, action: PayloadAction<NotificationMessage>) => {
      state.messages.unshift(action.payload);
      state.unread += 1;
    },
    markAsRead: (state, action: PayloadAction<string>) => {
      const message = state.messages.find((m) => m.id === action.payload);
      if (message && !message.read) {
        message.read = true;
        state.unread = Math.max(0, state.unread - 1);
      }
    },
    clearAll: (state) => {
      state.messages = [];
      state.unread = 0;
    }
  }
});

export const { addNotification, markAsRead, clearAll } = notificationSlice.actions;
export default notificationSlice.reducer;
