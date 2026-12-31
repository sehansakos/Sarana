export const LANGS = ["si", "en", "ta"] as const;
export type Lang = (typeof LANGS)[number];
export const isLang = (s: string): s is Lang => (LANGS as readonly string[]).includes(s);
/** Fills {name} gaps in a sentence. */
export const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ""));

const en = {
  metaTitle: "24-hour vehicle carrier service in Sri Lanka",
  metaDesc: "Vehicle broken down or in an accident? A carrier comes to you, day or night, anywhere in Sri Lanka. Yearly membership available.",
  langName: "Language", cur: "Rs",
  nav: { home: "Home", about: "About", plans: "Membership", map: "Areas", join: "Register", events: "News", contact: "Contact", menu: "Menu" },
  hero: {
    title: "Vehicle stopped? We’ll come and carry it.",
    text: "Day or night, anywhere in Sri Lanka, a carrier takes your vehicle to the garage or home you choose.",
    call: "Call now", send: "Send my location", truck: "A carrier truck with a car loaded on its bed",
  },
  check: {
    title: "Is your vehicle covered?", vehicle: "Vehicle number", phone: "Phone number on the membership", button: "Check",
    active: "{plan} membership is active until {date}.", future: "{plan} membership is paid. Cover starts on {date}.",
    expired: "This membership ended on {date}. Call us to renew it.",
    none: "No membership matches that vehicle and phone number. Check both, or register below.",
  },
  story: {
    title: "Rain, an empty road, and the engine will not start.",
    text: "It can happen on the way to work or at the end of a long trip. Finding a truck you can trust is hard when you are the one standing on the roadside. Call {brand} and we find the carrier, tell you who is coming and take the vehicle where you want it.",
    note: "Don’t try to pull the vehicle on your own. Tell us first.",
  },
  about: {
    title: "About {brand}", mission: "What we do every day", missionText: "We connect drivers in trouble with a suitable carrier, state the price openly and handle every vehicle with care.",
    vision: "Where we want to be", visionText: "A Sri Lanka where no driver in any district is left on the road without help.", message: "A message from our director",
  },
  benefits: {
    title: "What members get",
    items: [
      ["Help at any hour", "The hotline is open on weekdays, weekends and holidays, day and night."],
      ["No carrying fee", "Trips within your plan’s free distance cost nothing extra."],
      ["Every district", "If no carrier is close to you, we send one from the next district."],
      ["Secured before we move", "The driver straps your vehicle down and checks it before the truck leaves."],
      ["You know who is coming", "You see the driver’s name, phone number and truck number before the carrier arrives."],
    ],
  },
  who: { title: "Who is it for?", items: ["People who use their vehicle every day", "Drivers who often travel outstation", "Businesses that run several vehicles"], vehicles: "Vehicles we carry" },
  how: {
    title: "What happens when you call",
    steps: [
      ["Get to a safe place", "Move off the road if the vehicle still rolls. Turn on the hazard lights and stand well away from traffic."],
      ["Call or send your location", "Tell us where you are, your vehicle number and what went wrong."],
      ["Follow the carrier", "You get a link that shows who is coming, their phone number and the expected time."],
      ["Choose where it goes", "We take the vehicle to your garage, your home or a partner garage nearby."],
    ],
  },
  plans: {
    eyebrow: "Annual membership fee", title: "Paid just once a year.", choose: "Get this membership",
    noteBasic: "Eligibility and extra-kilometre charges are subject to terms and conditions.",
    note: "Cover, eligibility, extra-kilometre charges and insurance benefits are subject to terms and conditions.", limit: "The carrier service is limited to {km} km.",
    none: "No membership?", noneText: "You can still call. A trip costs Rs {fee} to start, plus Rs {rate} per km. We agree the price with you before the carrier leaves.",
    extra: "Beyond the free distance, members pay Rs {rate} per km.",
  },
  map: {
    title: "Carriers near you", text: "Choose a district to see who can reach you there.",
    carriers: "carriers", garages: "partner garages", all: "All districts", none: "No carrier is based here yet. We send one from the nearest district.",
    empty: "Carriers are being registered now. Please call and we will tell you who can reach you.", credit: "Map",
  },
  join: {
    title: "Register", text: "Send the form and we will call you back.",
    tabs: { member: "Vehicle owner", carrier: "Carrier owner", garage: "Garage" },
    intro: {
      member: "Get a yearly membership for your vehicle.",
      carrier: "Take jobs with your carrier truck.",
      garage: "Receive vehicles from our customers.",
    },
    you: "Your details", vehicle: "Vehicle", carrier: "Carrier truck", garage: "Garage",
    name: "Full name", phone: "Phone number", email: "Email", district: "District", address: "Address", optional: "optional", select: "Select",
    vehicleNo: "Vehicle number", type: "Type", make: "Make", model: "Model", year: "Year", plan: "Membership",
    business: "Business name", capacity: "Capacity (kg)", areas: "Areas you cover", garageName: "Garage name", hours: "Opening hours", services: "Services you offer",
    agree: "I agree that you may call me and keep these details to handle this request.", privacy: "Privacy",
    send: "Send", sending: "Sending…",
    done: "We have your details", doneText: "Your reference is {ref}. We will call {phone}.", again: "Send another",
  },
  help: {
    title: "Get a carrier", text: "In a hurry? Calling is fastest.",
    danger: "If anyone is hurt, call 1990 for an ambulance or 119 for the police first.",
    where: "Where are you?", locate: "Use my location", locating: "Finding you…", located: "Location added (within about {m} m)",
    remove: "Remove", noLocation: "We could not get your location. Describe the place below instead.",
    place: "Place or landmark", placeHint: "Road, town, km post or a nearby shop",
    problem: "What happened?", destination: "Where should we take it?", destinationHint: "Garage name or address",
    note: "Anything else we should know", send: "Request a carrier",
  },
  track: {
    title: "Your carrier", code: "Job", refresh: "This page updates by itself.",
    steps: { new: "Request received", assigned: "Carrier chosen", enroute: "On the way to you", arrived: "At your vehicle", loaded: "Vehicle loaded", done: "Delivered", cancelled: "Cancelled" },
    wait: "We are choosing a carrier now and will call you soon.", eta: "Expected in about {m} minutes", carrier: "Your carrier", callDriver: "Call the driver", callUs: "Call our office", keep: "Keep this page open or save the link.",
  },
  card: { title: "Membership card", valid: "Valid until", from: "Starts on", plan: "Plan", active: "Active", expired: "Expired", future: "Not started", cancelled: "Cancelled", show: "Show this card to the driver.", help: "I need a carrier" },
  driver: {
    title: "Carrier job", customer: "Customer", problem: "Problem", from: "Pick up", to: "Take to", map: "Open in Google Maps", call: "Call customer",
    next: { assigned: "I have left", enroute: "I have arrived", arrived: "Vehicle is loaded", loaded: "Vehicle is delivered" },
    finished: "This job is finished. Thank you.", closed: "This job is no longer yours. Call the office if you have questions.",
  },
  events: { title: "News", all: "All news", none: "No news yet.", back: "Back to news" },
  faq: {
    title: "Common questions",
    items: [
      ["Which vehicles do you carry?", "Cars, vans, SUVs, cabs, three-wheelers, motorcycles and small lorries."],
      ["Can I use the membership for another vehicle?", "No. Each membership is tied to one vehicle number, so the driver can check it on the road."],
      ["What if I sell the vehicle?", "Call us. We can change the membership to your new vehicle for the days that remain."],
      ["How long does a carrier take?", "It depends on where you are, the traffic and the weather. We give you an expected time when a carrier is chosen."],
    ],
  },
  contact: { title: "Contact", whatsapp: "WhatsApp", email: "Email", office: "Office", hello: "Hello, I need a carrier.", staff: "Staff sign in", terms: "Terms", privacy: "Privacy", hotline: "24-hour hotline" },
  vehicles: { car: "Car", van: "Van", suv: "SUV / jeep", cab: "Cab / pickup", three_wheeler: "Three-wheeler", motorcycle: "Motorcycle", small_lorry: "Small lorry" } as Record<string, string>,
  carriers: { flatbed: "Flatbed", wheel_lift: "Wheel lift", crane: "Crane truck" } as Record<string, string>,
  problems: { breakdown: "Engine or breakdown", accident: "Accident", tyre: "Tyre", battery: "Battery", fuel: "Out of fuel", stuck: "Stuck off the road", other: "Something else" } as Record<string, string>,
  errors: {
    required: "Fill this in.", name: "Enter your name.", phone: "Enter a Sri Lankan number, such as 077 123 4567.", email: "Check the email address.",
    district: "Choose a district.", vehicle: "Enter the number as on the plate, such as CAB-1234.", choose: "Choose one.", agree: "Tick this so we can call you.",
    place: "Use your location or describe the place.", check: "Some details need fixing.", limit: "Too many tries. Please wait a few minutes or call us.", failed: "That did not go through. Please try again or call us.",
  } as Record<string, string>,
  sms: {
    created: "{brand}: we have your request {code}. Follow it here: {url}",
    assigned: "{brand}: {driver} is coming for your vehicle. Phone {phone}. {url}",
    arrived: "{brand}: the carrier has reached you. Phone {phone}.",
  },
  notFound: { title: "This page does not exist", text: "The link may be old. Go to the home page, or call us if you need a carrier now.", home: "Go to the home page" },
  legal: {
    updated: "These terms apply from the day you join.",
    terms: [
      ["What the membership gives", "One carrier trip each time your registered vehicle cannot be driven, day or night. The free distance on your plan is counted from where the vehicle is picked up to where it is delivered."],
      ["Beyond the free distance", "Each extra kilometre costs Rs {rate}. We tell you the price before the trip begins."],
      ["Which vehicle", "The membership belongs to one vehicle number. The driver may ask to see the vehicle and its registration."],
      ["When cover begins", "Cover starts on the date printed on your membership card and lasts one year."],
      ["Arrival time", "Any time we give is an estimate. Traffic, weather and distance can change it."],
      ["When we may not be able to help", "We may refuse a trip if loading is unsafe, if the road is closed, or if the police need the vehicle to stay where it is."],
      ["Belongings", "Please take valuables with you before the vehicle is loaded."],
      ["Insurance", "The membership itself is a carrier service, not an insurance policy. If your plan includes insurance, the insurer provides that cover and its policy conditions apply."],
    ],
    privacy: [
      ["What we keep", "Your name, phone number, address, vehicle details, and the location you choose to send when you ask for a carrier."],
      ["Why", "To register your vehicle, send a carrier, call you about your request and keep payment records."],
      ["Who sees it", "Our staff, and the carrier driver sent to your vehicle. The driver sees only the job. We do not sell your details."],
      ["How long", "Membership and payment records are kept as long as the law requires. Other requests are deleted when they are no longer needed."],
      ["Your choice", "Call or write to us to see, correct or delete your details."],
    ],
  },
};
export type Dict = typeof en;

