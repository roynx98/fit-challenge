import { DEFAULT_CHALLENGES, DEFAULT_USERS } from "./constants";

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
};

function emitChange() {
  for (let listener of listeners) {
    listener();
  }
}

function initializeUsers() {
  if (!localStorage.getItem(LOCAL_STORAGE_KEY)) {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(DEFAULT_USERS));
  }

  users = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY));
  emitChange();

  window.addEventListener("storage", (event) => {
    if (event.key === LOCAL_STORAGE_KEY) {
      emitChange();
    }
  });
}

initializeUsers();
