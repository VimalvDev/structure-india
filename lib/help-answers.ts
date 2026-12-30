// Fixed questions and answers for the help box. No API and no AI: everything runs in the browser.
// To add an answer, copy one entry in `answers` and change it. `k` holds other words a visitor may type.

export type HelpLink = { label: string; href: string };
export type Topic = "choose" | "pits" | "lightning" | "joints" | "order" | "company";
export type Answer = { id: string; topic: Topic; q: string; a: string; links?: HelpLink[]; k: string; hidden?: true };

export const topics: { id: Topic; label: string }[] = [
  { id: "choose", label: "Choosing an electrode" },
  { id: "pits", label: "Pits and resistance" },
  { id: "lightning", label: "Lightning protection" },
  { id: "joints", label: "Joints and accessories" },
  { id: "order", label: "Price and delivery" },
  { id: "company", label: "Company and documents" },
];

const electrode: HelpLink = { label: "Ash electrodes", href: "/products/chemical-earthing-electrode" };
const engineers: HelpLink = { label: "Talk to our engineers", href: "/talk-to-our-engineers" };
const price: HelpLink = { label: "Ask for a price", href: "/contact" };

export const answers: Answer[] = [
  { id: "which-electrode", topic: "choose", q: "Which Ash electrode do I need?", a: "Ash-19 is used for LT, and Ash-39 for HT and lightning arrester earthing. Ash-50 and Ash-60 are copper, for sites where only copper is allowed. Copper bonded rods suit hard or rocky ground.", links: [electrode, engineers], k: "choose select suitable best type model ash19 ash39 ash50 ash60 gi copper difference between lt ht rocky recommend transformer panel dg generator" },
  { id: "sizes", topic: "choose", q: "What lengths and sizes do you make?", a: "Ash electrodes and copper bonded rods come in 2 m and 3 m. The copper bonded rod is 17.2 mm thick. The mobile earthing kit has a 1 m electrode.", links: [electrode, { label: "Copper bonded rod", href: "/products/copper-bonded-earth-rod" }], k: "length size diameter metre meter mm dimension thickness long rod dia" },
  { id: "maintenance-free", topic: "choose", q: "Is chemical earthing maintenance free?", a: "It needs no salt and no yearly watering, because the electrode sits in a mineral compound that does not dissolve. We still recommend checking the resistance once a year.", links: [electrode], k: "maintenance water watering salt charcoal conventional plate pipe old recharge refill gel chemical life" },
  { id: "backfill", topic: "choose", q: "How much backfill compound does a pit need?", a: "About 2 bags for each pit. Bags come in 10, 15 and 25 kg. The compound turns to gel with water, holds up to 20 times its dry volume and does not wash away.", links: [{ label: "Backfill compound", href: "/products/earthing-backfill-compound" }], k: "bfc bag bags powder chemical bentonite kg quantity filling compound gel" },
  { id: "mobile", topic: "choose", q: "Do you have movable earthing for a generator or vehicle?", a: "Yes. The Ash Mobile Earthing Kit has a 1 m electrode that is fitted beside the generator or vehicle, then taken out and used again at the next place.", links: [{ label: "Mobile earthing kit", href: "/products/mobile-earthing-kit" }], k: "mobile portable movable moveable temporary dg truck van tower camp reusable kit event" },
  { id: "standard", topic: "choose", q: "Which standard and tests do the electrodes have?", a: "Ash electrodes are made as per IS 3043 and tested at CPRI, Bhopal and RDSO, Lucknow.", links: [{ label: "Certificates", href: "/certifications" }], k: "is3043 3043 iec standard test tested cpri rdso compliance bis specification electrode" },

  { id: "site-type", topic: "choose", q: "Can you do the earthing for my type of site?", a: "Ash earthing is used at telecom towers, substations, DG sets, transformers, factories and for sensitive electronic equipment. Tell us the site and the connected load, and we will suggest the electrode and the number of pits.", links: [engineers], k: "solar petrol pump ups hospital lift elevator bank atm server room machine cnc house home school hotel mall warehouse plant industry site earthing earthing farm tower" },

  { id: "how-many-pits", topic: "pits", q: "How many earth pits do I need?", a: "It depends on the soil and the resistance you must reach. One 3 m electrode may be enough in moist clay. Sandy or rocky ground usually needs two or more, joined together. Send us the site details and we will work it out.", links: [engineers], k: "number count quantity pit pits electrodes required calculate calculation many building factory" },
  { id: "resistance", topic: "pits", q: "What earth resistance should I reach?", a: "Usual maximum values: 1 ohm for large substations, data centres and telecom, 2 ohm for 33 kV and 11 kV substations, 5 ohm for a distribution transformer neutral, and 10 ohm for lightning protection. Your consultant's figure always comes first.", links: [{ label: "Technical guide", href: "/resources" }], k: "ohm ohms value reading limit maximum target below substation transformer telecom data centre good normal earth resistance" },
  { id: "high-reading", topic: "pits", q: "My pit reading is too high. What can I do?", a: "First check the terminal, the strip and the joints for looseness or rust. If they are fine, the soil around the electrode can be treated with backfill compound, or a second electrode can be added and joined to the first. We also test and correct existing pits.", links: [{ label: "Testing and AMC", href: "/services#testing-amc" }, engineers], k: "high reduce lower increase bad existing old pit reading resistance improve problem not coming down correct repair kharab faulty damaged rust" },
  { id: "test-pit", topic: "pits", q: "How is an earth pit tested?", a: "Disconnect the strip from the electrode, place the two test probes in a straight line from the pit, and measure with an earth tester by the fall-of-potential method. Reconnect the strip and note the reading with the date.", links: [{ label: "Full steps", href: "/resources" }], k: "test testing measure megger tester meter check yearly probe method procedure" },
  { id: "soil", topic: "pits", q: "How does the soil change the earthing?", a: "Moist clay is about 100 ohm-metre, dry sandy soil about 1,000 and rock 10,000 or more. The higher the figure, the more electrodes you need. We can measure it at your site before the design.", links: [{ label: "Soil testing", href: "/services#soil-testing" }], k: "soil resistivity clay sandy sand rock rocky black cotton moisture ground land survey" },
  { id: "distance", topic: "pits", q: "How far apart should earth pits be?", a: "At least one electrode length apart, and two lengths where there is space. Closer than that, the pits share the same soil and the second one adds little.", links: [engineers], k: "distance spacing gap between two pits apart far close minimum" },
  { id: "pit-size", topic: "pits", q: "What size is the bore for a pit?", a: "A 6 to 8 inch bore, deep enough for the full electrode, so 2 m or 3 m. The electrode stands upright with backfill compound around it and a cover on top.", links: [{ label: "Installation", href: "/services#installation" }], k: "bore boring dig hole depth deep width inch pit size drill digging" },

  { id: "which-arrester", topic: "lightning", q: "Which lightning arrester do I need?", a: "Ash Stormflash 60 covers a radius of up to 107 m and Ash Stormflash 15 up to 51 m, both on a 5 m mast at Level IV. The radius is smaller at stricter protection levels. The passive arrester suits small buildings.", links: [{ label: "Stormflash 60", href: "/products/stormflash-60-ese-air-terminal" }, { label: "Stormflash 15", href: "/products/stormflash-15-ese-air-terminal" }], k: "la arrester arrestor conductor stormflash sf60 sf15 radius cover area coverage protection building factory choose roof thunder" },
  { id: "ese", topic: "lightning", q: "How is an ESE arrester different from an ordinary one?", a: "An ESE arrester sends its upward leader earlier than a plain rod, so one unit covers a larger area. You need fewer arresters and fewer down conductors.", links: [{ label: "Stormflash 60", href: "/products/stormflash-60-ese-air-terminal" }], k: "ese active passive conventional franklin rod difference normal ordinary versus vs spike" },
  { id: "la-earthing", topic: "lightning", q: "What earthing does a lightning arrester need?", a: "It needs its own earth pit, usually at 10 ohm or less, with a down conductor from the arrester. We use Ash-39 for arrester earthing.", links: [{ label: "Lightning protection", href: "/services#lightning-protection" }], k: "la arrester pit earth down conductor separate dedicated resistance ohm lightning" },
  { id: "counter", topic: "lightning", q: "What does the flash counter do?", a: "It counts every lightning strike above 250 A that passes down the conductor. It has a 6-digit display and needs no power supply.", links: [{ label: "Flash counter", href: "/products/lightning-flash-counter" }], k: "counter flash count strike event recorder digits display" },
  { id: "warranty", topic: "lightning", q: "What is the warranty?", a: "Ash Stormflash 60 and 15 carry a 20 year warranty. For electrodes and other items, the warranty is written in the quotation.", links: [price], k: "warranty guarantee guaranty years life replacement how long last" },

  { id: "weld-or-clamp", topic: "joints", q: "Should I weld the joint or use a clamp?", a: "Weld the joints that will be buried, because they do not loosen or corrode like a bolted joint. Use a clamp where the joint must be opened, such as at a test link.", links: [{ label: "Exothermic welding", href: "/products/exothermic-welding-material" }, { label: "Accessories", href: "/products/earthing-accessories" }], k: "weld welding exothermic clamp clamps bolt joint connection cadweld thermite better" },
  { id: "mould", topic: "joints", q: "Which exothermic mould do I need?", a: "Send the two conductors, their sizes and the position of the joint. One mould makes one joint type in one set of sizes. The powder charge is matched to it.", links: [{ label: "All joints", href: "/products/exothermic-welding-material" }], k: "mould mold graphite powder exothermic charge size cable rod strip tee cross straight" },
  { id: "accessories", topic: "joints", q: "Which clamps and accessories do you have?", a: "4 way clamps, DC clamps, U-flanges, holding and parallel flanges, base insulators and insulated supports for strip, pipe and arrester mounting.", links: [{ label: "Accessories", href: "/products/earthing-accessories" }], k: "accessory accessories clamp flange insulator support dc 4way holding bracket fitting" },
  { id: "pit-cover", topic: "joints", q: "What pit covers do you have?", a: "HDPE covers in three shapes: round, tall round and rectangular. The cover protects the terminal and keeps it within reach for testing.", links: [{ label: "Pit covers", href: "/products/earthing-pit-chamber-cover" }], k: "cover chamber hdpe lid poly plastic round square rectangular inspection" },
  { id: "strip", topic: "joints", q: "Do you supply copper and G.I. strip?", a: "Yes, for example 25 × 3, 25 × 6 and 50 × 6 mm. The price page shows today's copper rate and works out the weight for your size.", links: [{ label: "Metal price index", href: "/metal-prices" }, price], k: "strip strips tape flat patti busbar bar 25x3 25x6 50x6 copper gi plate" },

  { id: "price", topic: "order", q: "How do I get a price?", a: "Send the item names and quantities, or a BOQ. You get a written quotation, usually within one business day. Prices are not fixed on the website because they change with size, quantity and place of delivery.", links: [price], k: "price prices cost rate quotation quote rates how much budget estimate boq pricelist list electrode" },
  { id: "copper-rate", topic: "order", q: "What is today's copper rate?", a: "Our copper rate per kg is on the metal price page. It is updated every morning.", links: [{ label: "Metal price index", href: "/metal-prices" }], k: "copper rate today mcx kg metal current live" },
  { id: "material-only", topic: "order", q: "Can I order only the material?", a: "Yes. Send the item names and quantities and we will quote for supply. If you want it fitted, our own team does the boring, fitting and testing.", links: [price], k: "only material supply buy purchase order without installation single one piece quantity" },
  { id: "installation", topic: "order", q: "Do you also do the installation?", a: "Yes, across India. Our team bores the pit, sets the electrode, connects the strip and tests every pit. You get a resistance certificate for each one.", links: [{ label: "Installation", href: "/services#installation" }, engineers], k: "install installation fitting labour site work team contractor turnkey lagana" },
  { id: "delivery", topic: "order", q: "How long does delivery take, and where do you deliver?", a: "We send material from Ghaziabad to all parts of India. The delivery time depends on the items and quantity, and is written in the quotation.", links: [price], k: "delivery deliver dispatch time days transport shipping freight stock available city state india cover outside" },
  { id: "payment", topic: "order", q: "What about GST, freight and payment terms?", a: "They are written in the quotation, along with the delivery time and the warranty.", links: [price], k: "payment terms gst tax freight advance credit bank invoice bill" },

  { id: "certificates", topic: "company", q: "Which certificates and test reports do you have?", a: "CPRI, Bhopal and RDSO, Lucknow tests, and ISO 9001, 14001 and 45001. Reports can be sent before the order for approval, and test certificates go with the material.", links: [{ label: "Certificates", href: "/certifications" }], k: "certificate certificates report reports iso cpri rdso approval document documents datasheet drawing catalogue catalog brochure pdf mtc" },
  { id: "government", topic: "company", q: "Do you supply government departments and PSUs?", a: "Yes. BHEL, SAIL, HPCL and others have ordered from us. We are registered with MSME (Udyam) and NSIC, and sell on GeM.", links: [{ label: "Clients", href: "/clients" }], k: "government govt psu gem tender msme nsic railway department clients customers projects experience supplied worked" },
  { id: "amc", topic: "company", q: "Do you offer an AMC?", a: "Yes. We check the resistance and the joints before and after the monsoon and give you a report. We also test pits that someone else installed.", links: [{ label: "Testing and AMC", href: "/services#testing-amc" }], k: "amc annual maintenance contract service yearly inspection check" },
  { id: "address", topic: "company", q: "Where is your office?", a: "547-548, 5th Floor, Cloud 9 Corporate Tower, Sector-1, Vaishali, Ghaziabad, Uttar Pradesh 201010. Please call before you visit.", links: [{ label: "Contact", href: "/contact" }], k: "address office location where located visit ghaziabad delhi noida factory works map" },
  { id: "call", topic: "company", q: "Can I talk to a person?", a: "Yes. Call +91 98685 25835 or +91 98685 25836, Monday to Saturday, 10:00 am to 6:00 pm.", links: [{ label: "Call now", href: "tel:+919868525835" }, engineers], k: "call phone number contact talk speak person human agent engineer email mobile whatsapp timing hours open sunday" },
  { id: "other-work", topic: "company", q: "Do you do other work, such as STP, ETP, RO or fibre?", a: "Yes. Structure India also does water and waste water treatment plants, RO systems, optical fibre laying, electrical work and solar plants. Send us your requirement.", links: [{ label: "About us", href: "/about" }, { label: "Send requirement", href: "/contact" }], k: "stp etp wtp ro water cooler purifier treatment plant ofc fibre fiber optical solar electrical other works sewage effluent" },
  { id: "about-this", topic: "company", hidden: true, q: "Is this a live chat or AI?", a: "No. These are ready answers from Structure India. For anything else, call us or send your question.", links: [{ label: "Call now", href: "tel:+919868525835" }, engineers], k: "robot bot ai chatbot chat gpt live real computer automatic" },
];

