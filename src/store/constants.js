export const DEFAULT_CHALLENGES = [
  {
    id: 24243,
    name: "Couch to 5k",
    dueDate: "2024-12-31",
    description: "Get ruinning in just 4 weeks",
    thumbnail: "thumbnails/challenges/5k.jpg",
    statsByUser: {},
    targets: [
      { label: "Miles Run", id: "milesRun", unit: "ml", target: 10, caloriesPerUnit: 100 },
      { label: "Pull Ups", id: "pullUps", unit: "reps", target: 15, caloriesPerUnit: 10 },
    ],
    dificulty: "Beginner",
  }
];

export const DEFAULT_USERS = [
  {
    id: 1,
    name: "Walter",
    avatar: "avatars/walter.webp",
    points: 0
  },
  {
    id: 2,
    name: "Jesse",
    avatar: "avatars/jesse.webp",
    points: 0
  },
  {
    id: 3,
    name: "Saul",
    avatar: "avatars/saul.png",
    points: 0
  },
];

