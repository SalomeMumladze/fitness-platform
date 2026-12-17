export const EXERCISE_MEDIA_CONFIG = {
  IMAGE: {
    WIDTH: 800,
    HEIGHT: 800,
    ASPECT_RATIO: 1,
    QUALITY: 0.9,
    MAX_SIZE: 10 * 1024 * 1024,
    ACCEPT: "image/jpeg,image/png,image/webp",
    TYPES: ["image/jpeg", "image/png", "image/webp"],
  },

  VIDEO: {
    MAX_SIZE: 50 * 1024 * 1024,
    ACCEPT: "video/mp4",
    TYPES: ["video/mp4"],
  },
} as const;