const si: Dict = {
  metaTitle: "ශ්‍රී ලංකාව පුරා පැය 24 වාහන කැරියර් සේවාව",
  metaDesc: "වාහනය කැඩුණාද, අනතුරක්ද? දිවා රාත්‍රී ඕනෑම වෙලාවක, ලංකාවේ ඕනෑම තැනකට කැරියර් රථයක් එවනවා. වාර්ෂික සාමාජිකත්වය ලබාගන්න.",
  langName: "භාෂාව", cur: "රු.",
  nav: { home: "මුල් පිටුව", about: "අප ගැන", plans: "සාමාජිකත්වය", map: "ප්‍රදේශ", join: "ලියාපදිංචිය", events: "පුවත්", contact: "සම්බන්ධ වන්න", menu: "මෙනුව" },
  hero: {
    title: "මාර්ගයේදී වාහනය නතර වුවහොත්, {brand} ඔබ සමඟයි.",
    text: "වාර්ෂික සාමාජිකත්වයක් ලබාගන්න. පැය 24 පුරා, දිවයිනේ ඕනෑම ප්‍රදේශයක සිට ඔබ තෝරන ගරාජයට හෝ නිවසට අපි වාහනය ප්‍රවාහනය කරනවා.",
    call: "Hotline අමතන්න", send: "මගේ ස්ථානය එවන්න", truck: "මෝටර් රථයක් පටවාගත් කැරියර් රථයක්",
  },
  check: {
    title: "ඔබේ වාහනයට සාමාජිකත්වය තියෙනවද?", vehicle: "වාහන අංකය", phone: "සාමාජිකත්වයට දුන් දුරකථන අංකය", button: "බලන්න",
    active: "{plan} සාමාජිකත්වය {date} දක්වා වලංගුයි.", future: "{plan} සාමාජිකත්වයට ගෙවා තිබෙනවා. {date} සිට ක්‍රියාත්මක වෙනවා.",
    expired: "මෙම සාමාජිකත්වය {date} දින අවසන් වුණා. අලුත් කරගන්න අපට කතා කරන්න.",
    none: "මේ වාහන අංකයට සහ දුරකථන අංකයට ගැළපෙන සාමාජිකත්වයක් නැහැ. අංක දෙක නැවත බලන්න, නැත්නම් පහළින් ලියාපදිංචි වන්න.",
  },
  story: {
    title: "වැසි දිනක, පාළු මාර්ගයක, වාහනය පණ නොගැන්වුණොත්?",
    text: "රැකියාවට යන අතරතුර හෝ දිගු ගමනක් අවසානයේ මෙවැනි දෙයක් සිදු විය හැකියි. මාර්ගය අසල සිට විශ්වාසවන්ත කැරියර් රථයක් සොයාගැනීම පහසු නැහැ. {brand} අමතන්න. සුදුසු කැරියර් රථය සොයාදීමත්, රියදුරුගේ විස්තර ඔබට දැනුම් දීමත්, වාහනය ඔබ කියන ස්ථානයට භාර දීමත් අපි කරනවා.",
    note: "තනිවම වාහනය ඇදගෙන යාමට උත්සාහ නොකරන්න. පළමුව අපට දන්වන්න.",
  },
  about: {
    title: "{brand} ගැන", mission: "අපගේ මෙහෙවර", missionText: "අසරණ වූ රියදුරන් සුදුසු කැරියර් රථයක් සමඟ සම්බන්ධ කිරීම, ගාස්තු කල්තියා පැහැදිලිව දැනුම් දීම සහ සෑම වාහනයක්ම අපේම එකක් ලෙස රැකබලා ගැනීම.",
    vision: "අපගේ දැක්ම", visionText: "කුමන දිස්ත්‍රික්කයක වුවත්, උදව් නොමැතිව මාර්ගයේ සිරවන රියදුරෙක් නැති ලංකාවක්.", message: "අධ්‍යක්ෂතුමාගේ පණිවිඩය",
  },
  benefits: {
    title: "සාමාජික ප්‍රතිලාභ",
    items: [
      ["ඕනෑම වේලාවක සහාය", "සතියේ දින, සති අන්ත සහ නිවාඩු දිනවල, දිවා රාත්‍රී දෙකේම අපට කතා කළ හැකියි."],
      ["ප්‍රවාහන ගාස්තු නැත", "ඔබේ සැලැස්මේ නොමිලේ දුර සීමාව ඇතුළත ගමන් සඳහා අමතර ගෙවීමක් නැහැ."],
      ["සියලු දිස්ත්‍රික්ක සඳහා", "ඔබ අසල කැරියර් රථයක් නොමැති නම්, යාබද දිස්ත්‍රික්කයකින් එකක් එවනවා."],
      ["පිටත් වීමට පෙර පරීක්ෂාව", "රියදුරු වාහනය පටිවලින් තදින් බැඳ, නැවත පරීක්ෂා කර ගමන ආරම්භ කරනවා."],
      ["රියදුරු කවුදැයි කල්තියා දැනගන්න", "ඔහුගේ නම, දුරකථන අංකය සහ රථයේ අංකය පැමිණීමට පෙර ඔබට පෙනෙනවා."],
    ],
  },
  who: { title: "සාමාජිකත්වය සුදුසු වන්නේ කාටද?", items: ["දිනපතා වාහනය භාවිත කරන අයට", "නිතර දුර බැහැර ගමන් කරන රියදුරන්ට", "වාහන කිහිපයක් ඇති ව්‍යාපාර සඳහා"], vehicles: "අප ප්‍රවාහනය කරන වාහන" },
  how: {
    title: "සහාය ලබාගන්නා ආකාරය",
    steps: [
      ["ආරක්ෂිත ස්ථානයකට යන්න", "වාහනය තල්ලු කළ හැකි නම් මාර්ගයෙන් ඉවත් කරන්න. අනතුරු සංඥා ලයිට් දල්වා, වාහන ගමන් කරන පැත්තෙන් ඈත්ව සිටින්න."],
      ["අප අමතන්න, නැතහොත් ස්ථානය එවන්න", "ඔබේ පිහිටීම, වාහන අංකය සහ ගැටලුව දන්වන්න."],
      ["කැරියර් රථයේ ගමන බලන්න", "රියදුරුගේ නම, දුරකථන අංකය සහ පැමිණෙන වේලාව පෙන්වන සබැඳියක් ඔබට ලැබෙනවා."],
      ["භාර දෙන ස්ථානය තෝරන්න", "ඔබේ ගරාජයට, නිවසට හෝ අපගේ හවුල්කාර ගරාජයකට වාහනය භාර දෙනවා."],
    ],
  },
  plans: {
    eyebrow: "වාර්ෂික සාමාජිකත්ව ගාස්තුව", title: "වසරකට එක් වරක් පමණයි.", choose: "මෙම සාමාජිකත්වය ලබාගන්න",
    noteBasic: "සුදුසුකම් සහ අමතර කිලෝමීටර ගාස්තු නියමයන් හා කොන්දේසිවලට යටත් වේ.",
    note: "ආවරණය, සුදුසුකම්, අමතර කිලෝමීටර ගාස්තු සහ රක්ෂණ ප්‍රතිලාභ නියමයන් හා කොන්දේසිවලට යටත් වේ.", limit: "කැරියර් පහසුකම කිලෝමීටර {km}කට සීමා වේ.",
    none: "සාමාජිකත්වයක් නැද්ද?", noneText: "ඒත් කතා කරන්න පුළුවන්. ගමනකට මූලික ගාස්තුව රු. {fee}යි, කිලෝමීටරයකට රු. {rate}යි. කැරියර් එක පිටත් වෙන්න කලින් ගාස්තුව ඔබත් එක්ක එකඟ වෙනවා.",
    extra: "නොමිලේ දෙන දුරට වඩා යන සෑම කිලෝමීටරයකටම සාමාජිකයන් රු. {rate}ක් ගෙවනවා.",
  },
  map: {
    title: "ඔබ ළඟ ඉන්න කැරියර් රථ", text: "ඔබට එන්න පුළුවන් කාටද කියා බලන්න දිස්ත්‍රික්කයක් තෝරන්න.",
    carriers: "කැරියර් රථ", garages: "හවුල්කාර ගරාජ", all: "සියලු දිස්ත්‍රික්ක", none: "මෙහි තවම කැරියර් රථයක් නැහැ. ළඟම දිස්ත්‍රික්කයෙන් එකක් එවනවා.",
    empty: "කැරියර් රථ දැන් ලියාපදිංචි කරමින් සිටිනවා. ඔබට එන්න පුළුවන් කාටද කියා දැනගන්න අපට කතා කරන්න.", credit: "සිතියම",
  },
  join: {
    title: "ලියාපදිංචි වන්න", text: "පෝරමය එවන්න. අපි ඔබට කතා කරන්නම්.",
    tabs: { member: "වාහන හිමියන්", carrier: "කැරියර් හිමියන්", garage: "ගරාජ්" },
    intro: { member: "ඔබේ වාහනයට වාර්ෂික සාමාජිකත්වයක් ගන්න.", carrier: "ඔබේ කැරියර් රථයට වැඩ ලබාගන්න.", garage: "අපේ පාරිභෝගිකයන්ගේ වාහන ඔබේ ගරාජයට ලබාගන්න." },
    you: "ඔබේ විස්තර", vehicle: "වාහනයේ විස්තර", carrier: "කැරියර් රථයේ විස්තර", garage: "ගරාජයේ විස්තර",
    name: "සම්පූර්ණ නම", phone: "දුරකථන අංකය", email: "ඊමේල් ලිපිනය", district: "දිස්ත්‍රික්කය", address: "ලිපිනය", optional: "අනිවාර්ය නොවේ", select: "තෝරන්න",
    vehicleNo: "වාහන අංකය", type: "වර්ගය", make: "වාහනයේ සමාගම", model: "මොඩලය", year: "නිෂ්පාදිත වර්ෂය", plan: "සාමාජිකත්වය",
    business: "ව්‍යාපාරයේ නම", capacity: "ධාරිතාව (කි.ග්‍රෑ.)", areas: "ඔබ යන ප්‍රදේශ", garageName: "ගරාජයේ නම", hours: "විවෘත වෙලාවන්", services: "ඔබ කරන සේවා",
    agree: "මේ ඉල්ලීම සඳහා මට කතා කිරීමටත්, මේ විස්තර තබාගැනීමටත් මම එකඟයි.", privacy: "පෞද්ගලිකත්වය",
    send: "එවන්න", sending: "යවමින්…",
    done: "ඔබේ විස්තර ලැබුණා", doneText: "ඔබේ යොමු අංකය {ref}. අපි {phone} අංකයට කතා කරන්නම්.", again: "තව එකක් එවන්න",
  },
  help: {
    title: "කැරියර් එකක් ගෙන්වාගන්න", text: "ඉක්මන් නම්, කතා කරන එක තමයි වේගවත්ම විදිය.",
    danger: "කාට හරි තුවාල නම්, මුලින්ම ගිලන් රථයට 1990 හෝ පොලිසියට 119 අමතන්න.",
    where: "ඔබ ඉන්නේ කොහෙද?", locate: "මගේ ස්ථානය යොදන්න", locating: "ස්ථානය සොයමින්…", located: "ස්ථානය එකතු කළා (මීටර් {m}ක් පමණ ඇතුළත)",
    remove: "ඉවත් කරන්න", noLocation: "ඔබේ ස්ථානය ගන්න බැරි වුණා. පහළින් තැන විස්තර කරන්න.",
    place: "තැන හෝ ළඟ ඇති සලකුණක්", placeHint: "පාර, නගරය, කි.මී. කණුව හෝ ළඟ කඩයක්",
    problem: "මොකද වුණේ?", destination: "කොහාටද ගෙනියන්න ඕනේ?", destinationHint: "ගරාජයේ නම හෝ ලිපිනය",
    note: "අප දැනගත යුතු තව දෙයක්", send: "කැරියර් එකක් ඉල්ලන්න",
  },
  track: {
    title: "ඔබේ කැරියර් රථය", code: "අංකය", refresh: "මේ පිටුව ඉබේම අලුත් වෙනවා.",
    steps: { new: "ඉල්ලීම ලැබුණා", assigned: "කැරියර් එකක් තෝරාගත්තා", enroute: "ඔබ ළඟට එනවා", arrived: "ඔබේ වාහනය ළඟට ආවා", loaded: "වාහනය පටවාගත්තා", done: "භාර දුන්නා", cancelled: "අවලංගු කළා" },
    wait: "අපි දැන් කැරියර් එකක් තෝරනවා. ඉක්මනින් කතා කරන්නම්.", eta: "තව විනාඩි {m}කින් පමණ එයි", carrier: "ඔබේ කැරියර් රථය", callDriver: "රියදුරුට කතා කරන්න", callUs: "කාර්යාලයට කතා කරන්න", keep: "මේ පිටුව විවෘතව තියාගන්න, නැත්නම් ලින්ක් එක සුරකින්න.",
  },
  card: { title: "සාමාජික කාඩ්පත", valid: "වලංගු දිනය", from: "ආරම්භ දිනය", plan: "සැලැස්ම", active: "වලංගුයි", expired: "කල් ඉකුත් වුණා", future: "තවම ආරම්භ වී නැහැ", cancelled: "අවලංගුයි", show: "මේ කාඩ්පත රියදුරුට පෙන්වන්න.", help: "මට කැරියර් එකක් ඕනේ" },
  driver: {
    title: "කැරියර් වැඩය", customer: "පාරිභෝගිකයා", problem: "ගැටලුව", from: "ගන්න තැන", to: "ගෙනයන තැන", map: "Google Maps වල බලන්න", call: "පාරිභෝගිකයාට කතා කරන්න",
    next: { assigned: "මම පිටත් වුණා", enroute: "මම ආවා", arrived: "වාහනය පැටෙව්වා", loaded: "වාහනය භාර දුන්නා" },
    finished: "මේ වැඩය අවසන්. ස්තූතියි.", closed: "මේ වැඩය දැන් ඔබට අයිති නැහැ. ප්‍රශ්නයක් ඇත්නම් කාර්යාලයට කතා කරන්න.",
  },
  events: { title: "නවතම පුවත්", all: "සියලු පුවත්", none: "තවම පුවත් නැහැ.", back: "පුවත් වෙත" },
  faq: {
    title: "නිතර අහන ප්‍රශ්න",
    items: [
      ["ගෙනියන්නේ මොන වාහනද?", "කාර්, වෑන්, SUV, කැබ්, ත්‍රීවීල්, මෝටර් සයිකල් සහ කුඩා ලොරි."],
      ["සාමාජිකත්වය වෙන වාහනයකට පාවිච්චි කරන්න පුළුවන්ද?", "බැහැ. එක සාමාජිකත්වයක් එක වාහන අංකයකට පමණයි. පාරේදී රියදුරු එය පරීක්ෂා කරනවා."],
      ["වාහනය විකුණුවොත්?", "අපට කතා කරන්න. ඉතිරි දින ගණනට සාමාජිකත්වය ඔබේ අලුත් වාහනයට මාරු කරන්න පුළුවන්."],
      ["කැරියර් එකක් එන්න කොච්චර වෙලා යනවද?", "ඔබ ඉන්න තැන, වාහන තදබදය සහ කාලගුණය අනුව වෙනස් වෙනවා. කැරියර් එකක් තේරූ විට එන වෙලාව කියනවා."],
    ],
  },
  contact: { title: "සම්බන්ධ වන්න", whatsapp: "WhatsApp", email: "ඊමේල්", office: "ප්‍රධාන කාර්යාලය", hello: "ආයුබෝවන්, මට කැරියර් එකක් ඕනේ.", staff: "කාර්ය මණ්ඩල පිවිසුම", terms: "කොන්දේසි", privacy: "පෞද්ගලිකත්වය", hotline: "පැය 24 Hotline" },
  vehicles: { car: "කාර්", van: "වෑන්", suv: "SUV / ජීප්", cab: "කැබ්", three_wheeler: "ත්‍රීවීල්", motorcycle: "මෝටර් සයිකල්", small_lorry: "කුඩා ලොරි" },
  carriers: { flatbed: "Flatbed", wheel_lift: "Wheel lift", crane: "ක්‍රේන් රථ" },
  problems: { breakdown: "එන්ජිම හෝ කැඩීමක්", accident: "අනතුරක්", tyre: "ටයරය", battery: "බැටරිය", fuel: "ඉන්ධන ඉවරයි", stuck: "පාරෙන් පිටට ගිහින් හිරවෙලා", other: "වෙන දෙයක්" },
  errors: {
    required: "මෙය පුරවන්න.", name: "ඔබේ නම ලියන්න.", phone: "077 123 4567 වගේ ශ්‍රී ලංකා අංකයක් ලියන්න.", email: "ඊමේල් ලිපිනය නැවත බලන්න.",
    district: "දිස්ත්‍රික්කයක් තෝරන්න.", vehicle: "තහඩුවේ ඇති විදියට අංකය ලියන්න. උදා: CAB-1234", choose: "එකක් තෝරන්න.", agree: "අපට කතා කරන්න මෙය සලකුණු කරන්න.",
    place: "ඔබේ ස්ථානය යොදන්න, නැත්නම් තැන විස්තර කරන්න.", check: "විස්තර කිහිපයක් නිවැරදි කරන්න.", limit: "වාර ගණන වැඩියි. විනාඩි කිහිපයකින් උත්සාහ කරන්න, නැත්නම් කතා කරන්න.", failed: "එය යැවුණේ නැහැ. නැවත උත්සාහ කරන්න, නැත්නම් කතා කරන්න.",
  },
  sms: {
    created: "{brand}: ඔබේ ඉල්ලීම {code} ලැබුණා. මෙතැනින් බලන්න: {url}",
    assigned: "{brand}: {driver} ඔබේ වාහනය ගන්න එනවා. දුරකථන {phone}. {url}",
    arrived: "{brand}: කැරියර් රථය ඔබ ළඟට ආවා. දුරකථන {phone}.",
  },
  notFound: { title: "මේ පිටුව නැහැ", text: "ලින්ක් එක පරණ එකක් වෙන්න පුළුවන්. මුල් පිටුවට යන්න, නැත්නම් දැන්ම කැරියර් එකක් ඕනේ නම් කතා කරන්න.", home: "මුල් පිටුවට" },
  legal: {
    updated: "ඔබ එකතු වන දින සිට මේ කොන්දේසි අදාළයි.",
    terms: [
      ["සාමාජිකත්වයෙන් ලැබෙන දේ", "ලියාපදිංචි කළ වාහනය පදවන්න බැරි වූ හැම වෙලාවකම, දිවා රාත්‍රී එක් කැරියර් ගමනක්. නොමිලේ දෙන දුර ගණන් කරන්නේ වාහනය ගන්නා තැන සිට භාර දෙන තැන දක්වායි."],
      ["නොමිලේ දෙන දුරට වඩා", "අමතර සෑම කිලෝමීටරයකටම රු. {rate}ක් අය කෙරෙනවා. ගමන පටන් ගන්න කලින් ගාස්තුව කියනවා."],
      ["අදාළ වාහනය", "සාමාජිකත්වය එක් වාහන අංකයකට අයිතියි. රියදුරු වාහනය සහ එහි ලියාපදිංචි සහතිකය බලන්න ඉල්ලන්න පුළුවන්."],
      ["ආරම්භ වන දිනය", "සාමාජික කාඩ්පතේ ඇති දිනයේ සිට වසරක් වලංගුයි."],
      ["එන වෙලාව", "අප කියන වෙලාව ඇස්තමේන්තුවක් පමණයි. වාහන තදබදය, කාලගුණය සහ දුර අනුව වෙනස් වෙන්න පුළුවන්."],
      ["උදව් කරන්න බැරි වෙන අවස්ථා", "වාහනය පැටවීම අනාරක්ෂිත නම්, පාර වසා ඇත්නම් හෝ වාහනය එතැනම තියන්න පොලිසිය කියනවා නම් ගමන ප්‍රතික්ෂේප වෙන්න පුළුවන්."],
      ["ඔබේ බඩු", "වාහනය පටවන්න කලින් වටිනා දේවල් ඔබ ළඟට ගන්න."],
      ["රක්ෂණය", "සාමාජිකත්වය යනු කැරියර් සේවාවක් මිස රක්ෂණ ඔප්පුවක් නොවෙයි. ඔබේ සැලැස්මට රක්ෂණාවරණයක් ඇතුළත් නම්, එය ලබා දෙන්නේ රක්ෂණ සමාගමයි. එහි ඔප්පුවේ කොන්දේසි අදාළ වෙනවා."],
    ],
    privacy: [
      ["අප තබාගන්නා දේ", "ඔබේ නම, දුරකථන අංකය, ලිපිනය, වාහනයේ විස්තර සහ කැරියර් එකක් ඉල්ලන විට ඔබ එවන ස්ථානය."],
      ["ඇයි", "වාහනය ලියාපදිංචි කරන්න, කැරියර් එකක් එවන්න, ඔබේ ඉල්ලීම ගැන කතා කරන්න සහ ගෙවීම් වාර්තා තියාගන්න."],
      ["බලන්න පුළුවන් කාටද", "අපේ කාර්ය මණ්ඩලයට සහ ඔබේ වාහනයට එවන රියදුරුට. රියදුරුට පෙනෙන්නේ එම වැඩය පමණයි. ඔබේ විස්තර අප විකුණන්නේ නැහැ."],
      ["කොපමණ කලක්ද", "සාමාජිකත්ව සහ ගෙවීම් වාර්තා නීතියෙන් නියම කාලය දක්වා තබාගන්නවා. අනෙක් ඉල්ලීම් අවශ්‍ය නැති වූ විට මකනවා."],
      ["ඔබේ තීරණය", "ඔබේ විස්තර බලන්න, නිවැරදි කරන්න හෝ මකන්න අපට කතා කරන්න, නැත්නම් ලියන්න."],
    ],
  },
};

