export interface MenuItem {
  meal: string;
  items: string[];
  nonVeg?: string;
  veg?: string;
}

export interface DayMenu {
  [key: string]: MenuItem[];
}

export interface WeekMenu {
  [day: string]: DayMenu;
}

export type MessSlug = 'kedaram' | 'nila';
export type MessWeekCycle = 'week13' | 'week24';

// Common items available all days. Transcribed from the Ideal Catering
// Services menu sheet; the two week cycles print identical common items apart
// from "Steam Rice" (odd) vs "White Rice" (even) at dinner.
export const commonItems = {
  breakfast: "Tea, Coffee, Milk, Bournvita/Cornflakes/Oats, Bread, Butter, Jam, Sprouts, Fruits/Egg",
  lunch: "Salad, Pickle, Papad, Curd, Pulka Roti, Ghee Roti, Steam Rice, Kerala Rice",
  snacks: "Tea, Coffee, Snacks (on payment basis)",
  dinner: "Salad, Pickle, Papad, Pulka Roti, Steam Rice, Kerala Rice"
};

const KEDARAM_SNACKS = [{ meal: "Snacks", items: ["Tea/Coffee", "Snacks (on payment basis)"] }];

// Kedaram Mess Menu — Odd Weeks (1st & 3rd Week)
export const week1and3Menu: WeekMenu = {
  Monday: {
    Breakfast: [{ meal: "Breakfast", items: ["Idli", "Wada", "Sambhar", "Chatni", "Boiled Egg/Banana", "Boiled Peanut", "Cornflakes"] }],
    Lunch: [{ meal: "Lunch", items: ["Padwal Chana Dry", "Aloo Tomato Raswala", "Jeera Rice", "Dal Makhani", "Sambhar", "Fresh Juice"] }],
    Snacks: KEDARAM_SNACKS,
    Dinner: [{ meal: "Dinner", items: ["Cabbage Thoran", "Gobi Mutter Masala", "Steam Rice", "Dal Fry", "Rasam", "Seviya Kheer"] }]
  },
  Tuesday: {
    Breakfast: [{ meal: "Breakfast", items: ["Poori Bhaji/Puttu", "Kadala Curry", "Boiled Egg/Watermelon", "Sprouted Moong", "Bournvita"] }],
    Lunch: [{ meal: "Lunch", items: ["Mix Veg Dry", "Dal Khichdi", "Dahi Kadhi Pakoda", "Sambhar", "Flavoured Juice"] }],
    Snacks: KEDARAM_SNACKS,
    Dinner: [{ meal: "Dinner", items: ["Paneer Mutter Masala", "Tomato Rice", "Dal Pancharatna", "Rasam", "Ice Cream"] }]
  },
  Wednesday: {
    Breakfast: [{ meal: "Breakfast", items: ["Podi Dosa", "Chatni", "Sambhar", "Boiled Egg/Banana", "Boiled Chana", "Oats"] }],
    Lunch: [{ meal: "Lunch", items: ["Aloo Bhindi Dry", "Rajma Masala", "Tadka Rice", "Dal Kolhapuri", "Sambhar", "Fresh Juice"] }],
    Snacks: KEDARAM_SNACKS,
    Dinner: [{ meal: "Dinner", items: ["Dudhi Chana Dry", "Steam Rice", "Dal Methi", "Rasam", "Gulab Jamun"], veg: "Paneer Kadai", nonVeg: "Chicken Kadai" }]
  },
  Thursday: {
    Breakfast: [{ meal: "Breakfast", items: ["Poha & Upma", "Chatni", "Mix Sprouts", "Cornflakes"], veg: "Cut Fruits", nonVeg: "Omelette" }],
    Lunch: [{ meal: "Lunch", items: ["Aloo Jeera Dry", "Chole Masala", "Poori", "Lemon Rice", "Dal Tadka", "Moru Curry", "Flavoured Juice"] }],
    Snacks: KEDARAM_SNACKS,
    Dinner: [{ meal: "Dinner", items: ["Tendli Chana (Kovakka) Dry", "Steam Rice", "Dal Palak", "Rasam", "Pineapple Sheera"], veg: "Corn Capsicum / Mushroom Masala", nonVeg: "Egg Curry" }]
  },
  Friday: {
    Breakfast: [{ meal: "Breakfast", items: ["Pav Bhaji", "Vellappam with Veg Stew", "Boiled Egg/Banana", "Sprouts", "Bournvita"] }],
    Lunch: [{ meal: "Lunch", items: ["Carrot Aloo Beans Dry", "Sprouted Mix Curry", "Steam Rice", "Dal Fry", "Methi Paratha", "Sambhar", "Fresh Juice"] }],
    Snacks: KEDARAM_SNACKS,
    Dinner: [{ meal: "Dinner", items: ["Cabbage Poriyal", "Ghee Rice", "Mix Dal", "Burfi/Laddu"], veg: "Paneer Kolhapuri", nonVeg: "Chicken Kolhapuri" }]
  },
  Saturday: {
    Breakfast: [{ meal: "Breakfast", items: ["Aloo Paratha/Seviya Upma", "Curd/Green Chatni", "Boiled Egg/Banana", "Oats", "Sprouts"] }],
    Lunch: [{ meal: "Lunch", items: ["Chana Masala", "Veg Pulao", "Veg Raita", "Dal Fry", "Buttermilk", "Rasam", "Flavoured Juice"] }],
    Snacks: KEDARAM_SNACKS,
    Dinner: [{ meal: "Dinner", items: ["Aloo Capsicum Dry", "Soyabean Mutter Masala", "Tadka Rice", "Yellow Dal Tadka", "Sambhar", "Payasam"] }]
  },
  Sunday: {
    Breakfast: [{ meal: "Breakfast", items: ["Masala Dosa", "Sambhar", "Chatni", "Boiled Egg/Banana", "Cornflakes", "Sprouts"] }],
    Lunch: [{ meal: "Lunch", items: ["Raita", "Beetroot Dry", "Dal Tadka", "Lime Juice"], veg: "Veg with Paneer Biryani", nonVeg: "Chicken Biryani" }],
    Snacks: KEDARAM_SNACKS,
    Dinner: [{ meal: "Dinner", items: ["Raw Banana Dry", "Aloo Mutter Gravy", "Steam Rice", "Dal Fry", "Triangle Paratha", "Sambhar", "Fruit Custard"] }]
  }
};

