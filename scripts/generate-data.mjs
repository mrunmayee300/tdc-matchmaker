import { writeFileSync, mkdirSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

// Inline minimal generator (mirrors data-generator.ts) for Node without TS
const POOL_SIZE = 120; // assignment: at least 100 opposite-gender pool profiles

const CITIES = ["Mumbai", "Pune", "Delhi", "Bangalore", "Hyderabad", "Chennai"];
const MALE_FIRST = ["Rahul","Arjun","Vikram","Aditya","Rohan","Karan","Nikhil","Siddharth","Amit","Rajesh","Suresh","Manish","Pranav","Dev","Ankit","Harsh","Varun","Yash","Kunal","Abhishek","Rishabh","Akash","Mohit","Sandeep","Gaurav"];
const FEMALE_FIRST = ["Priya","Ananya","Neha","Kavya","Isha","Riya","Pooja","Shruti","Divya","Meera","Sneha","Aditi","Nisha","Tanvi","Aisha","Simran","Kritika","Swati","Lakshmi","Deepika","Anjali","Shreya","Vidya","Pallavi","Nandini"];
const LAST_NAMES = ["Sharma","Patel","Reddy","Iyer","Nair","Gupta","Singh","Khan","Desai","Joshi","Mehta","Rao","Kapoor","Malhotra","Chopra","Verma","Agarwal","Bose","Pillai","Menon","Kulkarni","Bhatt","Shah","Mukherjee","Banerjee"];
const RELIGIONS = ["Hindu","Muslim","Christian","Sikh","Jain","Buddhist","Parsi"];
const CASTES = ["Brahmin","Kshatriya","Vaishya","Kayastha","Maratha","Patel","Reddy","Iyer","General","OBC"];
const LANGUAGES = ["Hindi","English","Marathi","Tamil","Telugu","Kannada","Bengali","Gujarati","Punjabi"];
const LIFESTYLES = ["Traditional","Moderate","Modern","Cosmopolitan"];
const DIETS = ["Vegetarian","Non-Vegetarian","Eggetarian","Vegan","Jain Vegetarian"];
const FAMILY_VALUES = ["Conservative","Moderate","Liberal","Progressive"];
const CAREER_AMBITIONS = ["High Growth","Work-Life Balance","Entrepreneurial","Stable Corporate","Creative Pursuits"];
const PERSONALITY_TYPES = ["Introvert","Extrovert","Ambivert","Analytical","Creative","Empathetic"];
const PROFESSION_CATEGORIES = ["Technology","Finance","Healthcare","Entrepreneur","Consulting","Marketing","Legal","Education","Real Estate","Creative Arts"];
const COLLEGES = ["IIT Bombay","IIT Delhi","BITS Pilani","IIM Ahmedabad","Delhi University","Mumbai University","Christ University","Manipal University","Symbiosis","NIT Karnataka"];
const DEGREES = ["B.Tech","M.Tech","MBA","B.Com","M.Com","MBBS","CA","LLB","BBA","MSc"];
const COMPANIES = ["TCS","Infosys","HDFC Bank","Flipkart","Zomato","Self-Employed","Deloitte","EY","Reliance","Wipro","Accenture","Startup Founder"];
const HOBBIES_POOL = ["Travel","Reading","Yoga","Cooking","Cricket","Music","Photography","Fitness","Art","Dancing","Trekking","Meditation"];

function pick(arr, seed) { return arr[seed % arr.length]; }
function pickMany(arr, count, seed) {
  const result = [];
  for (let i = 0; i < count; i++) {
    const item = arr[(seed + i * 7) % arr.length];
    if (!result.includes(item)) result.push(item);
  }
  return result;
}
function randomInRange(min, max, seed) { return min + (seed % (max - min + 1)); }
function generateDob(age, seed) {
  const year = new Date().getFullYear() - age;
  const month = (seed % 12) + 1;
  const day = (seed % 28) + 1;
  return `${year}-${String(month).padStart(2,"0")}-${String(day).padStart(2,"0")}`;
}

function baseProfile(id, gender, index, isCustomer) {
  const seed = index * 17 + (gender === "Male" ? 3 : 11);
  const firstName = gender === "Male" ? pick(MALE_FIRST, seed) : pick(FEMALE_FIRST, seed);
  const lastName = pick(LAST_NAMES, seed + 5);
  const city = pick(CITIES, seed);
  const age = randomInRange(24, 38, seed);
  const height = gender === "Male" ? randomInRange(168, 188, seed) : randomInRange(155, 175, seed);
  const income = gender === "Male"
    ? randomInRange(800000, 3500000, seed) * (seed % 3 === 0 ? 1.5 : 1)
    : randomInRange(400000, 2500000, seed);

  const profile = {
    id, firstName, lastName, gender,
    dob: generateDob(age, seed),
    country: "India", city, height,
    email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${index}@email.com`,
    phone: `+91 ${9000000000 + seed * 12345}`,
    college: pick(COLLEGES, seed),
    degree: pick(DEGREES, seed + 2),
    income: Math.round(income),
    company: pick(COMPANIES, seed + 3),
    designation: pick(["Software Engineer","Product Manager","Analyst","Director","Consultant","Doctor","Architect","Designer","Founder"], seed),
    maritalStatus: pick(["Never Married","Never Married","Never Married","Divorced","Widowed"], seed),
    languages: pickMany(LANGUAGES, randomInRange(2, 3, seed), seed),
    siblings: randomInRange(0, 3, seed),
    religion: pick(RELIGIONS, seed),
    caste: pick(CASTES, seed + 1),
    wantKids: pick(["Yes","No","Maybe","Yes","Maybe"], seed),
    openToRelocate: seed % 3 !== 0,
    openToPets: seed % 4 !== 0,
    lifestyle: pick(LIFESTYLES, seed),
    diet: pick(DIETS, seed),
    smoking: pick(["Never","Occasionally","Regularly"], seed),
    drinking: pick(["Never","Socially","Regularly"], seed + 4),
    hobbies: pickMany(HOBBIES_POOL, randomInRange(2, 4, seed), seed),
    familyValues: pick(FAMILY_VALUES, seed),
    careerAmbition: pick(CAREER_AMBITIONS, seed),
    personalityType: pick(PERSONALITY_TYPES, seed),
    professionCategory: pick(PROFESSION_CATEGORIES, seed),
    cityPreference: pickMany(CITIES, randomInRange(1, 3, seed), seed),
  };

  if (isCustomer) {
    return {
      ...profile,
      status: pick(["Active","Active","Active","On Hold","Paused","Matched"], seed),
      journeyStage: pick(["Lead","Consultation","Profile Verified","Matching","Meeting Scheduled","Relationship Progressing"], seed),
      assignedMatchmakerId: "mm-001",
      matchesFound: randomInRange(3, 28, seed),
      matchesSent: randomInRange(0, 12, seed),
    };
  }
  return { ...profile, inPool: true };
}

const customers = [];
for (let i = 0; i < 25; i++) customers.push(baseProfile(`cust-m-${i+1}`, "Male", i, true));
for (let i = 0; i < 25; i++) customers.push(baseProfile(`cust-f-${i+1}`, "Female", i + 100, true));

const poolMale = [];
const poolFemale = [];
for (let i = 0; i < POOL_SIZE; i++) poolMale.push(baseProfile(`pool-m-${i+1}`, "Male", i + 200, false));
for (let i = 0; i < POOL_SIZE; i++) poolFemale.push(baseProfile(`pool-f-${i+1}`, "Female", i + 300, false));

const dataDir = join(root, "data");
mkdirSync(dataDir, { recursive: true });
writeFileSync(join(dataDir, "customers.json"), JSON.stringify(customers, null, 2));
writeFileSync(join(dataDir, "pool-male.json"), JSON.stringify(poolMale, null, 2));
writeFileSync(join(dataDir, "pool-female.json"), JSON.stringify(poolFemale, null, 2));
console.log("Generated:", customers.length, "customers,", poolMale.length, "male pool,", poolFemale.length, "female pool");
