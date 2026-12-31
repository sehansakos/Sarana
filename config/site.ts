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

// {km} in a benefit is replaced by the plan's free distance.
export const DEFAULT_PLANS = [
  {
    id: "standard", price: 5500, free_km: 100, sort: 1, active: true,
    name_en: "Annual membership", name_si: "වාර්ෂික සාමාජිකත්වය", name_ta: "வருடாந்த உறுப்புரிமை",
    badge_en: "", badge_si: "", badge_ta: "",
    note_en: "Charged only once for the whole year", note_si: "වසරකටම එක් වරක් පමණක් අය කෙරේ", note_ta: "முழு ஆண்டுக்கும் ஒரு முறை மட்டுமே அறவிடப்படும்",
    perks_en: "24-hour carrier service and emergency roadside help\nCarrier service for up to {km} km\nService network across the island",
    perks_si: "පැය 24 පුරා කැරියර් සේවාව සහ හදිසි මාර්ග සහාය\nකිලෝමීටර {km}ක් දක්වා කැරියර් පහසුකම\nදිවයින පුරා සේවා ජාලය",
    perks_ta: "24 மணி நேர கேரியர் சேவையும் அவசர வீதி உதவியும்\n{km} கிலோமீட்டர் வரை கேரியர் வசதி\nநாடு முழுவதும் சேவை வலையமைப்பு",
  },
  {
    // Before launch: a licensed insurer must back this cover, or set "On sale: No" in Settings.
    id: "plus", price: 7500, free_km: 100, sort: 2, active: true,
    name_en: "Annual membership with insurance", name_si: "රක්ෂණාවරණය සමඟ වාර්ෂික සාමාජිකත්වය", name_ta: "காப்புறுதியுடன் வருடாந்த உறுப்புரிமை",
    badge_en: "With insurance", badge_si: "රක්ෂණාවරණය සමඟ", badge_ta: "காப்புறுதியுடன்",
    note_en: "Per year", note_si: "වසරකට", note_ta: "ஆண்டுக்கு",
    perks_en: "All the benefits of the annual membership\nYearly accident insurance cover of Rs 1 million (subject to the insurance conditions)\nYou get the carrier service together with the insurance",
    perks_si: "වාර්ෂික සාමාජිකත්වයේ සියලු ප්‍රතිලාභ\nරුපියල් ලක්ෂ 10ක වාර්ෂික අනතුරු රක්ෂණාවරණයක් (රක්ෂණ කොන්දේසිවලට යටත්ව)\nරක්ෂණාවරණය සමඟ කැරියර් සේවාවද ඔබට ලැබේ",
    perks_ta: "வருடாந்த உறுப்புரிமையின் அனைத்துப் பலன்களும்\nரூபாய் 10 இலட்சம் வருடாந்த விபத்துக் காப்புறுதி (காப்புறுதி நிபந்தனைகளுக்கு உட்பட்டது)\nகாப்புறுதியுடன் கேரியர் சேவையும் உங்களுக்குக் கிடைக்கும்",
  },
];
