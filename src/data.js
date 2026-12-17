// Static data: the skill catalog, seed members, and the default "you" profile.

export const LEVELS = ["Comfortable", "Seasoned", "Mentor"];

// skill -> category, drives the filter chips + the add-skill suggestions
export const CATALOG = {
  "Flamenco guitar": "Music", "Music theory": "Music", "Jazz piano": "Music",
  "Afrobeat drumming": "Music",
  "React": "Code", "TypeScript": "Code", "UI design": "Design", "Hand lettering": "Design",
  "Watercolor": "Craft", "Calligraphy": "Craft", "Pottery": "Craft", "Ceramic glazing": "Craft",
  "Film photography": "Craft",
  "Conversational Korean": "Language", "Conversational Japanese": "Language",
  "French": "Language", "Spanish": "Language",
  "Bread baking": "Cooking", "Sourdough baking": "Cooking", "Fermentation": "Cooking",
  "Pasta making": "Cooking", "Espresso": "Cooking",
  "Bouldering": "Outdoors", "Trail running": "Outdoors", "Rock climbing": "Outdoors",
  "Public speaking": "Business", "Negotiation": "Business",
};

export const CATEGORIES = ["All", "Music", "Code", "Design", "Craft", "Language", "Cooking", "Outdoors", "Business"];
export const ALL_SKILLS = Object.keys(CATALOG).sort();

export const AVATARS = ["#E0703C", "#2F5FB0", "#3F8E6E", "#C2802B", "#9B5DB1", "#C24B5A", "#2C8FA3", "#7B6CC4"];

// tiny helper to build a teach entry { skill, level }
export const t = (skill, level) => ({ skill, level });

export const SEED_MEMBERS = [
  { id: "m1", name: "Marisol Vega", location: "Lisbon", swaps: 14, rating: 4.9,
    bio: "Plays in a tiny fado bar on weekends. Will trade chords for kitchen skills.",
    teaches: [t("Flamenco guitar", "Mentor"), t("Music theory", "Seasoned")],
    wants: ["Conversational Korean", "Bread baking"] },
  { id: "m2", name: "Theo Okafor", location: "Berlin", swaps: 9, rating: 4.7,
    bio: "Frontend engineer who wants a hobby that isn't a screen.",
    teaches: [t("React", "Mentor"), t("TypeScript", "Seasoned")],
    wants: ["Film photography", "Jazz piano"] },
  { id: "m3", name: "Priya Nair", location: "Bangalore", swaps: 21, rating: 5.0,
    bio: "Illustrator. I can make your handwriting look intentional.",
    teaches: [t("Watercolor", "Mentor"), t("Hand lettering", "Seasoned")],
    wants: ["Public speaking", "React"] },
  { id: "m4", name: "Sam Holloway", location: "Portland", swaps: 6, rating: 4.6,
    bio: "Keeper of three sourdough starters, all named.",
    teaches: [t("Sourdough baking", "Mentor"), t("Fermentation", "Comfortable")],
    wants: ["Spanish", "Pottery"] },
  { id: "m5", name: "Yuki Tanaka", location: "Osaka", swaps: 18, rating: 4.9,
    bio: "Calligrapher by training, climber by obsession.",
    teaches: [t("Conversational Japanese", "Seasoned"), t("Calligraphy", "Mentor")],
    wants: ["UI design", "Rock climbing"] },
  { id: "m6", name: "Dani Rossi", location: "Rome", swaps: 11, rating: 4.8,
    bio: "Nonna taught me pasta; I'll teach you, then we eat.",
    teaches: [t("Pasta making", "Mentor"), t("Espresso", "Seasoned")],
    wants: ["Watercolor", "Bouldering"] },
  { id: "m7", name: "Amara Diallo", location: "Dakar", swaps: 13, rating: 4.9,
    bio: "Native French speaker, drummer, terrible at coding (so far).",
    teaches: [t("French", "Mentor"), t("Afrobeat drumming", "Seasoned")],
    wants: ["TypeScript", "Bread baking"] },
  { id: "m8", name: "Noah Bergström", location: "Stockholm", swaps: 7, rating: 4.5,
    bio: "Will get you up your first V4. Bring chalk.",
    teaches: [t("Bouldering", "Mentor"), t("Trail running", "Seasoned")],
    wants: ["Espresso", "Music theory"] },
  { id: "m9", name: "Lena Petrova", location: "Tbilisi", swaps: 10, rating: 4.8,
    bio: "Studio potter. The wheel is more forgiving than it looks.",
    teaches: [t("Pottery", "Mentor"), t("Ceramic glazing", "Seasoned")],
    wants: ["Hand lettering", "French"] },
  { id: "m10", name: "Ravi Menon", location: "Chennai", swaps: 16, rating: 4.7,
    bio: "Coached 200+ people through stage fright. Yours is next.",
    teaches: [t("Public speaking", "Mentor"), t("Negotiation", "Seasoned")],
    wants: ["Calligraphy", "Pasta making"] },
];

export const DEFAULT_ME = {
  name: "You", location: "Hyderabad",
  teaches: [t("Bread baking", "Seasoned"), t("Espresso", "Comfortable"), t("React", "Mentor")],
  wants: ["Flamenco guitar", "Pottery", "French"],
};