// Kedaram Mess Menu — Even Weeks (2nd & 4th Week)
export const week2and4Menu: WeekMenu = {
  Monday: {
    Breakfast: [{ meal: "Breakfast", items: ["Idli", "Wada", "Sambhar", "Chatni", "Boiled Egg/Banana", "Boiled Black Chana", "Cornflakes"] }],
    Lunch: [{ meal: "Lunch", items: ["Whole Pulses Dry", "Dahi Bhindi Masala", "Dal Pappu", "Sambhar", "Fresh Juice"] }],
    Snacks: KEDARAM_SNACKS,
    Dinner: [{ meal: "Dinner", items: ["Cabbage Mutter Dry", "Veg Kofta Curry", "Chana Dal Masala", "Rasam", "Seviya Kheer"] }]
  },
  Tuesday: {
    Breakfast: [{ meal: "Breakfast", items: ["Poori Bhaji/Nool Puttu", "Kadala Curry", "Boiled Egg/Watermelon", "Sprouted Moong", "Bournvita"] }],
    Lunch: [{ meal: "Lunch", items: ["Veg Kolhapuri", "Tomato Rice", "Raita", "Dal Tadka", "Sambhar", "Flavoured Juice"] }],
    Snacks: KEDARAM_SNACKS,
    Dinner: [{ meal: "Dinner", items: ["Aloo Green Chawli Dry", "Mutter Paneer", "Rice", "Dal Fry", "Rasam", "Ice Cream"] }]
  },
  Wednesday: {
    Breakfast: [{ meal: "Breakfast", items: ["Set Dosa", "Red Chatni", "Sambhar", "Boiled Egg/Banana", "Sprouts", "Oats"] }],
    Lunch: [{ meal: "Lunch", items: ["Mix Veg Dry", "Methi Malai Mutter", "Triangle Paratha", "Steam Rice", "Dal", "Sambhar", "Jaljeera"] }],
    Snacks: KEDARAM_SNACKS,
    Dinner: [{ meal: "Dinner", items: ["Beetroot Poriyal", "Green Peas Pulao", "Dal", "Rasam", "Gulab Jamun"], veg: "Paneer Kolhapuri", nonVeg: "Chicken Kolhapuri" }]
  },
  Thursday: {
    Breakfast: [{ meal: "Breakfast", items: ["Poha & Upma", "Chatni", "Sprouts", "Cornflakes"], veg: "Cut Fruits", nonVeg: "Omelette" }],
    Lunch: [{ meal: "Lunch", items: ["Aloo Methi/Aloo Jeera", "Chole Masala", "Poori", "Lemon Rice", "Moru Curry", "Dal", "Flavoured Juice"] }],
    Snacks: KEDARAM_SNACKS,
    Dinner: [{ meal: "Dinner", items: ["Padwal Chana Dry", "Dal Fry", "Snake Gourd Dry", "Rasam", "Pineapple Sheera"], veg: "Corn Capsicum / Mushroom Masala", nonVeg: "Egg Masala" }]
  },
  Friday: {
    Breakfast: [{ meal: "Breakfast", items: ["Pav Bhaji", "Vellappam with Veg Stew", "Boiled Egg/Banana", "Boiled Black Chana", "Bournvita"] }],
    Lunch: [{ meal: "Lunch", items: ["Veg Soya Chunk", "Rajma Masala", "Jeera Rice", "Dal Palak", "Sambhar", "Fresh Juice"] }],
    Snacks: KEDARAM_SNACKS,
    Dinner: [{ meal: "Dinner", items: ["Cabbage Poriyal", "Dal Lasooni Tadka", "Burfi/Laddu"], veg: "Paneer Tikka Masala", nonVeg: "Chicken Kebab with Curry" }]
  },
  Saturday: {
    Breakfast: [{ meal: "Breakfast", items: ["Aloo Paratha/Green Peas Upma", "Curd/Green Chatni", "Boiled Egg/Banana", "Oats", "Sprouts"] }],
    Lunch: [{ meal: "Lunch", items: ["Mix Veg Semi Dry", "Besan Gatte Masala", "Dal Fry", "Steam Rice", "Rasam", "Flavoured Juice"] }],
    Snacks: KEDARAM_SNACKS,
    Dinner: [{ meal: "Dinner", items: ["Veg Fried Rice", "Veg Noodles", "Veg Manchurian Gravy", "Aloo Capsicum", "Dal Adraki", "Rasam", "Payasam"] }]
  },
  Sunday: {
    Breakfast: [{ meal: "Breakfast", items: ["Masala Dosa", "Sambhar", "Chatni", "Boiled Egg/Banana", "Cornflakes", "Boiled Peanut"] }],
    Lunch: [{ meal: "Lunch", items: ["Mandi Rice", "Beetroot Dry", "Dal Tadka", "Lime Juice"], veg: "Paneer Masala", nonVeg: "Chicken Masala" }],
    Snacks: KEDARAM_SNACKS,
    Dinner: [{ meal: "Dinner", items: ["Aloo Mutter Dry", "Brinjal Curry", "Triangle Paratha", "Sambhar", "Fruit Custard"] }]
  }
};

