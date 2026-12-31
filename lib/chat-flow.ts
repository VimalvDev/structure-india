// Every text of the chat is in this file. Ready answers to questions are in help-answers.ts.
// Nothing is sent anywhere until the visitor presses "Send" on the summary.

export type FlowId = "price" | "engineer" | "order" | "question";
export type FieldKey = "name" | "phone" | "email" | "city" | "topic" | "details" | "time";
export type Step = { key: FieldKey; say: string; optional?: true; options?: string[]; example?: string };

/** true = ask for the name before anything else. The visitor can always skip it. */
export const ASK_NAME_FIRST = true;

export const chat = {
  name: "Ash Assistant",
  status: "Automatic replies, any time",
  teaser: "Need help with earthing? Ask here.",
  welcome: "Welcome to Structure India. I'm the Ash Assistant. I answer common questions and pass your request to our team.",
  askName: "May I know your name?",
  menu: "What are you looking for?",
  menuNamed: (n: string) => `Thanks, ${n}. What are you looking for?`,
  products: "Here is our range. Tap a product to see its sizes and details.",
  topics: "Pick a topic, or just type your question.",
  topicOpen: (t: string) => `${t}. Which one?`,
  several: "Did you mean one of these?",
  none: "I don't have a ready answer for that. Shall I send your question to our engineers?",
  hello: "Hello. How can I help?",
  thanks: "You are welcome. Anything else?",
  summary: "Please check this before I send it.",
  sent: (n: string, p: string) => `Sent. Thank you${n ? `, ${n}` : ""}. Our team will call you on ${p}, usually within one business day.`,
  failed: "It did not go through. Please try again, or call +91 98685 25835.",
  cancelled: "No problem, nothing was sent. What would you like to do?",
  call: "Call +91 98685 25835 or +91 98685 25836, Monday to Saturday, 10:00 am to 6:00 pm.",
  privacy: "Used only to reply to you.",
};

export const menuChips = ["Get a price", "Our products", "Ask a question", "Talk to an engineer", "Existing order"] as const;

export const nameStep: Step = { key: "name", say: "Who should we ask for?" };
const phone: Step = { key: "phone", say: "Which number should we call?" };
const email: Step = { key: "email", say: "Your email, if you want a written copy.", optional: true };
const city: Step = { key: "city", say: "Which city is the site in?" };

export const flows: Record<FlowId, { label: string; inquiryType: string; open: string; steps: Step[] }> = {
  price: {
    label: "Price request", inquiryType: "Price for material", open: "Sure. I need a few details for the quotation.",
    steps: [{ key: "details", say: "Which items, sizes and quantities do you need?" }, { ...city, say: "Which city should we deliver to?" }, phone, email],
  },
  engineer: {
    label: "Call from an engineer", inquiryType: "Something else", open: "Our engineers can work it out with you.",
    steps: [
      { key: "topic", say: "What do you need help with?", options: ["Number of earth pits", "High pit reading", "Lightning arrester", "Exothermic joints", "Something else"] },
      { key: "details", say: "Tell me about the site: soil, connected load and the resistance you must reach. Write what you know.", example: "Example: black cotton soil, 500 kVA transformer, 1 ohm" },
      city, phone, { key: "time", say: "When should they call?", options: ["10 am to 1 pm", "1 pm to 4 pm", "4 pm to 6 pm", "Any time"] },
    ],
  },
  order: {
    label: "Existing order", inquiryType: "Existing order", open: "I can't see orders here, but I'll pass this to the team that handles yours.",
    steps: [{ key: "details", say: "What is the order number, and what do you need?", example: "Example: PO 1234, need the test certificate" }, phone, email],
  },
  question: { label: "Question", inquiryType: "Something else", open: "Good. I only need a number to reply on.", steps: [phone, email] },
};

export const labels: Record<FieldKey, string> = { name: "Name", phone: "Phone", email: "Email", city: "City", topic: "Help with", details: "Details", time: "Best time" };

export const placeholders: Record<FieldKey, string> = {
  name: "Full name", phone: "98765 43210", email: "name@company.com", city: "City and state", topic: "", details: "Example: 10 nos. Ash-39, 3 m, and 20 bags of compound", time: "",
};

export const codes = [["+91", "India"], ["+977", "Nepal"], ["+971", "UAE"], ["+256", "Uganda"], ["+880", "Bangladesh"], ["+975", "Bhutan"]] as const;

export const productCards = [
  { name: "Ash electrodes", note: "G.I. or copper, 2 m and 3 m", img: "electrode-top", href: "/products/chemical-earthing-electrode" },
  { name: "Copper bonded rod", note: "17.2 mm, 2 m and 3 m", img: "rods", href: "/products/copper-bonded-earth-rod" },
  { name: "Backfill compound", note: "10, 15 and 25 kg bags", img: "bag", href: "/products/earthing-backfill-compound" },
  { name: "Mobile earthing kit", note: "1 m, for generators and vehicles", img: "mobile-kit", href: "/products/mobile-earthing-kit" },
  { name: "Stormflash arresters", note: "Up to 107 m radius", img: "sf60", href: "/products/stormflash-60-ese-air-terminal" },
  { name: "Exothermic welding", note: "Moulds, powder and joints", img: "exo/kit-packets", href: "/products/exothermic-welding-material" },
  { name: "Clamps and flanges", note: "For strip, pipe and mounting", img: "4way", href: "/products/earthing-accessories" },
  { name: "Pit covers", note: "HDPE, three shapes", img: "pitround", href: "/products/earthing-pit-chamber-cover" },
];

/** Returns the cleaned value, or an error to show under the box. */
export function check(key: FieldKey, raw: string, code = "+91"): { value: string } | { error: string } {
  const v = key === "details" ? raw.trim().replace(/[^\S\n]+/g, " ").replace(/\n{3,}/g, "\n\n") : raw.trim().replace(/\s+/g, " ");
  if (key === "phone") {
    const d = v.replace(/\D/g, "").replace(code === "+91" ? /^(?:91(?=\d{10}$)|0(?=\d{10}$))/ : /^$/, "");
    if (code === "+91" ? !/^[1-9]\d{9}$/.test(d) : !/^\d{7,12}$/.test(d)) return { error: code === "+91" ? "Enter a 10-digit number." : "Enter the full number." };
    if (/^(\d)\1+$/.test(d)) return { error: "Please enter a real number, so we can call you." };
    return { value: `${code} ${code === "+91" ? `${d.slice(0, 5)} ${d.slice(5)}` : d}` };
  }
  if (key === "email") return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? { value: v } : { error: "This email does not look complete." };
  if (key === "name") return /\p{L}{2,}/u.test(v) && !/\d{3,}|https?:/.test(v) ? { value: v.slice(0, 60) } : { error: "Please enter your name." };
  if (key === "city") return /\p{L}{2,}/u.test(v) ? { value: v.slice(0, 80) } : { error: "Please enter the city." };
  return v.length >= 3 ? { value: v.slice(0, 1000) } : { error: "Please write a little more." };
}
