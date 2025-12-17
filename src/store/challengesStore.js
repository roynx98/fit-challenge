import { DEFAULT_CHALLENGES } from "./constants";

const LOCAL_STORAGE_KEY = "challenges_data";
let challenges = [];
let listeners = [];

export const challengesStore = {
  subscribe(listener) {
    listeners = [...listeners, listener];
    return () => {
      listeners = listeners.filter((l) => l !== listener);
    };
  },
  getSnapshot() {
    return challenges;
  },
  handlers: {
    joinChallenge(challengeId, userId) {
      const challengeIndex = challenges.findIndex((c) => c.id === challengeId);
      if (challengeIndex === -1) return;

      const challenge = challenges[challengeIndex];
      if (!challenge.joinedUsers.includes(userId)) {
        challenge.joinedUsers.push(userId);
        challenge.joinedUsers = [...challenge.joinedUsers];

        challenges[challengeIndex] = challenge;
        challenges = [...challenges];
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(challenges));
        emitChange();
      }
    },
  },
};

function emitChange() {
  for (let listener of listeners) {
    listener();
  }
}

function syncChallenges() {
  challenges = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY));
  emitChange();
}

function initializeChallenges() {
  if (!localStorage.getItem(LOCAL_STORAGE_KEY)) {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(DEFAULT_CHALLENGES));
  }

  syncChallenges();

  window.addEventListener("storage", (event) => {
    if (event.key !== LOCAL_STORAGE_KEY) return;
    syncChallenges();
  });
}

initializeChallenges();