export const kedaramMessMenu: WeekMenu = week1and3Menu;

// Nila Campus Mess — Manu Catering Service
export const nilaCommonItems = {
  week13: {
    breakfast: "Tea, Coffee, Milk, Cornflakes, Bread (Brown & White), Butter or Jam, Sprouts",
    lunch: "Phulka Chapathi, Rasam or Moru Curry, White Rice, Kerala Rice, Sambar, Buttermilk or Curd, Pickle, Papad or Fryums",
    snacks: "",
    dinner: "Phulka Chapathi, White Rice, Kerala Rice, Sambar, Dal, Salad",
  },
  week24: {
    breakfast: "Tea, Coffee, Milk, Cornflakes, Fruit or Egg (Single), Jam & Butter, Bread (White & Brown), Sprouts",
    lunch: "White Rice, Boiled Rice, Sambar, Buttermilk, Moru Curry or Rasam, Pickle, Chapathi, Dal, Pappadam or Fryums",
    snacks: "Watermelon Juice or Lemon Juice",
    dinner: "White Rice, Boiled Rice, Sambar, Dal, Chapathi, Veg Salad, Lime Juice (Winter Semester)",
  },
};

const NILA_ODD_TEA = [{ meal: "Snacks", items: ["Tea", "Coffee", "Milk"] }];
const NILA_EVEN_TEA = [{ meal: "Snacks", items: ["Tea or Coffee or Milk"] }];