export const helpText = {
  open: "Quick answers",
  title: "Quick answers",
  intro: "Type a question or pick one below. These are ready answers, not a live chat.",
  placeholder: "Example: how many pits do I need?",
  several: "Did you mean one of these?",
  none: "We don't have a ready answer for that. Our engineers can help.",
  thanks: "You are welcome. Ask another question, or send us your item list for a price.",
  hello: "Hello. Type your question or pick one below.",
};

// ---------------------------------------------------------------- matching

const STOP = new Set("how what which why when who a an the is are was be been am do does did can could will would shall should i me my we our us you your u it its this that these those of for to in on at by with and or if from as so any some have has had get got give want need needs know tell please pls plz sir madam ji hai hain ho kya ka ki ke ko se me mein aur bhi h kr kar karna karte karo karte ap aap aapka aapke hum hume mujhe chahiye chaiye chahie liye wala wale raha hota hoga batao bataye bataiye dalna daalna padega padta padegi kaam sakte sakta sakti milega milta mil jayega konsa kaunsa kaun kon kaise kaisa kaisi kyu kyun kab gaya gayi there use used using make made thing also about just regarding".split(" "));

// other spellings and Hinglish words, changed to the word used in the answers
const SAME: Record<string, string> = Object.fromEntries(
  `cost price;costs price;costing price;pricing price;prices price;quote price;quotation price;quotations price;kitna many;kitne many;kitni many;kitane many;kitney many;daam price;dam price;bhav rate;bhaav rate;kimat price;prise price;pric price;prce price;discount price;keemat price;rates rate;paisa price;paise price;kharcha price;
earthin earthing;earting earthing;erthing earthing;grounding earthing;ground earthing;earth earthing;electrod electrode;electrodes electrode;elecrode electrode;rods rod;pits pit;gadda pit;gaddha pit;gadha pit;khadda pit;pith pit;khudai boring;
arrestor arrester;arrestors arrester;arresters arrester;arester arrester;arestor arrester;conductors conductor;la arrester;bijli lightning;lightening lightning;lighting lightning;lightnig lightning;thunder lightning;
tamba copper;taamba copper;cu copper;coper copper;loha gi;galvanised gi;galvanized gi;mitti soil;zameen soil;zamin soil;jameen soil;paani water;pani water;namak salt;koyla charcoal;
resistence resistance;resistanc resistance;ohms ohm;omega ohm;reading reading;value value;kam low;kum low;zyada high;jyada high;jada high;badh high;reduce lower;
doori distance;duri distance;faasla distance;fasla distance;gap distance;spacing distance;kahan where;kaha where;kidhar where;
lagwana install;lagana install;lagane install;lagaye install;lagaane install;lagate install;lagta install;lagaoge install;lagvana install;installation install;installing install;installed install;fitting install;fit install;
deliver delivery;delivered delivery;despatch delivery;dispatch delivery;shipping delivery;bhejte delivery;bhejoge delivery;pahunch delivery;din days;time days;
certificates certificate;certification certificate;certified certificate;reports report;catalogue catalog;catalogues catalog;brochure catalog;pdf catalog;datasheets datasheet;
number phone;mobile-number phone;baat talk;baat-karni talk;speak talk;contact talk;patta address;pata address;
portable mobile;movable mobile;moveable mobile;genset generator;dg generator;gen-set generator;
molds mould;mold mould;moulds mould;thermit thermite;welds weld;welding weld;welded weld;clamps clamp;covers cover;bags bag;bori bag;strips strip;patti strip;tape strip;
guarantee warranty;guaranty warranty;garanti warranty;garantee warranty;guarantee warranty;varanti warranty;
fibre fiber;ofc fiber;maintainance maintenance;maintanance maintenance;maintenence maintenance;govt government;sarkari government;tenders tender;
sizes size;lengths length;lambai length;metre meter;metres meter;meters meter;diffrence difference;diference difference;farak difference;fark difference;vs difference;versus difference;better difference;
testing test;tested test;tests test;checking test;check test;jaanch test;janch test`
    .split(/[;\n]+/).filter(Boolean).map((p) => p.trim().split(" ") as [string, string]),
);

