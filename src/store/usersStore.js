import { DEFAULT_USERS } from "./constants";

const LOCAL_STORAGE_KEY = "users_data";
let users = [];
let listeners = [];

export const usersStore = {
  subscribe(listener) {
    listeners = [...listeners, listener];
    return () => {
      listeners = listeners.filter((l) => l !== listener);
    };
  },
  getSnapshot() {
    return users;
  },
  handlers: {
    increasePoints(userId, points) {
      const user = users.find((user) => user.id === userId)
      user.points += points;
      users = [...users];

      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(users));
      emitChange();
    }
  }
};

function emitChange() {
  for (let listener of listeners) {
    listener();
  }
}

function syncUsers() {
  users = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY));
  emitChange();
}

function initializeUsers() {
  if (!localStorage.getItem(LOCAL_STORAGE_KEY)) {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(DEFAULT_USERS));
  }

  syncUsers();

  window.addEventListener("storage", (event) => {
    if (event.key === LOCAL_STORAGE_KEY) {
      syncUsers();
    }
  });
}

initializeUsers();
