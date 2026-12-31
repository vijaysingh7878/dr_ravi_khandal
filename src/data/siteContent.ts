export interface DetailedService {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  icon: string;
  highlights: string[];
  overview: string[];
  whoItHelps: string[];
  procedure: { title: string; detail: string }[];
  recovery: { title: string; detail: string }[];
  faqs: { question: string; answer: string }[];
}

export const siteConfig = {
  brandName: "Dr. Ravi Khandal",
  doctorName: "DR. RAVI KHANDAL",
  specialty: "Laser & Laparoscopic surgery",
  tagline: "Laser, Laparoscopic & Endoscopic Surgical Care in Jaipur",
  logoPath: "/images/doctor-khandal-logo-v2.jpg",
  heroBgPath: "/images/hero-banner-v2.jpg",
  heroBgMobilePath: "/images/hero-banner-mobile.jpg",
  googleProfileUrl: "https://share.google/vaRnNULnU7uAT9C0i",
  contact: {
    address:
      "Hanuman Plaza, Shri Ganpati Hospital, 9, Dukaan Kalwar Rd, Chandra Nagar, Govindpura, Jhotwara, Jaipur, Rajasthan 303012",
    email: "doctorkhandal@gmail.com",
    phone: "+91 85610 64031",
    coursePhone: "+91 85610 64031",
    timingsNote: "Please call to confirm consultation timings before visiting.",
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "About Doctor", href: "/about-us" },
    { label: "Treatments", href: "/services", hasDropdown: true },
    { label: "Health Blogs", href: "/blog" },
    { label: "Contact Us", href: "/contact" },
  ],
};

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  date: string;
  readTime: string;
  author: string;
  content: string[];
}