export function words(text: string): string[] {
  return text.toLowerCase()
    .replace(/[Ωω]/g, " ohm ").replace(/×/g, "x").replace(/\bg\.?\s?i\.?(?=\s|$|[?,.])/g, "gi ")
    .replace(/\b(ash|sf|stormflash)[\s-]*(\d{2})\b/g, (_, a, n) => (a === "ash" ? "ash" : "sf") + n).replace(/(\d+)\s*x\s*(\d+)/g, "$1x$2").replace(/\bis[\s-]*3043\b/g, "is3043").replace(/\b4[\s-]*way\b/g, "4way")
    .replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter((w) => w && !STOP.has(w)).map((w) => SAME[w] ?? w);
}

function near(a: string, b: string): boolean {
  if (a === b) return true;
  const n = Math.min(a.length, b.length), max = n >= 9 ? 2 : n >= 6 ? 1 : 0;
  if (!max || a[0] !== b[0] || Math.abs(a.length - b.length) > max || /\d/.test(a + b)) return false;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[b.length] <= max;
}

const index = answers.map((item) => ({ item, main: new Set(words(item.q)), extra: new Set(words(item.k)) }));
const seenIn = new Map<string, number>();
for (const { main, extra } of index) for (const w of new Set([...main, ...extra])) seenIn.set(w, (seenIn.get(w) ?? 0) + 1);
const weight = (w: string) => Math.log(1 + answers.length / (seenIn.get(w) ?? 1));

