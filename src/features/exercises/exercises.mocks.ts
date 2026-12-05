import type {
  Exercise,
  ExerciseCategory,
  ExerciseMuscle,
  ExerciseMuscleRole,
  Equipment,
} from "./types/exercise.types";

const STRENGTH: ExerciseCategory = {
  id: "category-strength",
  slug: "strength",
  name: "ძალოვანი",
  description: null,
  imageUrl: null,
};

const createMuscle = (
  slug: string,
  name: string,
  role: ExerciseMuscleRole = "PRIMARY",
): ExerciseMuscle => ({
  id: `muscle-${slug}`,
  slug,
  name,
  role,
  imageUrl: null,
});

const createEquipment = (
  slug: string,
  name: string,
): Equipment => ({
  id: `equipment-${slug}`,
  slug,
  name,
  imageUrl: null,
});

const BARBELL = createEquipment("barbell", "შტანგა");
const DUMBBELL = createEquipment("dumbbell", "ჰანტელი");

const DEFAULT_EXERCISE = {
  category: STRENGTH,
  mechanic: null,
  force: null,
  locations: ["GYM"],
  muscles: [],
  equipment: [],
  media: [],
  instructions: [],
  tips: [],
  commonMistakes: [],
  safetyNotes: [],
  isFavorite: false,
  usageCount: 0,
  lastUsedAt: null,
} satisfies Partial<Exercise>;

export const MOCK_EXERCISES: Exercise[] = [
  {
    ...DEFAULT_EXERCISE,
    id: "1",
    slug: "barbell-back-squat",
    name: "ჩაჯდომა შტანგით",
    description: "მრავალსახსრიანი ვარჯიში ფეხებისა და დუნდულებისთვის.",
    muscles: [
      createMuscle("quadriceps", "ბარძაყის წინა კუნთები"),
      createMuscle("glutes", "დუნდულები"),
      createMuscle("abs", "მუცლის კუნთები", "SECONDARY"),
    ],
    equipment: [BARBELL],
    difficulty: "INTERMEDIATE",
    mechanic: "COMPOUND",
    force: "PUSH",
    usageCount: 15,
  },
  {
    ...DEFAULT_EXERCISE,
    id: "2",
    slug: "bent-over-row",
    name: "შტანგის მოზიდვა დახრილ მდგომარეობაში",
    description: "ზურგის კუნთების გასაძლიერებელი ვარჯიში.",
    muscles: [
      createMuscle("lats", "ზურგის ფართო კუნთები"),
      createMuscle("traps", "ტრაპეციული კუნთები"),
      createMuscle("biceps", "ბიცეფსი", "SECONDARY"),
    ],
    equipment: [BARBELL],
    difficulty: "INTERMEDIATE",
    mechanic: "COMPOUND",
    force: "PULL",
    usageCount: 11,
  },
  {
    ...DEFAULT_EXERCISE,
    id: "3",
    slug: "diamond-push-up",
    name: "აზიდვა ხელების ვიწრო განლაგებით",
    description: "საკუთარი წონით შესრულებული ვარჯიში ტრიცეფსისთვის.",
    muscles: [
      createMuscle("triceps", "ტრიცეფსი"),
      createMuscle("chest", "მკერდი", "SECONDARY"),
      createMuscle("shoulders", "მხრები", "SECONDARY"),
    ],
    equipment: [],
    locations: ["HOME", "GYM", "OUTDOORS"],
    difficulty: "ADVANCED",
    mechanic: "COMPOUND",
    force: "PUSH",
  },
  {
    ...DEFAULT_EXERCISE,
    id: "4",
    slug: "dumbbell-curl",
    name: "ხელების მოხრა ჰანტელებით",
    description: "იზოლირებული ვარჯიში ბიცეფსის გასაძლიერებლად.",
    muscles: [
      createMuscle("biceps", "ბიცეფსი"),
      createMuscle("forearms", "წინამხრები", "SECONDARY"),
    ],
    equipment: [DUMBBELL],
    locations: ["HOME", "GYM"],
    difficulty: "BEGINNER",
    mechanic: "ISOLATION",
    force: "PULL",
    usageCount: 9,
  },
  {
    ...DEFAULT_EXERCISE,
    id: "5",
    slug: "dumbbell-shoulder-press",
    name: "ჰანტელების აწევა თავს ზემოთ",
    description: "მხრების კუნთების გასაძლიერებელი ვარჯიში.",
    muscles: [
      createMuscle("shoulders", "მხრები"),
      createMuscle("triceps", "ტრიცეფსი", "SECONDARY"),
    ],
    equipment: [DUMBBELL],
    locations: ["HOME", "GYM"],
    difficulty: "BEGINNER",
    mechanic: "COMPOUND",
    force: "PUSH",
  },
  {
    ...DEFAULT_EXERCISE,
    id: "6",
    slug: "forearm-plank",
    name: "პლანკა წინამხრებზე",
    description: "ტანის სტაბილურობისა და მუცლის კუნთების გასაძლიერებელი ვარჯიში.",
    muscles: [
      createMuscle("abs", "მუცლის კუნთები"),
      createMuscle("obliques", "მუცლის ირიბი კუნთები"),
      createMuscle("glutes", "დუნდულები", "SECONDARY"),
    ],
    equipment: [],
    locations: ["HOME", "GYM", "OUTDOORS"],
    difficulty: "BEGINNER",
    force: "STATIC",
    usageCount: 13,
  },
];