export const detailedServices: DetailedService[] = [
  {
    slug: "laser-piles-surgery",
    title: "Laser Piles Surgery",
    shortTitle: "Laser Piles",
    tagline: "Minimally invasive care for haemorrhoids with a focus on comfort and recovery.",
    description:
      "Laser piles treatment is a modern option for selected patients with haemorrhoids. Suitability is decided only after a clinical examination.",
    icon: "Zap",
    highlights: [
      "Assessment before any procedure is planned",
      "Minimally invasive laser approach when suitable",
      "Clear recovery guidance after treatment",
    ],
    overview: [
      "Piles, also called haemorrhoids, are swollen veins in the anal canal. They may cause bleeding, discomfort, itching, or a lump during bowel movements.",
      "Not every patient needs surgery. Early grades may improve with diet, medicines, and bowel habits. When symptoms persist, laser treatment may be discussed as one of the options.",
      "Dr. Ravi Khandal explains findings in plain language and recommends a plan based on examination, not a one-size-fits-all procedure.",
    ],
    whoItHelps: [
      "Bleeding during or after passing stool",
      "Pain, swelling, or a lump near the anus",
      "Piles that keep returning despite medicines",
      "Patients seeking a minimally invasive option when clinically suitable",
    ],
    procedure: [
      {
        title: "Consultation & examination",
        detail:
          "History, symptoms, and a focused examination help confirm the grade of piles and rule out other causes of bleeding.",
      },
      {
        title: "Discussion of options",
        detail:
          "Medicines, lifestyle changes, laser treatment, or other surgical options are explained with expected recovery and limitations.",
      },
      {
        title: "Laser procedure if indicated",
        detail:
          "When laser treatment is appropriate, it is performed in a sterile hospital setting. Anaesthesia type depends on the clinical plan.",
      },
      {
        title: "Follow-up",
        detail:
          "Wound care, diet, and activity advice are reviewed so recovery stays on track.",
      },
    ],
    recovery: [
      {
        title: "First few days",
        detail:
          "Mild discomfort is common. Pain relief, sitz baths, and a fibre-rich diet are usually advised as directed.",
      },
      {
        title: "Return to routine",
        detail:
          "Many patients resume light activity within a few days, but timing varies. Heavy lifting is delayed until cleared.",
      },
      {
        title: "When to call",
        detail:
          "Contact the clinic for fever, heavy bleeding, inability to pass urine, or pain that is not settling.",
      },
    ],
    faqs: [
      {
        question: "Is laser treatment suitable for every piles patient?",
        answer:
          "No. Grade, symptoms, and overall health decide the right option. Some patients need medicines only; others may need a different surgical technique.",
      },
      {
        question: "Will piles come back after laser treatment?",
        answer:
          "Recurrence risk depends on bowel habits, constipation, and the original condition. Diet and follow-up remain important after any procedure.",
      },
    ],
  },
  {
    slug: "laser-fissure-treatment",
    title: "Laser Fissure Treatment",
    shortTitle: "Laser Fissure",
    tagline: "Care for anal fissure with attention to pain relief and healing.",
    description:
      "An anal fissure is a small tear that can cause sharp pain and bleeding. Treatment starts with medical care; laser options are considered when needed.",
    icon: "Activity",
    highlights: [
      "Differentiates fissure from piles and other causes",
      "Medical treatment tried when appropriate",
      "Procedure planned only after examination",
    ],
    overview: [
      "An anal fissure often causes severe pain during and after passing stool, sometimes with a streak of blood. Constipation is a common trigger.",
      "Many acute fissures heal with stool softeners, local care, and diet. Chronic fissures may need a procedure.",
      "The consultation focuses on confirming the diagnosis, easing pain, and choosing the least invasive effective option.",
    ],
    whoItHelps: [
      "Sharp pain while passing stool",
      "Bleeding with bowel movements",
      "Symptoms lasting more than a few weeks",
      "Fissure that returns after temporary relief",
    ],
    procedure: [
      {
        title: "Confirm the diagnosis",
        detail:
          "Examination helps distinguish fissure from piles, fistula, or other anorectal conditions.",
      },
      {
        title: "Start conservative care",
        detail:
          "When suitable, medicines, sitz baths, and bowel regulation are the first steps.",
      },
      {
        title: "Laser or surgical option",
        detail:
          "If the fissure does not heal, a procedure may be discussed. The exact technique depends on findings.",
      },
      {
        title: "Healing review",
        detail:
          "Follow-up checks pain control, bowel habits, and wound healing.",
      },
    ],
    recovery: [
      {
        title: "Pain control",
        detail:
          "Keeping stools soft is essential. Medicines are used as prescribed.",
      },
      {
        title: "Daily care",
        detail:
          "Warm sitz baths and hygiene advice help comfort during healing.",
      },
      {
        title: "Follow-up signs",
        detail:
          "Seek review if pain worsens, discharge appears, or fever develops.",
      },
    ],
    faqs: [
      {
        question: "Can a fissure heal without surgery?",
        answer:
          "Yes. Many fissures improve with medical treatment and diet. Surgery is considered when healing does not occur or symptoms keep returning.",
      },
      {
        question: "Is fissure the same as piles?",
        answer:
          "No. Piles are swollen vascular cushions; a fissure is a tear. Treatment differs, so examination matters.",
      },
    ],
  },
  {
    slug: "laser-fistula-treatment",
    title: "Laser Fistula Treatment",
    shortTitle: "Laser Fistula",
    tagline: "Evaluation and treatment planning for anal fistula.",
    description:
      "An anal fistula is an abnormal tract that often follows an abscess. Assessment maps the tract before any laser or surgical plan is made.",
    icon: "GitBranch",
    highlights: [
      "Focus on mapping the fistula tract",
      "Abscess history reviewed carefully",
      "Treatment chosen to balance healing and continence safety",
    ],
    overview: [
      "A fistula-in-ano is a tunnel between the anal canal and the skin near the anus. Patients may notice discharge, recurrent swelling, or pain.",
      "Antibiotics alone rarely close a fistula. Imaging or examination under assessment may be needed to understand the tract.",
      "Laser treatment is one of several techniques. The right choice depends on tract complexity and sphincter involvement.",
    ],
    whoItHelps: [
      "Persistent pus or fluid discharge near the anus",
      "Repeated abscess or swelling",
      "Pain with sitting or bowel movements",
      "A previously treated fistula that has recurred",
    ],
    procedure: [
      {
        title: "Clinical assessment",
        detail:
          "External opening, discharge, and previous surgeries are reviewed. Further tests are advised if the tract is unclear.",
      },
      {
        title: "Plan the technique",
        detail:
          "Simple and complex fistulas are not treated the same way. Options and risks are explained before consent.",
      },
      {
        title: "Procedure",
        detail:
          "Laser or other fistula surgery is performed in hospital when indicated, with attention to continence.",
      },
      {
        title: "Dressing and review",
        detail:
          "Wound care instructions and scheduled follow-up support healing of the tract.",
      },
    ],
    recovery: [
      {
        title: "Wound care",
        detail:
          "Keep the area clean and follow dressing advice. Discharge can continue for a period while healing.",
      },
      {
        title: "Activity",
        detail:
          "Light walking is usually encouraged. Strenuous work waits until review.",
      },
      {
        title: "Watch for recurrence",
        detail:
          "New swelling, fever, or increasing pain should be reported promptly.",
      },
    ],
    faqs: [
      {
        question: "Can a fistula close with medicines alone?",
        answer:
          "Medicines may settle infection, but a formed fistula tract usually needs a procedure. The exact plan depends on the type of fistula.",
      },
      {
        question: "Is laser used for every fistula?",
        answer:
          "No. Complex or high tracts may need a different surgical approach. Safety of the sphincter muscles comes first.",
      },
    ],
  },
  {
    slug: "pilonidal-sinus",
    title: "Pilonidal Sinus Treatment",
    shortTitle: "Pilonidal Sinus",
    tagline: "Care for pilonidal sinus near the tailbone.",
    description:
      "Pilonidal sinus can cause pain, swelling, and discharge at the top of the buttock cleft. Treatment depends on whether it is acute or recurrent.",
    icon: "ShieldCheck",
    highlights: [
      "Acute abscess managed promptly",
      "Definitive treatment planned after infection settles",
      "Hygiene and hair-control advice after healing",
    ],
    overview: [
      "Pilonidal disease usually appears as a pit, sinus, or abscess in the natal cleft. Prolonged sitting and local hair can contribute.",
      "An acute abscess often needs drainage. Once infection is controlled, a planned procedure may reduce recurrence.",
      "The consultation explains wound care, time off work, and what to expect during healing.",
    ],
    whoItHelps: [
      "Pain or swelling near the tailbone",
      "Discharge from a pit in the natal cleft",
      "Repeated infections in the same area",
      "Difficulty sitting for long periods",
    ],
    procedure: [
      {
        title: "Assess infection",
        detail:
          "If an abscess is present, drainage and antibiotics may come first.",
      },
      {
        title: "Plan definitive care",
        detail:
          "Once quiet, surgical options are discussed based on the number of pits and previous treatment.",
      },
      {
        title: "Procedure",
        detail:
          "Surgery aims to clear diseased tissue. Wound closure method depends on the operative plan.",
      },
      {
        title: "Healing support",
        detail:
          "Dressings, hygiene, and hair management help lower the chance of recurrence.",
      },
    ],
    recovery: [
      {
        title: "Wound phase",
        detail:
          "Healing time varies with the technique used. Keep follow-up appointments.",
      },
      {
        title: "Sitting and work",
        detail:
          "Desk work may resume when comfortable; driving and heavy work wait for review.",
      },
      {
        title: "Prevention",
        detail:
          "Keep the area clean and follow advice on hair removal if recommended.",
      },
    ],
    faqs: [
      {
        question: "Does every pilonidal sinus need surgery?",
        answer:
          "A quiet, asymptomatic pit may be observed. Recurrent infection or discharge usually needs a planned procedure.",
      },
      {
        question: "Can it come back?",
        answer:
          "Recurrence is possible. Wound care and local hygiene after healing help reduce that risk.",
      },
    ],
  },
  {
    slug: "laparoscopic-hernia-surgery",
    title: "All Types of Hernia Surgery",
    shortTitle: "Hernia Surgery",
    tagline: "Keyhole repair for selected abdominal wall hernias.",
    description:
      "A hernia is a bulge through a weak area in the abdominal wall. Laparoscopic repair is one option after examination and discussion of risks.",
    icon: "Scan",
    highlights: [
      "Examination to confirm the type of hernia",
      "Open or laparoscopic options explained",
      "Activity guidance after repair",
    ],
    overview: [
      "Hernias commonly appear in the groin, around the navel, or at a previous surgical scar. A bulge that increases on coughing is typical.",
      "Most hernias do not heal on their own. Repair is advised when symptoms, size, or risk of obstruction warrant it.",
      "Laparoscopic (keyhole) repair uses small incisions. Not every hernia is suitable for this approach.",
    ],
    whoItHelps: [
      "Groin, umbilical, or incisional bulge",
      "Discomfort on lifting, coughing, or standing",
      "Hernia that is enlarging",
      "Patients assessed as fit for keyhole surgery",
    ],
    procedure: [
      {
        title: "Clinical diagnosis",
        detail:
          "Examination confirms the hernia. Ultrasound or other tests may be added if the diagnosis is uncertain.",
      },
      {
        title: "Choose the repair",
        detail:
          "Open and laparoscopic methods, mesh use, and anaesthesia are explained.",
      },
      {
        title: "Surgery",
        detail:
          "Repair is performed in hospital. Mesh is used in many adult repairs when appropriate.",
      },
      {
        title: "Discharge plan",
        detail:
          "Wound care, walking, and lifting restrictions are given in writing.",
      },
    ],
    recovery: [
      {
        title: "Early days",
        detail:
          "Walking starts early. Some bruising or discomfort around the wounds is expected.",
      },
      {
        title: "Work and lifting",
        detail:
          "Desk work may resume sooner than heavy labour. Follow the timeline given at discharge.",
      },
      {
        title: "Warning signs",
        detail:
          "Seek care for fever, wound discharge, increasing swelling, or severe pain.",
      },
    ],
    faqs: [
      {
        question: "Can I wear a belt instead of surgery?",
        answer:
          "A truss or belt may ease symptoms temporarily but does not repair the defect. Suitability of surgery is decided after examination.",
      },
      {
        question: "Is laparoscopic repair always better?",
        answer:
          "It can mean smaller scars and a quicker return for some patients, but open repair remains appropriate in many situations.",
      },
    ],
  },
  {
    slug: "laparoscopic-gallbladder-surgery",
    title: "Laparoscopic Gallbladder Stone Surgery",
    shortTitle: "Gallbladder Surgery",
    tagline: "Keyhole removal of the gallbladder for symptomatic gallstones.",
    description:
      "Gallstones can cause pain, indigestion-like symptoms, or infection. Laparoscopic cholecystectomy is a standard operation when surgery is indicated.",
    icon: "CircleDot",
    highlights: [
      "Ultrasound findings reviewed with symptoms",
      "Surgery advised when stones cause problems",
      "Diet guidance after gallbladder removal",
    ],
    overview: [
      "The gallbladder stores bile. Stones may be silent or cause right-upper abdominal pain, especially after fatty meals.",
      "Complications such as cholecystitis, jaundice, or pancreatitis need prompt medical care.",
      "When surgery is recommended, laparoscopic removal is commonly used. Open surgery is reserved for selected situations.",
    ],
    whoItHelps: [
      "Pain under the right ribs after meals",
      "Gallstones confirmed on ultrasound with symptoms",
      "Gallbladder infection or repeated attacks",
      "Patients advised surgery after specialist review",
    ],
    procedure: [
      {
        title: "Confirm the cause",
        detail:
          "History, examination, ultrasound, and blood tests help separate gallstones from other abdominal causes.",
      },
      {
        title: "Pre-operative planning",
        detail:
          "Fitness for anaesthesia, medicines, and timing of surgery are discussed.",
      },
      {
        title: "Laparoscopic removal",
        detail:
          "The gallbladder is removed through small incisions under general anaesthesia in most cases.",
      },
      {
        title: "After surgery",
        detail:
          "Diet is restarted gradually. Most patients go home once pain and oral intake are stable.",
      },
    ],
    recovery: [
      {
        title: "Hospital stay",
        detail:
          "Many laparoscopic cases have a short stay, depending on recovery and any complications.",
      },
      {
        title: "Eating",
        detail:
          "A lighter diet is usual at first. Fatty meals may cause loose stools for some patients initially.",
      },
      {
        title: "Activity",
        detail:
          "Walking is encouraged. Heavy lifting waits until the wounds have healed as advised.",
      },
    ],
    faqs: [
      {
        question: "Do all gallstones need surgery?",
        answer:
          "No. Silent stones found incidentally are often observed. Surgery is considered when stones cause symptoms or complications.",
      },
      {
        question: "Can I live normally without a gallbladder?",
        answer:
          "Yes. The liver still makes bile. Most people return to a regular diet after recovery.",
      },
    ],
  },
  {
    slug: "laparoscopic-appendix-surgery",
    title: "Laparoscopic Appendix Surgery",
    shortTitle: "Appendix Surgery",
    tagline: "Timely surgical care for appendicitis.",
    description:
      "Appendicitis is inflammation of the appendix and usually needs prompt hospital assessment. Laparoscopic appendectomy is used when suitable.",
    icon: "AlertCircle",
    highlights: [
      "Urgent assessment for suspected appendicitis",
      "Surgery planned after diagnosis",
      "Recovery advice before discharge",
    ],
    overview: [
      "Appendicitis often starts as pain near the navel that moves to the right lower abdomen, with nausea, fever, or loss of appetite.",
      "Delay can lead to rupture. Anyone with severe or worsening abdominal pain should seek emergency care.",
      "Once appendicitis is diagnosed, appendectomy is the usual treatment. Laparoscopy is used when the clinical situation allows.",
    ],
    whoItHelps: [
      "Right lower abdominal pain with fever or vomiting",
      "Suspected or confirmed appendicitis",
      "Patients needing urgent surgical review",
      "Cases suitable for a laparoscopic approach",
    ],
    procedure: [
      {
        title: "Emergency evaluation",
        detail:
          "Examination, blood tests, and imaging help confirm appendicitis and exclude other causes.",
      },
      {
        title: "Stabilisation",
        detail:
          "Fluids, antibiotics, and pain relief are given as needed before surgery.",
      },
      {
        title: "Appendectomy",
        detail:
          "The appendix is removed, often laparoscopically. Open surgery is used if required for safety.",
      },
      {
        title: "Recovery in hospital",
        detail:
          "Diet and walking restart as tolerated, with antibiotics if infection was present.",
      },
    ],
    recovery: [
      {
        title: "First week",
        detail:
          "Rest, wound care, and gradual return to eating are usual. Pain should steadily improve.",
      },
      {
        title: "School or work",
        detail:
          "Light activity often resumes in 1–2 weeks; strenuous work takes longer.",
      },
      {
        title: "When to return",
        detail:
          "Fever, vomiting, wound redness, or increasing pain needs urgent review.",
      },
    ],
    faqs: [
      {
        question: "Can appendicitis be treated with antibiotics alone?",
        answer:
          "Some selected uncomplicated cases may be discussed for non-operative care, but many patients still need surgery. This is decided in hospital.",
      },
      {
        question: "Is appendix surgery an emergency?",
        answer:
          "Suspected appendicitis is treated as urgent. Do not wait at home if pain is severe or worsening.",
      },
    ],
  },
  {
    slug: "colonoscopy",
    title: "Colonoscopy",
    shortTitle: "Colonoscopy",
    tagline: "Camera examination of the large intestine.",
    description:
      "Colonoscopy evaluates bleeding, altered bowel habits, anaemia, or other lower-GI concerns. Bowel preparation is essential for a clear view.",
    icon: "Microscope",
    highlights: [
      "Bowel prep instructions provided in advance",
      "Polyps can be assessed or removed when found",
      "Sedation plan discussed beforehand",
    ],
    overview: [
      "Colonoscopy examines the rectum and colon with a flexible camera. It helps find the source of bleeding or persistent change in bowel habit.",
      "If polyps are seen, they may be removed and sent for testing. This is decided during the procedure when safe.",
      "The test is planned after consultation. It is not a substitute for emergency care in heavy bleeding.",
    ],
    whoItHelps: [
      "Bleeding from the rectum after clinical assessment",
      "Persistent change in bowel habit",
      "Unexplained iron-deficiency anaemia",
      "Follow-up of selected polyp or colitis cases",
    ],
    procedure: [
      {
        title: "Bowel preparation",
        detail:
          "A prescribed cleansing regimen clears the colon. Incomplete prep may mean the test cannot be completed.",
      },
      {
        title: "The examination",
        detail:
          "The camera is passed gently. Air or carbon dioxide is used to open the bowel for a clear view.",
      },
      {
        title: "Polyp or biopsy",
        detail:
          "If needed, samples or polyp removal are done during the same sitting.",
      },
      {
        title: "Report and plan",
        detail:
          "Visible findings are discussed. Histology results, if any, are reviewed later.",
      },
    ],
    recovery: [
      {
        title: "After sedation",
        detail:
          "Rest and an attendant are required if sedated. Driving the same day is not allowed.",
      },
      {
        title: "Bloating",
        detail:
          "Gas discomfort is common and usually settles within hours.",
      },
      {
        title: "Warning signs",
        detail:
          "Severe pain, fever, or heavy bleeding after the test needs urgent care.",
      },
    ],
    faqs: [
      {
        question: "Why is bowel preparation so important?",
        answer:
          "Stool left in the colon can hide polyps or bleeding sources. Good prep makes the test safer and more accurate.",
      },
      {
        question: "Will I be asleep?",
        answer:
          "Sedation options are discussed beforehand. The plan depends on health, the indication, and hospital protocol.",
      },
    ],
  },
];

