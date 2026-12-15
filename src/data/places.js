// Places near Majestic Residence. Add or remove places freely.
// Format: [category, name, latitude, longitude, note]
export const HOME = [3.1611, 101.6989];

export const CATEGORIES = [
  { id: "food", icon: "🍽️", label: "Food" },
  { id: "bar", icon: "🍸", label: "Bars" },
  { id: "pharm", icon: "💊", label: "Pharmacy" },
  { id: "med", icon: "🏥", label: "Hospitals" },
  { id: "shop", icon: "🛒", label: "Supermarkets" },
  { id: "laundry", icon: "🧺", label: "Laundry" },
  { id: "transit", icon: "🚆", label: "Trains" },
  { id: "money", icon: "💱", label: "Money changers" },
];

export const PLACES = [
  ["food", "KOBE Restaurant", 3.15925, 101.70504, "Malaysian and Western dishes. Open 8 AM to 11:30 PM."],
  ["food", "The Chow Kit Kitchen & Bar", 3.16034, 101.69674, "Local Malay dishes in a hotel setting. Open 7 AM to 10:30 PM."],
  ["food", "Two Sons Oasis", 3.15208, 101.70789, "Calm garden-style place for pasta, pizza and seafood. Open 10 AM to 10 PM."],
  ["bar", "DEEPBLUE", 3.15869, 101.70404, "Rooftop bar with KLCC and KL Tower views. Opens at 5 PM."],
  ["bar", "The Dark Horse Bar & Grill", 3.15398, 101.70861, "Bar and grill with food and drinks. Open until 2 AM."],
  ["bar", "Sense 3", 3.14895, 101.7107, "Night club, open late Tuesday to Sunday. Check the dress code first (no shorts)."],
  ["pharm", "Happy Pharmacy (Sungei Wang)", 3.14545, 101.71139, "Open until about 10:30 PM."],
  ["pharm", "GM+ Pharmacy", 3.16616, 101.69619, "Open 9:30 AM to 9 PM."],
  ["pharm", "BIG Pharmacy (Petaling Street)", 3.14517, 101.69867, "Open 8:30 AM to 8:30 PM."],
  ["med", "Al Islam Specialist Hospital", 3.16356, 101.70322, "Private hospital, open 24 hours."],
  ["med", "Damai Service Hospital", 3.17011, 101.69516, "Private hospital, open 24 hours."],
  ["shop", "NSK Grocer (Quill City Mall)", 3.15945, 101.70013, "Big supermarket in the mall just next to the building."],
  ["shop", "Cold Storage (Sungei Wang)", 3.14426, 101.71096, "Supermarket inside Sungei Wang Plaza, Bukit Bintang."],
  ["shop", "Mydin (Petaling Street)", 3.14656, 101.6985, "Cheap shopping and souvenirs. Closes at 8 PM."],
  ["laundry", "Lavion Laundry (Dang Wangi)", 3.15607, 101.70033, "Self-service laundry, open 24 hours."],
  ["laundry", "CleinzStudio Laundry", 3.14783, 101.7089, "Self-service laundry, open 24 hours."],
  ["transit", "Medan Tuanku Monorail", 3.15935, 101.69888, "Closest monorail stop to the building."],
  ["transit", "Bukit Nanas Monorail", 3.15606, 101.70472, "Monorail towards Bukit Bintang and KL Sentral. Runs 6 AM to 11:30 PM."],
  ["transit", "Sultan Ismail LRT", 3.16124, 101.69411, "LRT station. A covered walkway joins it to the monorail."],
  ["money", "Marhaba Money Changer", 3.15987, 101.7003, "Inside Quill City Mall, open 10 AM to 9:30 PM. Bring your passport."],
  ["money", "HME Money Changer", 3.1475, 101.71122, "Bukit Bintang, open 8 AM to 1 AM."],
].map(([cat, name, lat, lng, note]) => ({ cat, name, lat, lng, note }));
