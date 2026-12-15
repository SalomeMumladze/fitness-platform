export const EXERCISE_TRANSLATIONS = {
  EN: {
    filters: {
      category: "Category",
      muscle: "Muscle groups",
      equipment: "Equipment",
      difficulty: "Difficulty",
      muscleRole: "Muscle role",
      location: "Workout location",
      mechanic: "Mechanic",
      force: "Force",
    },

    placeholders: {
      category: "Select category",
      muscle: "Select muscles",
      equipment: "Select equipment",
      difficulty: "Select difficulty",
      muscleRole: "Select muscle role",
      location: "Select location",
      mechanic: "Select mechanic",
      force: "Select force",
      search: "Search exercises...",
    },

    common: {
      loading: "Loading...",
      noResults: "No results found",
      loadError: "Failed to load data.",
    },
    difficulty: {
      BEGINNER: "Beginner",
      INTERMEDIATE: "Intermediate",
      ADVANCED: "Advanced",
    },
    muscleRole: {
      PRIMARY: "Primary",
      SECONDARY: "Secondary",
    },
    location: {
      HOME: "Home",
      GYM: "Gym",
      OUTDOORS: "Outdoors",
    },
    mechanic: {
      COMPOUND: "Compound",
      ISOLATION: "Isolation",
    },
    force: {
      PUSH: "Push",
      PULL: "Pull",
      STATIC: "Static",
    },
  },

  KA: {
    filters: {
      category: "კატეგორია",
      muscle: "კუნთების ჯგუფები",
      equipment: "აღჭურვილობა",
      difficulty: "სირთულე",
      muscleRole: "კუნთის როლი",
      location: "ვარჯიშის ადგილი",
      mechanic: "მოძრაობის ტიპი",
      force: "ძალის მიმართულება",
    },
    placeholders: {
      category: "აირჩიეთ კატეგორია",
      muscle: "აირჩიეთ კუნთები",
      equipment: "აირჩიეთ აღჭურვილობა",
      difficulty: "აირჩიეთ სირთულე",
      muscleRole: "აირჩიეთ კუნთის როლი",
      location: "აირჩიეთ ადგილი",
      mechanic: "აირჩიეთ მოძრაობის ტიპი",
      force: "აირჩიეთ ძალის მიმართულება",
      search: "ვარჯიშების ძიება...",
    },
    common: {
      loading: "იტვირთება...",
      noResults: "შედეგები ვერ მოიძებნა",
      loadError: "მონაცემების ჩატვირთვა ვერ მოხერხდა.",
    },
    difficulty: {
      BEGINNER: "დამწყები",
      INTERMEDIATE: "საშუალო",
      ADVANCED: "მოწინავე",
    },
    muscleRole: {
      PRIMARY: "ძირითადი",
      SECONDARY: "დამხმარე",
    },
    location: {
      HOME: "სახლი",
      GYM: "დარბაზი",
      OUTDOORS: "ღია სივრცე",
    },
    mechanic: {
      COMPOUND: "მრავალსახსრიანი",
      ISOLATION: "იზოლირებული",
    },
    force: {
      PUSH: "ბიძგი",
      PULL: "მოქაჩვა",
      STATIC: "სტატიკური",
    },
  },
} as const;