export const blogPosts: BlogPost[] = [
  {
    slug: "piles-symptoms-when-to-see-a-surgeon",
    title: "Piles Symptoms: When Home Care Is Not Enough",
    category: "Piles",
    excerpt:
      "Bleeding, pain, and a lump are common piles symptoms. Learn which signs need a surgical consultation and why self-diagnosis can delay care.",
    date: "December 10, 2026",
    readTime: "5 min read",
    author: "Dr. Ravi Khandal",
    content: [
      "Piles often start with bleeding on the toilet paper or discomfort after passing stool. Many people wait because the symptoms come and go. A short period of constipation-related bleeding can settle, but repeated bleeding should be examined.",
      "Not every rectal bleed is piles. Fissure, fistula, polyps, and other bowel conditions can look similar at home. A clinical examination is the safe way to confirm the cause.",
      "See a surgeon sooner if bleeding is heavy, pain is severe, a lump does not reduce, or you feel dizzy or unusually tired. Early assessment keeps treatment simpler.",
    ],
  },
  {
    slug: "laser-vs-traditional-piles-surgery",
    title: "Laser Piles Treatment: What Patients Should Ask",
    category: "Laser Surgery",
    excerpt:
      "Laser treatment is one option for selected piles. This guide explains what to ask in consultation and why suitability depends on examination.",
    date: "December 6, 2026",
    readTime: "5 min read",
    author: "Dr. Ravi Khandal",
    content: [
      "Laser piles treatment is widely discussed because it is minimally invasive. It is not automatically the right choice for every grade of piles or every patient.",
      "Ask what grade of piles you have, what alternatives exist, what recovery usually involves, and which warning signs to watch for. A clear explanation is part of good surgical care.",
      "Diet, water intake, and avoiding straining remain important after any piles procedure. Surgery does not replace bowel-habit care.",
    ],
  },
  {
    slug: "anal-fissure-pain-and-healing",
    title: "Anal Fissure Pain: Why Passing Stool Hurts",
    category: "Fissure",
    excerpt:
      "A fissure can cause sharp pain that lasts after bowel movements. Understand first-line care and when a procedure may be needed.",
    date: "December 3, 2026",
    readTime: "4 min read",
    author: "Dr. Ravi Khandal",
    content: [
      "An anal fissure is a small tear. The pain is often described as cutting or burning and can make patients avoid the toilet, which worsens constipation.",
      "Soft stools, sitz baths, and prescribed local treatment help many acute fissures. If pain continues for weeks, the fissure may have become chronic.",
      "Do not start leftover antibiotic or steroid creams without advice. Persistent symptoms deserve examination.",
    ],
  },
  {
    slug: "hernia-warning-signs",
    title: "Hernia Warning Signs You Should Not Ignore",
    category: "Hernia",
    excerpt:
      "A groin or navel bulge that appears on coughing may be a hernia. Know when to book a routine consult and when to seek urgent care.",
    date: "November 28, 2026",
    readTime: "4 min read",
    author: "Dr. Ravi Khandal",
    content: [
      "Hernias often present as a lump that increases on standing or straining and reduces on lying down. Some cause only mild discomfort at first.",
      "A hernia that becomes suddenly painful, hard, red, or associated with vomiting needs emergency assessment because the bowel may be trapped.",
      "For a reducible hernia, a planned consultation helps decide timing of repair, type of surgery, and activity limits.",
    ],
  },
  {
    slug: "gallstones-when-surgery-is-advised",
    title: "Gallstones: When Observation Ends and Surgery Begins",
    category: "Gallbladder",
    excerpt:
      "Many gallstones cause no symptoms. Surgery is considered when stones trigger pain, infection, or other complications.",
    date: "November 22, 2026",
    readTime: "5 min read",
    author: "Dr. Ravi Khandal",
    content: [
      "Gallstones are often found on ultrasound done for another reason. If you have no pain, fever, or jaundice, observation may be appropriate.",
      "Typical biliary pain sits in the upper abdomen or under the right ribs and may radiate to the back, often after meals. Repeated attacks usually lead to a discussion about gallbladder removal.",
      "Jaundice, high fever, or severe persistent pain needs urgent hospital care, not a routine appointment.",
    ],
  },
  {
    slug: "colonoscopy-bowel-prep-guide",
    title: "Colonoscopy Bowel Prep: A Practical Patient Guide",
    category: "Endoscopy",
    excerpt:
      "A clean colon is essential for colonoscopy. Learn why prep matters and what to do if you cannot finish the prescribed regimen.",
    date: "November 12, 2026",
    readTime: "5 min read",
    author: "Dr. Ravi Khandal",
    content: [
      "Colonoscopy cannot give a reliable view if stool remains in the bowel. The prep liquid and diet plan are as important as the procedure itself.",
      "Start the clear-liquid diet on time, drink the prep as directed, and stay near a toilet. If you vomit repeatedly or cannot finish, call the clinic rather than skipping silently.",
      "After the test, bloating is common. Severe pain or heavy bleeding is not expected and should be reported urgently.",
    ],
  },
  {
    slug: "recovery-after-laparoscopic-surgery",
    title: "Recovery After Laparoscopic Surgery: What Is Normal",
    category: "Recovery",
    excerpt:
      "Keyhole surgery often means smaller wounds, but recovery still needs walking, wound care, and a clear plan for work and lifting.",
    date: "November 8, 2026",
    readTime: "4 min read",
    author: "Dr. Ravi Khandal",
    content: [
      "After laparoscopy, shoulder-tip discomfort from the gas used during surgery is common and usually settles in a day or two.",
      "Walking early reduces clot risk. Heavy lifting waits until wounds have sealed and the surgeon has cleared you.",
      "Fever, increasing redness, pus from a wound, or pain that worsens after initial improvement needs review.",
    ],
  },
];