export const nilaWeek1and3Menu: WeekMenu = {
  Monday: {
    Breakfast: [{ meal: "Breakfast", items: ["Poori Masala or Puttu with Kadala Curry", "Boiled Egg or Seasonal Fruit"] }],
    Lunch: [{ meal: "Lunch", items: ["Tomato Rice", "Curd Rice", "Chana Masala", "Lime Juice"] }],
    Snacks: NILA_ODD_TEA,
    Dinner: [{ meal: "Dinner", items: ["Kerala Parotta (Max 3)", "Ghee Rice", "Seasonal Fruit Juice"], veg: "Kadai Paneer", nonVeg: "Kadai Chicken (80 g)" }]
  },
  Tuesday: {
    Breakfast: [{ meal: "Breakfast", items: ["Aloo Parotta or Mixed Veg Parotta", "Curd", "Tomato Sauce", "Nool Puttu", "Cherupayar Curry", "Boiled Egg or Cut Fruits", "Peanut Butter (1 Spoon)"] }],
    Lunch: [{ meal: "Lunch", items: ["Green Beans Upperi"], veg: "Kadai Paneer, Flavoured Juice", nonVeg: "Chicken Curry (80 g) or Fish Fry" }],
    Snacks: NILA_ODD_TEA,
    Dinner: [{ meal: "Dinner", items: ["Jeera Rice", "Aloo Palak or Soya Dry", "Sooji Halwa"] }]
  },
  Wednesday: {
    Breakfast: [{ meal: "Breakfast", items: ["Upma or Appam", "Veg Kuruma", "Boiled Egg or Seasonal Fruit"] }],
    Lunch: [{ meal: "Lunch", items: ["Aloo Bhindi Subji", "Cut Fruits", "Curd"], nonVeg: "Fish Curry" }],
    Snacks: NILA_ODD_TEA,
    Dinner: [{ meal: "Dinner", items: ["Ghee Rice", "Gulab Jamun"], veg: "Kadai Paneer", nonVeg: "Egg Masala" }]
  },
  Thursday: {
    Breakfast: [{ meal: "Breakfast", items: ["Poha or Thattu Dosa", "Chutney", "Sambar", "Omelette or Cut Fruits"] }],
    Lunch: [{ meal: "Lunch", items: ["Cabbage Thoran"], veg: "Chilli Paneer (Semi-Dry), Flavoured Juice", nonVeg: "Chilli Chicken (Semi-Dry, 80 g) or Fish Fry" }],
    Snacks: NILA_ODD_TEA,
    Dinner: [{ meal: "Dinner", items: ["Mixed Veg Subji with Mushroom or Padwal Chana Dry", "Sweet"] }]
  },
  Friday: {
    Breakfast: [{ meal: "Breakfast", items: ["Ghee Roast", "Puttu", "Kadala Curry", "Boiled Egg or Seasonal Fruit"] }],
    Lunch: [{ meal: "Lunch", items: [], veg: "Paneer Tikka Masala, Flavoured Juice", nonVeg: "Chicken Chukka or Chicken Curry (80 g) or Omelette, Fish Curry" }],
    Snacks: NILA_ODD_TEA,
    Dinner: [{ meal: "Dinner", items: ["Soya Chunk Masala", "Jeera Rice", "Dal Palak", "Sweet"] }]
  },
  Saturday: {
    Breakfast: [{ meal: "Breakfast", items: ["Idli", "Vada", "Sambar", "Chutney", "Nool Puttu", "Green Peas Curry", "Omelette or Cut Fruits", "Peanut Butter (1 Spoon)"] }],
    Lunch: [{ meal: "Lunch", items: ["Potato Brinjal Subji", "Kootu Curry", "Cabbage Thoran", "Dal Fry", "Ice Cream"] }],
    Snacks: NILA_ODD_TEA,
    Dinner: [{ meal: "Dinner", items: ["Dal", "Payasam"], veg: "Veg Manchurian (Gravy) or Aloo Mutter Subji", nonVeg: "Egg Noodles (80 g)" }]
  },
  Sunday: {
    Breakfast: [{ meal: "Breakfast", items: ["Veg Upma", "Coconut Chutney", "Boiled Egg or Seasonal Fruit"] }],
    Lunch: [{ meal: "Lunch", items: ["Raita"], veg: "Paneer Masala, Cut Fruits", nonVeg: "Chicken Dum Biryani (100 g)" }],
    Snacks: NILA_ODD_TEA,
    Dinner: [{ meal: "Dinner", items: ["Aloo Mutter or Aloo Brinjal Curry", "Phulka Chapathi", "Sweet"] }]
  }
};

