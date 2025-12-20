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
      const challengeExists = challengeIndex !== -1;
      if (!challengeExists) return;

      const challenge = challenges[challengeIndex];
      const challengeAlreadyJoined = !!challenge.statsByUser[userId];

      if (challengeAlreadyJoined) return;

      challenge.statsByUser[userId] = challenge.targets.reduce(
        (acc, target) => {
          acc[target.id] = 0;
          return acc;
        },
        {}
      );

      challenges = [...challenges];
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(challenges));
      emitChange();
    },
    logActivity(challengeId, userId, newStats) {
      const challengeIndex = challenges.findIndex((c) => c.id === challengeId);
      const challengeExists = challengeIndex !== -1;
      let totalAdded = 0;
      if (!challengeExists) return totalAdded;

      const challenge = challenges[challengeIndex];

      for (const target of challenge.targets) {
        if (newStats[target.id] > target.target) {
          newStats[target.id] = target.target;
        }
        totalAdded += newStats[target.id] - challenge.statsByUser[userId][target.id];
      }

      challenge.statsByUser[userId] = newStats;
      challenges = [...challenges];
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(challenges));
      emitChange();

      return totalAdded;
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