export const heroContent = {
  location: "Jaipur",
  name: "Dr. Ravi Khandal",
  headline: "Laser Piles & Laparoscopic Surgeon in Jaipur",
  subheadline:
    "Advanced Laser Proctology, Piles, Fissure, Fistula and Laparoscopic Surgery in Jaipur. Get expert consultation, diagnosis and personalized surgical care.",
  primaryCta: "Book Appointment",
  secondaryCta: "Explore Treatments",
  highlights: [
    "Advanced Laser Treatment",
    "Years of Experience"
  ],
};

export const aboutContent = {
  eyebrow: "About the Doctor",
  title: "Laser, Laparoscopic & Endoscopic Care with Clear Surgical Advice",
  description:
    "Dr. Ravi Khandal is a surgeon in Jaipur who provides consultation for proctology, laser surgery and laparoscopic surgical conditions. He focuses on understanding each patient's problem, identifying the cause and explaining suitable treatment options. Every patient may have different symptoms and medical needs, so proper examination and diagnosis are important before planning any treatment. From piles, fissure and fistula to hernia, gallbladder stones and appendix-related problems, patients can get surgical consultation and guidance for their health concerns.",
  profilePoints: [
    "Professional Profile of Dr. Ravi Khandal",
    "Qualifications & Medical Experience",
    "Surgical Expertise & Specializations",
    "Patient-Centered Treatment Approach",
  ],
};


