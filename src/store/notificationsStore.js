const LOCAL_STORAGE_KEY = "notifications_data";
let notifications = {};
let listeners = [];

export const notificationsStore = {
  subscribe(listener) {
    listeners = [...listeners, listener];
    return () => {
      listeners = listeners.filter((l) => l !== listener);
    };
  },
  getSnapshot() {
    return notifications;
  },
  handlers: {
    addNotification(from, to, content) {
      const newNotification = {
        id: Date.now() + Math.random(),
        from,
        to,
        content
      };
      
      if (!notifications[to]) {
        notifications[to] = [];
      }
      notifications = {
        ...notifications,
        [to]: [newNotification, ...notifications[to]]
      };
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(notifications));
      emitChange();
    },

    deleteNotificationsByUserId(userId) {
      const { [userId]: removed, ...rest } = notifications;
      notifications = rest;
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(notifications));
      emitChange();
    },
  }
};

function emitChange() {
  for (let listener of listeners) {
    listener();
  }
}

function syncNotifications() {
  const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
  notifications = stored ? JSON.parse(stored) : {};
  emitChange();
}

function initializeNotifications() {
  if (!localStorage.getItem(LOCAL_STORAGE_KEY)) {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify({}));
  }

  syncNotifications();

  window.addEventListener("storage", (event) => {
    if (event.key === LOCAL_STORAGE_KEY) {
      syncNotifications();
    }
  });
}

initializeNotifications();
