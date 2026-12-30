// First-run defaults. After "npm run db:setup" the admin changes all of these
// in the staff area under Settings, with no code change.
export const DEFAULT_SETTINGS = {
  brand_en: "Oxiaura",
  brand_si: "Oxiaura",
  brand_ta: "Oxiaura",
  hotline: "0110000000", // placeholder: replace before launch
  whatsapp: "0700000000", // placeholder: replace before launch
  email: "",
  office_en: "", office_si: "", office_ta: "",
  about_en: "", about_si: "", about_ta: "",
  // Shown in the About section only when filled in.
  director_name: "", director_role: "",
  message_en: "", message_si: "", message_ta: "",
  callout_fee: "6000", // LKR, for people without a membership
  extra_km_rate: "180", // LKR per km, beyond the free distance
  start_delay_days: "0", // days between payment and cover starting
};
export type Settings = typeof DEFAULT_SETTINGS;
export const PLACEHOLDER_HOTLINE = DEFAULT_SETTINGS.hotline;

export const DEFAULT_PLANS = [
  {
    id: "standard", price: 5000, free_km: 100, sort: 1,
    name_en: "Standard", name_si: "සාමාන්‍ය", name_ta: "நிலையான",
    perks_en: "Carrier service day and night\nTaken to any garage or address you choose\nOne vehicle, one full year",
    perks_si: "දිවා රාත්‍රී කැරියර් සේවාව\nඔබ කියන ඕනෑම ගරාජයකට හෝ ලිපිනයකට\nඑක් වාහනයකට, සම්පූර්ණ වසරක්",
    perks_ta: "இரவும் பகலும் கேரியர் சேவை\nநீங்கள் சொல்லும் கராஜ் அல்லது முகவரிக்கு\nஒரு வாகனம், ஒரு முழு ஆண்டு",
  },
  {
    id: "plus", price: 7500, free_km: 200, sort: 2,
    name_en: "Long distance", name_si: "දුර ගමන්", name_ta: "நீண்ட தூரம்",
    perks_en: "Everything in Standard\nTwice the free carrying distance\nSuited to regular outstation travel",
    perks_si: "සාමාන්‍ය සැලැස්මේ සියල්ල\nනොමිලේ ගෙනයන දුර දෙගුණයක්\nනිතර දුර ගමන් යන අයට",
    perks_ta: "நிலையான திட்டத்தில் உள்ள அனைத்தும்\nஇலவச தூரம் இரு மடங்கு\nஅடிக்கடி நீண்ட தூரம் செல்வோருக்கு",
  },
];