export const aboutPageContent = {
  eyebrow: "About the Doctor",
  headline: "Dr. Ravi Khandal – Consultant & Minimal Access Surgeon",
  intro:
    "MBBS, MS (Surgery), MMAS, FALS, EFIAGE, FISCP. Specialist interests in Minimal Access, Laser, Laparoscopic and Gastrointestinal Surgery.",

  paragraphs: [
    "Dr. Ravi Khandal is a Minimal Access Surgeon with professional experience in advanced laparoscopic procedures, laser surgery and gastrointestinal surgical care.",

    "He has served at reputed medical institutions in Jaipur, including SMS Hospital and Santokba Durlabhji Memorial Hospital, gaining valuable experience in the evaluation and surgical management of a broad range of conditions.",

    "His clinical practice encompasses minimally invasive and conventional surgical procedures, with special clinical interests in laparoscopic surgery, gastrointestinal surgery, laser proctology and the management of common and complex surgical conditions.",

    "Dr. Khandal believes in combining sound surgical judgment, evidence-based medical practices and modern surgical techniques to provide appropriate, safe and patient-centred care.",

    "His approach emphasizes accurate diagnosis, individualized treatment planning, clear communication and comprehensive postoperative guidance."
  ],

  qualifications: [
    {
      degree: "MBBS",
      institution: "Dr. S. N. Medical College, Jodhpur"
    },
    {
      degree: "MS (General Surgery)",
      institution: "SMS Medical College, Jaipur"
    },
    {
      degree: "MMAS",
      institution: "Master of Minimal Access Surgery, SMS Jaipur"
    },
    {
      degree: "FALS",
      institution: "Fellowship in Advanced Laparoscopic Surgery"
    },
    {
      degree: "EFIAGE",
      institution: "Fellowship credential in Endoscopy and Gastroenterology, Mumbai"
    },
    {
      degree: "FISCP",
      institution: "Fellowship credential in Surgical Coloproctology"
    }
  ],

  experience: [
    {
      hospital: "SMS Hospital, Jaipur",
      position: "Former Faculty and Senior Residency experience in General Surgery"
    },
    {
      hospital: "Santokba Durlabhji Memorial Hospital, Jaipur",
      position: "Former A. Consultant"
    },
    {
      hospital: "ESIC Hospital, Udaipur",
      position: "Former Consultant, Minimal Access Surgery"
    },
    {
      hospital: "Private Hospital Practice",
      position: "General Surgical, Laparoscopic and Laser Surgical Services"
    }
  ],

  expertise: [
    {
      title: "Advanced Laparoscopic & Minimal Access Surgery",
      points: [
        "Laparoscopic gallbladder stone surgery",
        "Laparoscopic hernia surgery, including TAPP procedures",
        "Laparoscopic appendicectomy",
        "Selected gastrointestinal and abdominal surgeries",
        "Abdominal wall hernia management"
      ]
    },
    {
      title: "Laser Proctology & Colorectal Surgery",
      points: [
        "Laser treatment of piles (haemorrhoids)",
        "Anal fissure treatment",
        "Fistula-in-ano surgery",
        "Pilonidal sinus treatment",
        "Complex and recurrent anorectal conditions",
        "Selected reconstructive anorectal procedures"
      ]
    },
    {
      title: "Gastrointestinal Surgery",
      points: [
        "Acute abdominal conditions",
        "Appendicitis",
        "Gallbladder diseases",
        "Gastrointestinal perforations",
        "Selected intestinal and abdominal surgical conditions"
      ]
    },
    {
      title: "General & Abdominal Wall Surgery",
      points: [
        "Inguinal, umbilical and incisional hernia surgery",
        "Ventral hernia repair",
        "Abdominal wall reconstruction procedures",
        "Soft tissue and general surgical conditions",
        "Emergency general surgical conditions"
      ]
    }
  ],

  carePrinciples: [
    {
      title: "Accurate Diagnosis",
      description: "Careful clinical assessment and appropriate investigations."
    },
    {
      title: "Individualized Treatment",
      description: "Selecting treatment according to the patient's condition and clinical requirements."
    },
    {
      title: "Modern Surgical Techniques",
      description: "Considering laparoscopic, laser and minimally invasive approaches whenever clinically suitable."
    },
    {
      title: "Patient Communication",
      description: "Explaining the diagnosis, available treatment options, benefits and potential risks."
    },
    {
      title: "Comprehensive Care",
      description: "Emphasizing postoperative recovery, follow-up and long-term well-being."
    }
  ],

  mission: {
    title: "Clinical Philosophy",
    body: "Every patient deserves an accurate diagnosis, an honest explanation and an appropriate treatment plan. Modern surgery is not simply about performing an operation; it is about selecting the right procedure for the right patient."
  },

  vision: {
    title: "Professional Commitment",
    body: "With a foundation in Minimal Access, Laparoscopic and Laser Surgery, Dr. Ravi Khandal remains committed to delivering ethical, evidence-based and patient-centred surgical care while maintaining high standards of clinical judgment, patient safety and professional integrity."
  },

  allyTitle: "Areas of Surgical Expertise",

  allyTags: [
    "Minimal Access Surgery",
    "Advanced Laparoscopic Surgery",
    "Laser Proctology",
    "Colorectal Surgery",
    "Gastrointestinal Surgery",
    "Hernia Surgery",
    "Gallbladder Surgery",
    "Appendix Surgery"
  ],

  cta: {
    eyebrow: "Consultant Surgeon | Jaipur",
    title: "Consult Dr. Ravi Khandal",
    subtitle: "For surgical consultation and treatment guidance, contact the clinic or request an appointment."
  }
};