export const nilaWeek2and4Menu: WeekMenu = {
  Monday: {
    Breakfast: [{ meal: "Breakfast", items: ["Poori Masala or Puttu Kadala"] }],
    Lunch: [{ meal: "Lunch", items: ["Mini Meals: Bisibelebadh", "Tomato Rice", "Curd Rice", "Chana Masala", "Thoran", "Sweet"] }],
    Snacks: NILA_EVEN_TEA,
    Dinner: [{ meal: "Dinner", items: [], veg: "Kadai Paneer, Fruits", nonVeg: "Kadai Chicken, Ghee Rice" }]
  },
  Tuesday: {
    Breakfast: [{ meal: "Breakfast", items: ["Aloo Paratha or Mixed Veg Paratha with Curd and Tomato Sauce, or Nool Puttu with Cherupayar Curry"] }],
    Lunch: [{ meal: "Lunch", items: [], veg: "Kovakka Upperi, Aloo Soyabean Dry, Sweet", nonVeg: "Chicken Dry Fry or Chicken Curry or Omelette, Fish Curry" }],
    Snacks: NILA_EVEN_TEA,
    Dinner: [{ meal: "Dinner", items: ["Jeera Rice", "Chilli Gobi", "Veg Soup"] }]
  },
  Wednesday: {
    Breakfast: [{ meal: "Breakfast", items: ["Masala Dosa with Chutney and Sambar, or Poha, or Vellappam with Kuruma"] }],
    Lunch: [{ meal: "Lunch", items: ["Thoran"], veg: "Paneer Masala", nonVeg: "Chicken Dry Fry, Fish Fry, Chicken Curry" }],
    Snacks: NILA_EVEN_TEA,
    Dinner: [{ meal: "Dinner", items: [], veg: "Gobi Masala, Sweet", nonVeg: "Egg Masala" }]
  },
  Thursday: {
    Breakfast: [{ meal: "Breakfast", items: ["Poori Masala or Vellappam with Veg Stew"] }],
    Lunch: [{ meal: "Lunch", items: ["Mini Sadya with Payasam"] }],
    Snacks: NILA_EVEN_TEA,
    Dinner: [{ meal: "Dinner", items: ["Ghee Rice", "Kerala Parotta (Max 3)"], veg: "Mutter Paneer or Palak Paneer, Sliced Fruits", nonVeg: "Chicken Curry" }]
  },
  Friday: {
    Breakfast: [{ meal: "Breakfast", items: ["Ghee Roast with Chutney and Sambar, or Puttu with Kadala Curry"] }],
    Lunch: [{ meal: "Lunch", items: ["Thoran"], veg: "Kadai Paneer, Sweet", nonVeg: "Chicken Dry Fry or Chicken Curry or Omelette or Fish Curry" }],
    Snacks: NILA_EVEN_TEA,
    Dinner: [{ meal: "Dinner", items: ["Raw Rice", "Boiled Rice", "Mixed Veg Sabji"] }]
  },
  Saturday: {
    Breakfast: [{ meal: "Breakfast", items: ["Idli and Vada with Chutney and Sambar, or Nool Puttu with Green Peas Curry"] }],
    Lunch: [{ meal: "Lunch", items: ["Raw Rice", "Boiled Rice", "Upperi", "Potato Brinjal Subji", "Kootu Curry", "Ice Cream"] }],
    Snacks: NILA_EVEN_TEA,
    Dinner: [{ meal: "Dinner", items: ["Veg Fried Rice", "Veg Manchurian or Aloo Mutter Sabji", "Sweet or Sliced Fruit"] }]
  },
  Sunday: {
    Breakfast: [{ meal: "Breakfast", items: ["Veg Upma with Chutney or Vellappam with Veg Stew"] }],
    Lunch: [{ meal: "Lunch", items: ["Raita"], veg: "Veg Biryani, Paneer Butter Masala, Gulab Jamun", nonVeg: "Chicken Biryani (100 g Chicken)" }],
    Snacks: NILA_EVEN_TEA,
    Dinner: [{ meal: "Dinner", items: ["White Rice", "Boiled Rice", "Soya Fry", "Dal Tadka", "Sweet"] }]
  }
};

// Mess Timings
export interface MessTimings {
  breakfast: string;
  lunch: string;
  snacks: string;
  dinner: string;
}

export const weekdayTimings: MessTimings = {
  breakfast: "7:20 AM - 9:30 AM",
  lunch: "12:00 PM - 2:15 PM",
  snacks: "4:30 PM - 6:00 PM",
  dinner: "7:00 PM - 9:00 PM"
};

export const weekendTimings: MessTimings = {
  breakfast: "7:45 AM - 10:00 AM",
  lunch: "12:30 PM - 2:30 PM",
  snacks: "4:30 PM - 6:00 PM",
  dinner: "7:00 PM - 9:00 PM"
};
