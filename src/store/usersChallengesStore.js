const LOCAL_STORAGE_KEY = "users_challenges_data";
let usersChallenges = {};
let listeners = [];

export const usersChallengesStore = {
  subscribe(listener) {
    listeners = [...listeners, listener];
    return () => {
      listeners = listeners.filter((l) => l !== listener);
    };
  },
  getSnapshot() {
    return usersChallenges;
  },
  handlers: {
    join(userId) {

    }
  },
};

function emitChange() {
  for (let listener of listeners) {
    listener();
  }
}

function syncUsersChallenges() {
  usersChallenges = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY));
  emitChange();
}

function initializeUsersChallenges() {
  if (!localStorage.getItem(LOCAL_STORAGE_KEY)) {
    localStorage.setItem(LOCAL_STORAGE_KEY, "{}");
  }

  syncUsersChallenges();

  window.addEventListener("storage", (event) => {
    if (event.key !== LOCAL_STORAGE_KEY) return;
    syncUsersChallenges();
  });
}

initializeUsersChallenges();