export const servicesContent = {
  eyebrow: "Treatments",
  title: "Specialized Surgical Treatments in Jaipur",
  subtitle:
    "Dr. Ravi Khandal offers consultation for different surgical conditions that may require medical or surgical treatment. Depending on the patient's condition, suitable treatment options are discussed after proper examination.",
  items: [
    {
      id: "laser-treatment",
      slug: "laser-treatment",
      href: "/services/laser-treatment",
      title: "Laser Treatment",
      description:
        "Laser options for selected piles, fissure, fistula, varicose veins, pilonidal sinus, and diabetic foot problems, planned only after examination.",
      icon: "Zap",
    },
    {
      id: "proctology-treatment",
      slug: "proctology-treatment",
      href: "/services/proctology-treatment",
      title: "Proctology Treatment",
      description:
        "Evaluation and care for piles, fissure, fistula, abscess, prolapse, and other anorectal conditions after a proper clinical assessment.",
      icon: "Activity",
    },
    {
      id: "laparoscopic-surgery",
      slug: "laparoscopic-surgery",
      href: "/services/laparoscopic-surgery",
      title: "Laparoscopic Surgery",
      description:
        "Keyhole surgery for selected hernia, gallbladder, appendix, and other abdominal conditions when laparoscopy is suitable.",
      icon: "Scan",
    },
    {
      id: "minor-general-surgery",
      slug: "minor-general-surgery",
      href: "/services/minor-general-surgery",
      title: "Minor & General Surgery",
      description:
        "Day-care and general surgical care for lumps, wounds, infections, toenail problems, and related procedures.",
      icon: "ShieldCheck",
    },
    {
      id: "varicose-veins-treatment",
      slug: "varicose-veins-treatment",
      href: "/services/varicose-veins-treatment",
      title: "Varicose Veins Treatment",
      description:
        "Assessment of leg vein problems and discussion of laser treatment when it is clinically suitable.",
      icon: "GitBranch",
    },
    {
      id: "emergency-surgical-care",
      slug: "emergency-surgical-care",
      href: "/services/emergency-surgical-care",
      title: "Emergency Surgical Care",
      description:
        "Urgent hospital assessment for conditions such as perforation, obstructed hernia, obstruction, and severe infection.",
      icon: "Siren",
    },
  ],
};

