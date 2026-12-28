export type District = { id: string; en: string; si: string; ta: string; lat: number; lng: number };
// lat/lng is the district's main town, used to suggest the nearest carrier.
export const DISTRICTS: District[] = [
  { id: "colombo", en: "Colombo", si: "කොළඹ", ta: "கொழும்பு", lat: 6.93, lng: 79.86 },
  { id: "gampaha", en: "Gampaha", si: "ගම්පහ", ta: "கம்பஹா", lat: 7.09, lng: 79.99 },
  { id: "kalutara", en: "Kalutara", si: "කළුතර", ta: "களுத்துறை", lat: 6.58, lng: 79.96 },
  { id: "kandy", en: "Kandy", si: "මහනුවර", ta: "கண்டி", lat: 7.29, lng: 80.63 },
  { id: "matale", en: "Matale", si: "මාතලේ", ta: "மாத்தளை", lat: 7.47, lng: 80.62 },
  { id: "nuwara-eliya", en: "Nuwara Eliya", si: "නුවරඑළිය", ta: "நுவரெலியா", lat: 6.97, lng: 80.77 },
  { id: "galle", en: "Galle", si: "ගාල්ල", ta: "காலி", lat: 6.05, lng: 80.22 },
  { id: "matara", en: "Matara", si: "මාතර", ta: "மாத்தறை", lat: 5.95, lng: 80.54 },
  { id: "hambantota", en: "Hambantota", si: "හම්බන්තොට", ta: "அம்பாந்தோட்டை", lat: 6.12, lng: 81.12 },
  { id: "jaffna", en: "Jaffna", si: "යාපනය", ta: "யாழ்ப்பாணம்", lat: 9.66, lng: 80.02 },
  { id: "kilinochchi", en: "Kilinochchi", si: "කිලිනොච්චිය", ta: "கிளிநொச்சி", lat: 9.38, lng: 80.4 },
  { id: "mannar", en: "Mannar", si: "මන්නාරම", ta: "மன்னார்", lat: 8.98, lng: 79.91 },
  { id: "vavuniya", en: "Vavuniya", si: "වවුනියාව", ta: "வவுனியா", lat: 8.75, lng: 80.5 },
  { id: "mullaitivu", en: "Mullaitivu", si: "මුලතිව්", ta: "முல்லைத்தீவு", lat: 9.27, lng: 80.81 },
  { id: "batticaloa", en: "Batticaloa", si: "මඩකලපුව", ta: "மட்டக்களப்பு", lat: 7.73, lng: 81.69 },
  { id: "ampara", en: "Ampara", si: "අම්පාර", ta: "அம்பாறை", lat: 7.3, lng: 81.67 },
  { id: "trincomalee", en: "Trincomalee", si: "ත්‍රිකුණාමලය", ta: "திருகோணமலை", lat: 8.58, lng: 81.23 },
  { id: "kurunegala", en: "Kurunegala", si: "කුරුණෑගල", ta: "குருநாகல்", lat: 7.49, lng: 80.36 },
  { id: "puttalam", en: "Puttalam", si: "පුත්තලම", ta: "புத்தளம்", lat: 8.03, lng: 79.83 },
  { id: "anuradhapura", en: "Anuradhapura", si: "අනුරාධපුරය", ta: "அனுராதபுரம்", lat: 8.31, lng: 80.41 },
  { id: "polonnaruwa", en: "Polonnaruwa", si: "පොළොන්නරුව", ta: "பொலன்னறுவை", lat: 7.94, lng: 81.0 },
  { id: "badulla", en: "Badulla", si: "බදුල්ල", ta: "பதுளை", lat: 6.99, lng: 81.06 },
  { id: "moneragala", en: "Monaragala", si: "මොණරාගල", ta: "மொணராகலை", lat: 6.87, lng: 81.35 },
  { id: "ratnapura", en: "Ratnapura", si: "රත්නපුර", ta: "இரத்தினபுரி", lat: 6.68, lng: 80.4 },
  { id: "kegalle", en: "Kegalle", si: "කෑගල්ල", ta: "கேகாலை", lat: 7.25, lng: 80.35 },
];
export const districtById = (id: string) => DISTRICTS.find((d) => d.id === id);

export function kmBetween(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const r = Math.PI / 180, dLat = (b.lat - a.lat) * r, dLng = (b.lng - a.lng) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLng / 2) ** 2;
  return Math.round(12742 * Math.asin(Math.sqrt(h)));
}
