export const DEFAULT_CHALLENGES = [
  {
    id: 24243,
    name: "Couch to 5k",
    dueDate: "10 Days",
    description: "Get running in just 4 weeks",
    thumbnail: "thumbnails/challenges/5k.jpg",
    statsByUser: {},
    targets: [
      { label: "Miles Run", id: "milesRun", unit: "ml", target: 10, caloriesPerUnit: 100 },
      { label: "Pull Ups", id: "pullUps", unit: "reps", target: 15, caloriesPerUnit: 10 },
    ],
    difficulty: "Beginner",
  },
  {
    id: 24244,
    name: "Core Strength",
    dueDate: "30 Days",
    description: "Build a rock-solid core with daily exercises",
    thumbnail: "thumbnails/challenges/core.avif",
    statsByUser: {},
    targets: [
      { label: "Planks", id: "planks", unit: "min", target: 30, caloriesPerUnit: 5 },
      { label: "Sit-ups", id: "sitUps", unit: "reps", target: 500, caloriesPerUnit: 3 },
      { label: "Russian Twists", id: "russianTwists", unit: "reps", target: 300, caloriesPerUnit: 4 },
    ],
    difficulty: "Intermediate",
  },
  {
    id: 24245,
    name: "Marathon Prep",
    dueDate: "90 Days",
    description: "Train for your first marathon with our comprehensive plan",
    thumbnail: "thumbnails/challenges/marathon.png",
    statsByUser: {},
    targets: [
      { label: "Miles Run", id: "milesRun", unit: "ml", target: 250, caloriesPerUnit: 100 },
      { label: "Long Runs", id: "longRuns", unit: "runs", target: 12, caloriesPerUnit: 500 },
      { label: "Cycling", id: "cycling", unit: "ml", target: 100, caloriesPerUnit: 50 },
    ],
    difficulty: "Advanced",
  },
  {
    id: 24246,
    name: "Yoga Flexibility",
    dueDate: "21 Days",
    description: "Improve your flexibility and mindfulness",
    thumbnail: "thumbnails/challenges/yoga.webp",
    statsByUser: {},
    targets: [
      { label: "Yoga Sessions", id: "yogaSessions", unit: "sessions", target: 21, caloriesPerUnit: 150 },
      { label: "Minutes Practiced", id: "minutesPracticed", unit: "min", target: 420, caloriesPerUnit: 5 },
    ],
    difficulty: "Beginner",
  },
  {
    id: 24247,
    name: "Upper Body Blast",
    dueDate: "14 Days",
    description: "Transform your upper body strength in 2 weeks",
    thumbnail: "thumbnails/challenges/upper.webp",
    statsByUser: {},
    targets: [
      { label: "Push-ups", id: "pushUps", unit: "reps", target: 200, caloriesPerUnit: 5 },
      { label: "Pull-ups", id: "pullUps", unit: "reps", target: 50, caloriesPerUnit: 10 },
      { label: "Dips", id: "dips", unit: "reps", target: 100, caloriesPerUnit: 8 },
      { label: "Bicep Curls", id: "bicepCurls", unit: "reps", target: 150, caloriesPerUnit: 4 },
    ],
    difficulty: "Intermediate",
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
  {
    id: 4,
    name: "Skyler",
    avatar: "avatars/skyler.webp",
    points: 0
  },
  {
    id: 5,
    name: "Hank",
    avatar: "avatars/hank.jpg",
    points: 0
  },
  {
    id: 6,
    name: "Mike",
    avatar: "avatars/mike.webp",
    points: 0
  },
];