export const whyChooseContent = {
  title: "Why Choose Dr. Ravi Khandal for Surgical Treatment in Jaipur?",
  paragraphs: [
    "Choosing the right surgeon is an important step when dealing with any surgical problem. Patients should understand their condition, available treatment options and the expected recovery process before making a decision.",
    "Dr. Ravi Khandal focuses on proper patient evaluation and explaining suitable treatment options based on individual medical needs.",
  ],
  points: [
    {
      title: "Consultation for Different Surgical Conditions",
      description:
        "Get consultation for piles, fissure, fistula, hernia, gallbladder stones and other surgical conditions with proper examination and medical guidance.",
      icon: "Stethoscope",
    },
    {
      title: "Advanced Laser & Laparoscopic Techniques",
      description:
        "Explore suitable laser and laparoscopic treatment options using modern surgical techniques based on your medical condition and needs.",
      icon: "Zap",
    },
    {
      title: "Personalized Treatment Planning",
      description:
        "Every patient has different medical needs. Treatment plans are prepared after understanding symptoms, medical history and diagnosis.",
      icon: "ClipboardList",
    },
    {
      title: "Modern Surgical Approach",
      description:
        "Modern surgical techniques may help reduce surgical discomfort and support recovery, depending on the procedure and patient's condition.",
      icon: "Scan",
    },
    {
      title: "Patient Safety & Postoperative Care",
      description:
        "Proper medical evaluation, surgical guidance and follow-up care help support patient safety and recovery after treatment.",
      icon: "ShieldCheck",
    },
  ],
};

export const specialties = [
  {
    slug: "laser-proctology",
    title: "Laser Proctology",
    summary:
      "Care for piles, fissure, fistula, and related anorectal conditions using medical treatment first and laser procedures when indicated.",
    points: [
      "Piles, fissure, fistula, and pilonidal sinus",
      "Examination before any procedure is advised",
      "Recovery and bowel-habit counselling",
    ],
    href: "/services/proctology-treatment",
  },
  {
    slug: "laparoscopic-surgery",
    title: "Laparoscopic Surgery",
    summary:
      "Keyhole surgery for selected hernia, gallbladder, and appendix conditions, with open surgery used when it is the safer option.",
    points: [
      "Hernia, gallstones, and appendicitis",
      "Smaller incisions when laparoscopy is suitable",
      "Hospital-based anaesthesia and aftercare",
    ],
    href: "/services/laparoscopic-surgery",
  },
  {
    slug: "endoscopic-procedures",
    title: "Endoscopic Procedures",
    summary:
      "Colonoscopy to investigate bleeding, anaemia, or a lasting change in bowel habit, with bowel preparation explained in advance.",
    points: [
      "Colonoscopy with bowel preparation",
      "Biopsy or polyp care when required",
      "Sedation plan discussed beforehand",
    ],
    href: "/services/colonoscopy",
  },
];

export const conditionsTreated = [
  {
    slug: "piles",
    title: "Piles (Haemorrhoids)",
    summary:
      "Bleeding, itching, or a lump during bowel movements may be piles. Early grades often start with medical care.",
    symptoms: ["Bleeding", "Anal lump", "Itching or mucus", "Discomfort after stool"],
    treatmentHref: "/services/piles-hemorrhoids-treatment",
  },
  {
    slug: "anal-fissure",
    title: "Anal Fissure",
    summary:
      "A tear that causes sharp pain during and after passing stool, often linked with constipation.",
    symptoms: ["Cutting pain", "Streaks of blood", "Spasm", "Fear of passing stool"],
    treatmentHref: "/services/anal-fissure-treatment",
  },
  {
    slug: "anal-fistula",
    title: "Anal Fistula",
    summary:
      "A tract that may follow an abscess, causing discharge, swelling, or repeated infection near the anus.",
    symptoms: ["Pus discharge", "Recurrent abscess", "Pain on sitting", "Skin opening near anus"],
    treatmentHref: "/services/anal-fistula-treatment",
  },
  {
    slug: "pilonidal-sinus",
    title: "Pilonidal Sinus",
    summary:
      "A sinus or abscess in the natal cleft near the tailbone, common in people who sit for long hours.",
    symptoms: ["Tailbone swelling", "Discharge", "Pain while sitting", "Repeated infection"],
    treatmentHref: "/services/pilonidal-sinus",
  },
  {
    slug: "hernia",
    title: "Hernia",
    summary:
      "A bulge in the groin, navel, or old scar. Sudden severe pain or vomiting needs emergency care.",
    symptoms: ["Visible bulge", "Heaviness", "Pain on lifting", "Bulge on coughing"],
    treatmentHref: "/services/laparoscopic-hernia-surgery",
  },
  {
    slug: "gallstones",
    title: "Gallstones",
    summary:
      "Stones in the gallbladder that may cause upper abdominal pain after meals or remain silent.",
    symptoms: ["Right-upper pain", "Nausea after fatty food", "Bloating", "Fever if infected"],
    treatmentHref: "/services/laparoscopic-gallbladder-surgery",
  },
  {
    slug: "appendicitis",
    title: "Appendicitis",
    summary:
      "Inflammation of the appendix, usually with migrating abdominal pain. This is an urgent condition.",
    symptoms: ["Right lower pain", "Fever", "Vomiting", "Loss of appetite"],
    treatmentHref: "/services/laparoscopic-appendix-surgery",
  },
  {
    slug: "rectal-bleeding-bowel-change",
    title: "Rectal Bleeding & Bowel Habit Change",
    summary:
      "Bleeding or a lasting change in stool pattern should be assessed. Colonoscopy is advised only when indicated.",
    symptoms: ["Rectal bleeding", "Altered bowel habit", "Anaemia", "Mucus in stool"],
    treatmentHref: "/services/colonoscopy",
  },
];

