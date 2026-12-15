export const FOOD_TRANSLATIONS = {
  EN: {
    page: {
      title: "Food Library",
      description: "Explore foods and nutritional information.",
      create: "Create food",
    },

    toolbar: {
      singular: "food",
      plural: "foods",
    },

    filters: {
      title: "Filters",
      category: "Category",
      source: "Food source",
      dataType: "Food type",
      preparation: "Preparation",
      nutrition: "Nutritional values",
      nutritionDescription: "Nutritional values per 100 g",
      favoritesOnly: "Favorites only",
      customOnly: "My custom foods",
      verifiedOnly: "Verified foods only",
    },

    placeholders: {
      search: "Search foods...",
      category: "Select category",
      source: "Select source",
      dataType: "Select food type",
      preparation: "Select preparation",
      min: "Min",
      max: "Max",
    },

    source: {
      USDA: "USDA",
      OPEN_FOOD_FACTS: "Open Food Facts",
      GEORGIAN: "Georgian cuisine",
      CUSTOM: "Custom foods",
      VERIFIED_RECIPE: "Verified recipes",
      LOCAL_REFERENCE: "Local foods",
    },

    dataType: {
      FOUNDATION: "Foundation foods",
      SR_LEGACY: "Generic foods",
      SURVEY: "Survey foods",
      BRANDED: "Branded products",
      CUSTOM: "Custom foods",
      OTHER: "Other",
    },

    preparation: {
      RAW: "Raw",
      BOILED: "Boiled",
      STEAMED: "Steamed",
      GRILLED: "Grilled",
      BAKED: "Baked",
      FRIED: "Fried",
      DRIED: "Dried",
      PROCESSED: "Processed",
      OTHER: "Other",
      UNKNOWN: "Unknown",
    },

    nutrients: {
      calories: "Calories",
      protein: "Protein",
      carbohydrates: "Carbohydrates",
      fat: "Fat",
      fiber: "Fiber",
      sugar: "Sugar",
    },

    units: {
      kcal: "kcal",
      kJ: "kJ",
      g: "g",
      mg: "mg",
      µg: "µg",
    },

    sort: {
      title: "Sort by",
      order: "Sort order",

      createdAt: "Date added",
      calories: "Calories",
      protein: "Protein",
      carbohydrates: "Carbohydrates",
      fat: "Fat",
      fiber: "Fiber",
      sugar: "Sugar",

      asc: "Ascending",
      desc: "Descending",
    },

    common: {
      loading: "Loading...",
      noResults: "No results found",
      loadError: "Failed to load foods.",
      retry: "Retry",
    },
  },

  KA: {
    page: {
      title: "პროდუქტების ბიბლიოთეკა",
      description: "აღმოაჩინეთ პროდუქტები და მათი კვებითი ღირებულებები.",
      create: "პროდუქტის დამატება",
    },

    toolbar: {
      singular: "პროდუქტი",
      plural: "პროდუქტები",
    },

    filters: {
      title: "ფილტრები",
      category: "კატეგორია",
      source: "მონაცემების წყარო",
      dataType: "პროდუქტის ტიპი",
      preparation: "მომზადების მეთოდი",
      nutrition: "კვებითი ღირებულებები",
      nutritionDescription: "კვებითი ღირებულებები 100 გრამზე",
      favoritesOnly: "მხოლოდ რჩეულები",
      customOnly: "ჩემი პროდუქტები",
      verifiedOnly: "მხოლოდ გადამოწმებული პროდუქტები",
      submit: "პროდუქტების ჩვენება",
    },

    placeholders: {
      search: "პროდუქტების ძიება...",
      category: "აირჩიეთ კატეგორია",
      source: "აირჩიეთ წყარო",
      dataType: "აირჩიეთ ტიპი",
      preparation: "აირჩიეთ მომზადების მეთოდი",
      min: "მინ.",
      max: "მაქს.",
    },

    source: {
      USDA: "USDA",
      OPEN_FOOD_FACTS: "Open Food Facts",
      GEORGIAN: "ქართული სამზარეულო",
      CUSTOM: "მომხმარებლის პროდუქტები",
      VERIFIED_RECIPE: "გადამოწმებული რეცეპტები",
      LOCAL_REFERENCE: "ადგილობრივი პროდუქტები",
    },

    dataType: {
      FOUNDATION: "საბაზისო პროდუქტები",
      SR_LEGACY: "ზოგადი პროდუქტები",
      SURVEY: "კვების კვლევის პროდუქტები",
      BRANDED: "ბრენდირებული პროდუქტები",
      CUSTOM: "მომხმარებლის პროდუქტები",
      OTHER: "სხვა",
    },

    preparation: {
      RAW: "უმი",
      BOILED: "მოხარშული",
      STEAMED: "ორთქლზე მომზადებული",
      GRILLED: "გრილზე მომზადებული",
      BAKED: "გამომცხვარი",
      FRIED: "შემწვარი",
      DRIED: "გამხმარი",
      PROCESSED: "დამუშავებული",
      OTHER: "სხვა",
      UNKNOWN: "უცნობი",
    },

    nutrients: {
      calories: "კალორიები",
      protein: "ცილა",
      carbohydrates: "ნახშირწყლები",
      fat: "ცხიმი",
      fiber: "ბოჭკო",
      sugar: "შაქარი",
    },

    units: {
      kcal: "კკალ",
      kJ: "კჯ",
      g: "გ",
      mg: "მგ",
      µg: "მკგ",
    },
    sort: {
      title: "დახარისხება",
      order: "დახარისხების მიმართულება",

      createdAt: "დამატების თარიღი",
      calories: "კალორიები",
      protein: "ცილა",
      carbohydrates: "ნახშირწყლები",
      fat: "ცხიმი",
      fiber: "ბოჭკო",
      sugar: "შაქარი",

      asc: "ზრდადობით",
      desc: "კლებადობით",
    },

    common: {
      loading: "იტვირთება...",
      noResults: "შედეგები ვერ მოიძებნა",
      loadError: "პროდუქტების ჩატვირთვა ვერ მოხერხდა.",
      retry: "ხელახლა ცდა",
    },
  },
} as const;