const ta: Dict = {
  metaTitle: "இலங்கை முழுவதும் 24 மணி நேர வாகன கேரியர் சேவை",
  metaDesc: "வாகனம் பழுதடைந்ததா, விபத்தா? இரவு பகல் எந்நேரமும், இலங்கையில் எங்கும் கேரியர் வரும். வருடாந்த உறுப்புரிமை பெறலாம்.",
  langName: "மொழி", cur: "ரூ.",
  nav: { home: "முகப்பு", about: "எங்களைப் பற்றி", plans: "உறுப்புரிமை", map: "பகுதிகள்", join: "பதிவு", events: "செய்திகள்", contact: "தொடர்பு", menu: "பட்டியல்" },
  hero: {
    title: "வாகனம் நின்றுவிட்டதா? நாங்கள் வந்து ஏற்றிச் செல்கிறோம்.",
    text: "இரவும் பகலும், இலங்கையில் எங்கிருந்தும், நீங்கள் சொல்லும் கராஜுக்கோ வீட்டுக்கோ வாகனத்தைக் கொண்டு செல்கிறோம்.",
    call: "இப்போது அழையுங்கள்", send: "என் இடத்தை அனுப்பு", truck: "காரை ஏற்றிய கேரியர் லொறி",
  },
  check: {
    title: "உங்கள் வாகனத்துக்கு உறுப்புரிமை உள்ளதா?", vehicle: "வாகன இலக்கம்", phone: "உறுப்புரிமைக்குக் கொடுத்த தொலைபேசி எண்", button: "பார்க்க",
    active: "{plan} உறுப்புரிமை {date} வரை செல்லுபடியாகும்.", future: "{plan} உறுப்புரிமைக்குப் பணம் செலுத்தப்பட்டுள்ளது. {date} முதல் தொடங்கும்.",
    expired: "இந்த உறுப்புரிமை {date} அன்று முடிந்தது. புதுப்பிக்க எங்களை அழையுங்கள்.",
    none: "இந்த வாகன இலக்கத்துக்கும் தொலைபேசி எண்ணுக்கும் உறுப்புரிமை இல்லை. இரண்டையும் சரிபாருங்கள், அல்லது கீழே பதிவு செய்யுங்கள்.",
  },
  story: {
    title: "மழை நேரம், வெறிச்சோடிய வீதி, வாகனம் இயங்கவில்லை என்றால்?",
    text: "வேலைக்குச் செல்லும் வழியிலோ நீண்ட பயணத்தின் முடிவிலோ இது நடக்கலாம். வீதியோரம் நின்றுகொண்டு நம்பகமான கேரியரைத் தேடுவது எளிதல்ல. {brand} ஐ அழையுங்கள். கேரியரைக் கண்டுபிடித்து, யார் வருகிறார் என்று சொல்லி, நீங்கள் விரும்பும் இடத்துக்கு வாகனத்தைக் கொண்டு செல்வோம்.",
    note: "தனியாக வாகனத்தை இழுக்க முயல வேண்டாம். முதலில் எங்களிடம் சொல்லுங்கள்.",
  },
  about: {
    title: "{brand} பற்றி", mission: "நாங்கள் தினமும் செய்வது", missionText: "சிக்கலில் உள்ள சாரதிகளுக்குப் பொருத்தமான கேரியரைக் கண்டுபிடிக்கிறோம். கட்டணத்தை முன்கூட்டியே தெளிவாகச் சொல்கிறோம். ஒவ்வொரு வாகனத்தையும் கவனமாகக் கையாள்கிறோம்.",
    vision: "எங்கள் இலக்கு", visionText: "எந்த மாவட்டத்திலும் உதவியின்றி வீதியில் சிக்கித் தவிக்கும் சாரதி இல்லாத இலங்கை.", message: "எங்கள் பணிப்பாளரின் செய்தி",
  },
  benefits: {
    title: "உறுப்பினர்களுக்குக் கிடைப்பவை",
    items: [
      ["எந்த நேரமும் உதவி", "வார நாட்கள், வார இறுதி, விடுமுறை நாட்கள் எல்லாவற்றிலும் இரவும் பகலும் அழைக்கலாம்."],
      ["ஏற்றிச் செல்லக் கட்டணம் இல்லை", "உங்கள் திட்டத்தின் இலவச தூரத்துக்குள் மேலதிகமாக எதுவும் செலுத்த வேண்டியதில்லை."],
      ["எல்லா மாவட்டங்களுக்கும்", "அருகில் கேரியர் இல்லையென்றால், அடுத்த மாவட்டத்திலிருந்து அனுப்புவோம்."],
      ["புறப்படும் முன் பாதுகாப்பாகக் கட்டப்படும்", "சாரதி வாகனத்தைப் பட்டிகளால் இறுகக் கட்டி, சரிபார்த்த பின்பே புறப்படுவார்."],
      ["யார் வருகிறார் என்று தெரியும்", "சாரதியின் பெயர், தொலைபேசி எண், லொறி இலக்கம் ஆகியவற்றை அவர் வரும் முன்பே பார்க்கலாம்."],
    ],
  },
  who: { title: "இது யாருக்குப் பொருந்தும்?", items: ["தினமும் வாகனம் பயன்படுத்துவோருக்கு", "அடிக்கடி வெளியூர் செல்லும் சாரதிகளுக்கு", "பல வாகனங்கள் வைத்திருக்கும் வணிகங்களுக்கு"], vehicles: "நாங்கள் ஏற்றும் வாகனங்கள்" },
  how: {
    title: "நீங்கள் அழைத்ததும் நடப்பவை",
    steps: [
      ["பாதுகாப்பான இடத்துக்குச் செல்லுங்கள்", "வாகனம் நகர்ந்தால் வீதியோரம் ஒதுக்குங்கள். அபாய விளக்குகளைப் போட்டு, போக்குவரத்திலிருந்து விலகி நில்லுங்கள்."],
      ["அழையுங்கள் அல்லது இடத்தை அனுப்புங்கள்", "நீங்கள் இருக்கும் இடம், வாகன இலக்கம், என்ன நடந்தது என்பதைச் சொல்லுங்கள்."],
      ["கேரியர் வருவதைப் பாருங்கள்", "யார் வருகிறார், அவரின் தொலைபேசி எண், வரும் நேரம் ஆகியவற்றைக் காட்டும் இணைப்பு உங்களுக்குக் கிடைக்கும்."],
      ["எங்கே கொண்டு செல்வது என்று சொல்லுங்கள்", "உங்கள் கராஜ், வீடு அல்லது அருகிலுள்ள எங்கள் பங்காளர் கராஜுக்குக் கொண்டு செல்கிறோம்."],
    ],
  },
  plans: {
    eyebrow: "வருடாந்த உறுப்புரிமைக் கட்டணம்", title: "ஆண்டுக்கு ஒரு முறை மட்டுமே.", choose: "இந்த உறுப்புரிமையைப் பெறுங்கள்",
    noteBasic: "தகுதியும் மேலதிக கிலோமீட்டர் கட்டணங்களும் விதிமுறைகளுக்கும் நிபந்தனைகளுக்கும் உட்பட்டவை.",
    note: "சேவை உள்ளடக்கம், தகுதி, மேலதிக கிலோமீட்டர் கட்டணங்கள், காப்புறுதிப் பலன்கள் ஆகியவை விதிமுறைகளுக்கும் நிபந்தனைகளுக்கும் உட்பட்டவை.", limit: "கேரியர் வசதி {km} கிலோமீட்டருக்கு மட்டுப்படுத்தப்பட்டுள்ளது.",
    none: "உறுப்புரிமை இல்லையா?", noneText: "ஆனாலும் அழைக்கலாம். ஆரம்பக் கட்டணம் ரூ. {fee}, ஒரு கிலோமீட்டருக்கு ரூ. {rate}. கேரியர் புறப்படும் முன் கட்டணத்தை உங்களுடன் பேசி முடிவு செய்வோம்.",
    extra: "இலவச தூரத்துக்கு மேல், உறுப்பினர்கள் ஒரு கிலோமீட்டருக்கு ரூ. {rate} செலுத்துவர்.",
  },
  map: {
    title: "உங்கள் அருகிலுள்ள கேரியர்கள்", text: "உங்களிடம் யார் வரலாம் என்று பார்க்க ஒரு மாவட்டத்தைத் தேர்ந்தெடுங்கள்.",
    carriers: "கேரியர்கள்", garages: "பங்காளர் கராஜ்கள்", all: "எல்லா மாவட்டங்களும்", none: "இங்கே இன்னும் கேரியர் இல்லை. அருகிலுள்ள மாவட்டத்திலிருந்து அனுப்புவோம்.",
    empty: "கேரியர்கள் இப்போது பதிவு செய்யப்படுகின்றன. யார் வரலாம் என்று அறிய எங்களை அழையுங்கள்.", credit: "வரைபடம்",
  },
  join: {
    title: "பதிவு செய்யுங்கள்", text: "படிவத்தை அனுப்புங்கள். நாங்கள் உங்களை அழைப்போம்.",
    tabs: { member: "வாகன உரிமையாளர்", carrier: "கேரியர் உரிமையாளர்", garage: "கராஜ்" },
    intro: { member: "உங்கள் வாகனத்துக்கு வருடாந்த உறுப்புரிமை பெறுங்கள்.", carrier: "உங்கள் கேரியர் லொறிக்கு வேலை பெறுங்கள்.", garage: "எங்கள் வாடிக்கையாளர்களின் வாகனங்களைப் பெறுங்கள்." },
    you: "உங்கள் விபரங்கள்", vehicle: "வாகனம்", carrier: "கேரியர் லொறி", garage: "கராஜ்",
    name: "முழுப் பெயர்", phone: "தொலைபேசி எண்", email: "மின்னஞ்சல்", district: "மாவட்டம்", address: "முகவரி", optional: "கட்டாயமில்லை", select: "தேர்ந்தெடுக்க",
    vehicleNo: "வாகன இலக்கம்", type: "வகை", make: "தயாரிப்பு", model: "மாடல்", year: "ஆண்டு", plan: "உறுப்புரிமை",
    business: "வணிகப் பெயர்", capacity: "கொள்ளளவு (கி.கி.)", areas: "நீங்கள் செல்லும் பகுதிகள்", garageName: "கராஜின் பெயர்", hours: "திறந்திருக்கும் நேரம்", services: "நீங்கள் வழங்கும் சேவைகள்",
    agree: "இந்தக் கோரிக்கைக்காக என்னை அழைக்கவும் இந்த விபரங்களை வைத்திருக்கவும் சம்மதிக்கிறேன்.", privacy: "தனியுரிமை",
    send: "அனுப்பு", sending: "அனுப்புகிறது…",
    done: "உங்கள் விபரங்கள் கிடைத்தன", doneText: "உங்கள் குறிப்பு எண் {ref}. {phone} எண்ணுக்கு அழைப்போம்.", again: "இன்னொன்று அனுப்பு",
  },
  help: {
    title: "கேரியரை அழையுங்கள்", text: "அவசரமா? தொலைபேசியில் அழைப்பதே விரைவானது.",
    danger: "யாருக்காவது காயம் என்றால், முதலில் ஆம்புலன்ஸுக்கு 1990 அல்லது பொலிஸாருக்கு 119 அழையுங்கள்.",
    where: "நீங்கள் எங்கே இருக்கிறீர்கள்?", locate: "என் இடத்தைப் பயன்படுத்து", locating: "இடத்தைத் தேடுகிறது…", located: "இடம் சேர்க்கப்பட்டது (சுமார் {m} மீ. க்குள்)",
    remove: "நீக்கு", noLocation: "உங்கள் இடத்தைப் பெற முடியவில்லை. கீழே இடத்தை விபரியுங்கள்.",
    place: "இடம் அல்லது அடையாளம்", placeHint: "வீதி, நகரம், கி.மீ. கல் அல்லது அருகிலுள்ள கடை",
    problem: "என்ன நடந்தது?", destination: "எங்கே கொண்டு செல்ல வேண்டும்?", destinationHint: "கராஜின் பெயர் அல்லது முகவரி",
    note: "நாங்கள் அறிய வேண்டிய வேறு ஏதாவது", send: "கேரியர் கேட்க",
  },
  track: {
    title: "உங்கள் கேரியர்", code: "எண்", refresh: "இந்தப் பக்கம் தானாகப் புதுப்பிக்கப்படும்.",
    steps: { new: "கோரிக்கை கிடைத்தது", assigned: "கேரியர் தேர்ந்தெடுக்கப்பட்டது", enroute: "உங்களிடம் வருகிறது", arrived: "உங்கள் வாகனத்தை அடைந்தது", loaded: "வாகனம் ஏற்றப்பட்டது", done: "ஒப்படைக்கப்பட்டது", cancelled: "ரத்து செய்யப்பட்டது" },
    wait: "இப்போது கேரியரைத் தேர்ந்தெடுக்கிறோம். விரைவில் அழைப்போம்.", eta: "சுமார் {m} நிமிடங்களில் வரும்", carrier: "உங்கள் கேரியர்", callDriver: "சாரதியை அழையுங்கள்", callUs: "அலுவலகத்தை அழையுங்கள்", keep: "இந்தப் பக்கத்தைத் திறந்து வைத்திருங்கள் அல்லது இணைப்பைச் சேமியுங்கள்.",
  },
  card: { title: "உறுப்பினர் அட்டை", valid: "செல்லுபடியாகும் வரை", from: "தொடங்கும் நாள்", plan: "திட்டம்", active: "செல்லுபடியாகும்", expired: "காலாவதியானது", future: "இன்னும் தொடங்கவில்லை", cancelled: "ரத்து", show: "இந்த அட்டையைச் சாரதியிடம் காட்டுங்கள்.", help: "எனக்குக் கேரியர் வேண்டும்" },
  driver: {
    title: "கேரியர் வேலை", customer: "வாடிக்கையாளர்", problem: "பிரச்சினை", from: "ஏற்றும் இடம்", to: "கொண்டு செல்லும் இடம்", map: "Google Maps இல் திற", call: "வாடிக்கையாளரை அழையுங்கள்",
    next: { assigned: "நான் புறப்பட்டேன்", enroute: "நான் வந்துவிட்டேன்", arrived: "வாகனம் ஏற்றப்பட்டது", loaded: "வாகனம் ஒப்படைக்கப்பட்டது" },
    finished: "இந்த வேலை முடிந்தது. நன்றி.", closed: "இந்த வேலை இப்போது உங்களுடையதல்ல. கேள்விகள் இருந்தால் அலுவலகத்தை அழையுங்கள்.",
  },
  events: { title: "செய்திகள்", all: "எல்லாச் செய்திகளும்", none: "இன்னும் செய்திகள் இல்லை.", back: "செய்திகளுக்கு" },
  faq: {
    title: "பொதுவான கேள்விகள்",
    items: [
      ["எந்த வாகனங்களை ஏற்றுவீர்கள்?", "கார், வேன், SUV, கெப், முச்சக்கர வண்டி, மோட்டார் சைக்கிள், சிறிய லொறி."],
      ["உறுப்புரிமையை வேறு வாகனத்துக்குப் பயன்படுத்தலாமா?", "இல்லை. ஒரு உறுப்புரிமை ஒரு வாகன இலக்கத்துக்கு மட்டுமே. சாரதி அதைச் சரிபார்ப்பார்."],
      ["வாகனத்தை விற்றால்?", "எங்களை அழையுங்கள். மீதமுள்ள நாட்களுக்கு உங்கள் புதிய வாகனத்துக்கு மாற்றலாம்."],
      ["கேரியர் வர எவ்வளவு நேரம் ஆகும்?", "நீங்கள் இருக்கும் இடம், போக்குவரத்து, வானிலை ஆகியவற்றைப் பொறுத்தது. கேரியரைத் தேர்ந்தெடுத்ததும் நேரத்தைச் சொல்வோம்."],
    ],
  },
  contact: { title: "தொடர்பு", whatsapp: "WhatsApp", email: "மின்னஞ்சல்", office: "அலுவலகம்", hello: "வணக்கம், எனக்குக் கேரியர் வேண்டும்.", staff: "பணியாளர் நுழைவு", terms: "விதிமுறைகள்", privacy: "தனியுரிமை", hotline: "24 மணி நேர அழைப்பு எண்" },
  vehicles: { car: "கார்", van: "வேன்", suv: "SUV / ஜீப்", cab: "கெப்", three_wheeler: "முச்சக்கர வண்டி", motorcycle: "மோட்டார் சைக்கிள்", small_lorry: "சிறிய லொறி" },
  carriers: { flatbed: "Flatbed", wheel_lift: "Wheel lift", crane: "கிரேன் லொறி" },
  problems: { breakdown: "இயந்திரம் அல்லது பழுது", accident: "விபத்து", tyre: "டயர்", battery: "பேட்டரி", fuel: "எரிபொருள் தீர்ந்தது", stuck: "வீதிக்கு வெளியே சிக்கியது", other: "வேறு ஏதாவது" },
  errors: {
    required: "இதை நிரப்புங்கள்.", name: "உங்கள் பெயரை எழுதுங்கள்.", phone: "077 123 4567 போன்ற இலங்கை எண்ணை எழுதுங்கள்.", email: "மின்னஞ்சல் முகவரியைச் சரிபாருங்கள்.",
    district: "மாவட்டத்தைத் தேர்ந்தெடுங்கள்.", vehicle: "தகட்டில் உள்ளபடி எழுதுங்கள். உதாரணம்: CAB-1234", choose: "ஒன்றைத் தேர்ந்தெடுங்கள்.", agree: "நாங்கள் அழைக்க இதைத் தெரிவு செய்யுங்கள்.",
    place: "உங்கள் இடத்தைச் சேருங்கள் அல்லது விபரியுங்கள்.", check: "சில விபரங்களைத் திருத்த வேண்டும்.", limit: "பல முறை முயன்றுள்ளீர்கள். சில நிமிடங்கள் காத்திருங்கள் அல்லது அழையுங்கள்.", failed: "அனுப்ப முடியவில்லை. மீண்டும் முயலுங்கள் அல்லது அழையுங்கள்.",
  },
  sms: {
    created: "{brand}: உங்கள் கோரிக்கை {code} கிடைத்தது. இங்கே பாருங்கள்: {url}",
    assigned: "{brand}: {driver} உங்கள் வாகனத்துக்கு வருகிறார். தொலைபேசி {phone}. {url}",
    arrived: "{brand}: கேரியர் உங்களை அடைந்தது. தொலைபேசி {phone}.",
  },
  notFound: { title: "இந்தப் பக்கம் இல்லை", text: "இணைப்பு பழையதாக இருக்கலாம். முகப்புக்குச் செல்லுங்கள், அல்லது இப்போதே கேரியர் வேண்டுமென்றால் அழையுங்கள்.", home: "முகப்புக்குச் செல்ல" },
  legal: {
    updated: "நீங்கள் சேரும் நாளிலிருந்து இந்த விதிமுறைகள் பொருந்தும்.",
    terms: [
      ["உறுப்புரிமை தருவது", "பதிவு செய்த வாகனத்தை ஓட்ட முடியாத ஒவ்வொரு முறையும், இரவும் பகலும் ஒரு கேரியர் பயணம். இலவச தூரம், வாகனம் ஏற்றப்படும் இடத்திலிருந்து ஒப்படைக்கும் இடம் வரை கணக்கிடப்படும்."],
      ["இலவச தூரத்துக்கு மேல்", "ஒவ்வொரு மேலதிக கிலோமீட்டருக்கும் ரூ. {rate}. பயணம் தொடங்கும் முன் கட்டணத்தைச் சொல்வோம்."],
      ["எந்த வாகனம்", "உறுப்புரிமை ஒரு வாகன இலக்கத்துக்கு உரியது. சாரதி வாகனத்தையும் அதன் பதிவையும் பார்க்கக் கேட்கலாம்."],
      ["தொடங்கும் நாள்", "உறுப்பினர் அட்டையில் உள்ள நாளிலிருந்து ஒரு ஆண்டு செல்லுபடியாகும்."],
      ["வரும் நேரம்", "நாங்கள் சொல்லும் நேரம் ஒரு மதிப்பீடு மட்டுமே. போக்குவரத்து, வானிலை, தூரம் ஆகியவற்றால் மாறலாம்."],
      ["உதவ முடியாத சந்தர்ப்பங்கள்", "ஏற்றுவது பாதுகாப்பற்றது என்றால், வீதி மூடப்பட்டிருந்தால், அல்லது வாகனம் அங்கேயே இருக்க வேண்டும் என்று பொலிஸார் சொன்னால் பயணத்தை மறுக்கலாம்."],
      ["உங்கள் பொருட்கள்", "வாகனத்தை ஏற்றும் முன் பெறுமதியான பொருட்களை எடுத்துக்கொள்ளுங்கள்."],
      ["காப்புறுதி", "உறுப்புரிமை ஒரு கேரியர் சேவை; அது காப்புறுதி ஒப்பந்தம் அல்ல. உங்கள் திட்டத்தில் காப்புறுதி இருந்தால், அதை வழங்குவது காப்புறுதி நிறுவனம். அதன் ஒப்பந்த நிபந்தனைகள் பொருந்தும்."],
    ],
    privacy: [
      ["நாங்கள் வைத்திருப்பவை", "உங்கள் பெயர், தொலைபேசி எண், முகவரி, வாகன விபரங்கள், கேரியர் கேட்கும்போது நீங்கள் அனுப்பும் இடம்."],
      ["ஏன்", "வாகனத்தைப் பதிவு செய்ய, கேரியரை அனுப்ப, உங்கள் கோரிக்கை பற்றி அழைக்க, கட்டணப் பதிவுகளை வைத்திருக்க."],
      ["யார் பார்க்கலாம்", "எங்கள் பணியாளர்களும் உங்கள் வாகனத்துக்கு அனுப்பப்படும் சாரதியும். சாரதிக்கு அந்த வேலை மட்டுமே தெரியும். உங்கள் விபரங்களை விற்பதில்லை."],
      ["எவ்வளவு காலம்", "உறுப்புரிமை, கட்டணப் பதிவுகளைச் சட்டம் கூறும் காலம் வரை வைத்திருப்போம். மற்றக் கோரிக்கைகள் தேவையற்றதும் நீக்கப்படும்."],
      ["உங்கள் தெரிவு", "உங்கள் விபரங்களைப் பார்க்க, திருத்த அல்லது நீக்க எங்களை அழையுங்கள் அல்லது எழுதுங்கள்."],
    ],
  },
};

export const dict: Record<Lang, Dict> = { si, en, ta };
export type Tri = "name" | "title" | "body" | "perks" | "brand" | "office" | "about" | "message" | "badge" | "note";
/** Picks the language version of a database field and falls back to any filled one. */
export const pick = (row: Record<string, any>, field: Tri, lang: Lang): string =>
  row[`${field}_${lang}`] || row[`${field}_en`] || row[`${field}_si`] || row[`${field}_ta`] || "";