export const patientInformation = {
  firstVisit: [
    "Carry previous prescriptions, ultrasound reports, and discharge summaries.",
    "List all current medicines, including blood thinners, diabetes drugs, and allergies.",
    "Note when symptoms started, what makes them worse, and any bleeding or fever.",
    "Arrive a little early so registration at the hospital can be completed calmly.",
  ],
  beforeSurgery: [
    "Follow fasting instructions exactly if anaesthesia is planned.",
    "Ask which medicines to continue on the morning of the procedure.",
    "Arrange an attendant and transport if sedation or anaesthesia will be used.",
    "Inform the team of pregnancy, heart disease, asthma, or previous anaesthesia problems.",
  ],
  afterCare: [
    "Take medicines only as prescribed and complete the advised course.",
    "Keep wounds clean and dry as instructed; do not apply unprescribed creams.",
    "Walk as advised and avoid heavy lifting until cleared.",
    "Attend the follow-up visit even if you feel better.",
  ],
  urgentSigns: [
    "Heavy bleeding, vomiting blood, or black stools",
    "High fever, severe abdominal pain, or persistent vomiting",
    "Inability to pass urine after a procedure",
    "Wound opening, pus, or rapidly increasing swelling",
  ],
};

export const appointmentSteps = [
  {
    step: "01",
    title: "Request a slot",
    detail:
      "Call, WhatsApp, or submit the appointment form with your name, phone number, and main concern.",
  },
  {
    step: "02",
    title: "Confirm timing",
    detail:
      "The clinic confirms consultation timing. Please call before visiting if you are coming without a prior slot.",
  },
  {
    step: "03",
    title: "Consultation",
    detail:
      "Meet Dr. Ravi Khandal at Shri Ganpati Hospital for history, examination, and a discussion of options.",
  },
  {
    step: "04",
    title: "Plan & follow-up",
    detail:
      "If tests or a procedure are needed, dates, preparation, and recovery instructions are explained before you decide.",
  },
];

export const missionContent = {
  missionTitle: "How Consultations Work",
  missionBody:
    "The visit starts with your symptoms and reports. Examination comes next. You then hear the likely diagnosis, whether tests are needed, and which treatments are reasonable. No procedure is booked without this discussion.",
  courseTitle: "Preparing for Your Visit",
  courseBody:
    "Bring photo ID, previous reports, and a medicine list. Wear comfortable clothing if an abdominal or anorectal examination may be needed. Write down questions so nothing important is missed.",
  ctaTitle: "Ready to book a consultation?",
  ctaBody:
    "Call the clinic, message on WhatsApp, or send an appointment request. For sudden severe pain, heavy bleeding, or vomiting, go to emergency care rather than waiting for a routine slot.",
};

export const reviewsContent = {
  rating: "",
  totalReviews: "",
  items: [] as { name: string; role: string; text: string }[],
};

export const carePathway = [
  {
    name: "Consultation",
    role: "History & examination",
    description:
      "Symptoms, reports, and a focused examination help confirm what is causing the problem.",
  },
  {
    name: "Clear options",
    role: "Medical or surgical plan",
    description:
      "You hear whether medicines, laser, laparoscopic, or another approach is appropriate.",
  },
  {
    name: "Procedure & recovery",
    role: "Hospital care & follow-up",
    description:
      "If a procedure is chosen, preparation, hospital stay, wound care, and review visits are explained in advance.",
  },
];

export const faqItems = [
  {
    question: "What is laser piles surgery?",
    answer:
      "Laser piles surgery is a procedure that uses laser energy to treat selected cases of hemorrhoids. It may help reduce symptoms like bleeding, swelling and discomfort.",
  },
  {
    question: "Is laser treatment suitable for all piles patients?",
    answer:
      "No, laser treatment is not suitable for every piles patient. The right treatment depends on the grade of piles, symptoms and overall health. A proper medical examination is important.",
  },
  {
    question: "What is the difference between piles, fissure and fistula?",
    answer:
      "Piles are swollen blood vessels around the anus, fissure is a small tear in the anal lining, and fistula is an abnormal passage between the anal canal and nearby skin. Each requires different treatment.",
  },
  {
    question: "Is laparoscopic surgery always used for hernia or gallstones?",
    answer:
      "Laparoscopy is used when it is suitable and safe. Some patients need open surgery. The choice is made after examination and discussion of risks.",
  },
  {
    question: "When is colonoscopy advised?",
    answer:
      "Colonoscopy is advised for selected symptoms such as rectal bleeding, unexplained anaemia, or a lasting change in bowel habit after clinical assessment. It is not required for every mild symptom.",
  },
  {
    question: "What should I bring to the first visit?",
    answer:
      "Bring previous reports, a list of medicines, and details of allergies. If you have ultrasound films, carry those as well.",
  },
  {
    question: "Will I get exact recovery days in advance?",
    answer:
      "A usual range can be discussed, but recovery varies with the procedure, your health, and the work you do. Written advice is given after treatment.",
  },
  {
    question: "What if I have severe pain or heavy bleeding?",
    answer:
      "Do not wait for a routine appointment. Seek emergency hospital care for severe abdominal pain, heavy bleeding, vomiting blood, black stools, or a painful irreducible hernia.",
  },
  {
    question: "Are the health blogs a substitute for consultation?",
    answer:
      "No. Articles on this website are general education. Diagnosis and treatment need an in-person examination.",
  },
  {
    question: "How can I read patient feedback?",
    answer:
      "Use the Google Business Profile linked on this website to view location details and publicly posted reviews.",
  },
];