export type HelpResult = { kind: "answer"; answer: Answer } | { kind: "several"; answers: Answer[] } | { kind: "hello" } | { kind: "thanks" } | { kind: "none" };

export function ask(text: string): HelpResult {
  const clean = text.trim();
  if (/^(hi+|hello+|hey+|namaste|namaskar|good (morning|afternoon|evening))[\s!.,]*(sir|madam|ji)?[\s!.]*$/i.test(clean)) return { kind: "hello" };
  if (/^(ok(ay)?|thanks?|thank you|thank u|thx|dhanyavad|dhanyawad|shukriya|great|good)( (so|very) much)?[\s!.,]*(sir|madam|ji)?[\s!.]*$/i.test(clean)) return { kind: "thanks" };
  const typed = [...new Set(words(clean))];
  if (!typed.length) return { kind: "none" };
  const vocab = [...seenIn.keys()];
  const known = typed.map((w) => (seenIn.has(w) ? w : vocab.find((v) => near(w, v)))).map((w, i) => w ?? `?${typed[i]}`);
  const missing = known.filter((w) => w[0] === "?" && w.length > 3).length;
  const total = known.reduce((s, w) => s + (w[0] === "?" ? 1.6 : weight(w)), 0);
  const scored = index.map(({ item, main, extra }) => {
    let s = 0;
    for (const w of known) s += main.has(w) ? weight(w) * 1.25 : extra.has(w) ? weight(w) : 0;
    return { item, s, share: s / total };
  }).sort((a, b) => b.s - a.s);
  const [first, second] = scored;
  if (first.s < 1.15 || first.share < 0.3) return { kind: "none" };
  const unsure = missing > known.length / 2;
  if (!unsure && first.s >= 2 && first.share >= 0.55 && first.s >= second.s * 1.18) return { kind: "answer", answer: first.item };
  const close = scored.filter((x) => x.s >= first.s * 0.62 && x.s >= 1).slice(0, 3).map((x) => x.item);
  return close.length === 1 && !unsure ? { kind: "answer", answer: close[0] } : { kind: "several", answers: close };
}
