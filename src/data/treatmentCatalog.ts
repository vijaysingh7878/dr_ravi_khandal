import {
  detailedServices,
  type DetailedService,
} from "@/data/siteContent";

export interface TreatmentCategoryItem {
  slug: string;
  title: string;
  imagePath?: string;
}

export interface TreatmentCategory {
  slug: string;
  title: string;
  shortTitle: string;
  icon: string;
  imagePath: string;
  description: string;
  items: TreatmentCategoryItem[];
}

interface TreatmentCopy {
  tagline: string;
  description: string;
  highlights: string[];
  overview: string[];
  whoItHelps: string[];
  procedure: { title: string; detail: string }[];
  recovery: { title: string; detail: string }[];
  faqs: { question: string; answer: string }[];
}

export const treatmentCategories: TreatmentCategory[] = [
  {
    slug: "laser-treatment",
    title: "Laser Treatment",
    shortTitle: "Laser Treatment",
    icon: "Zap",
    imagePath: "/images/treatment-laser.jpg",
    description:
      "Laser options for selected piles, fissure, fistula, varicose veins, pilonidal sinus, and diabetic foot problems, planned only after examination.",
    items: [
      {
        slug: "laser-piles-treatment",
        title: "Laser Piles Treatment",
        imagePath: "/images/Gemini_Generated_Image_5a0fc90aed66a0dc.png",
      },
      {
        slug: "laser-fissure-treatment",
        title: "Laser Fissure Treatment",
        imagePath: "/images/Laser-Fissure Treatment.png",
      },
      {
        slug: "laser-fistula-treatment",
        title: "Laser Fistula Treatment",
       imagePath: "/images/Gemini_Generated_Image_a1bcc79b772c57c8.png",
      },
      {
        slug: "laser-varicose-veins",
        title: "Laser Treatment for Varicose Veins",
        imagePath: "/images/Gemini_Generated_Image_480d5f2c7f1b27f9.png",
      },
      {
        slug: "laser-pilonidal-sinus",
        title: "Laser Pilonidal Sinus Treatment",
        imagePath: "/images/Gemini_Generated_Image_d81141357214a7ee.png",
      },
      {
        slug: "laser-diabetic-foot",
        title: "Laser Treatment for Diabetic Foot",
        imagePath: "/images/Surgical-Debridement.png",
      },
    ],
  },
  {
    slug: "proctology-treatment",
    title: "Proctology Treatment",
    shortTitle: "Proctology",
    icon: "Activity",
    imagePath: "/images/treatment-proctology.jpg",
    description:
      "Evaluation and care for piles, fissure, fistula, abscess, prolapse, and other anorectal conditions.",
    items: [
      { slug: "piles-hemorrhoids-treatment", title: "Piles (Hemorrhoids) Treatment",
        imagePath: "/images/Gemini_Generated_Image_ec12614a77a0b000.png"
       },
      { slug: "anal-fissure-treatment", title: "Anal Fissure Treatment",
        imagePath: "/images/Gemini_Generated_Image_006d767b07216bfe.png"
       },
        { slug: "anal-fistula-treatment", title: "Anal Fistula Treatment",imagePath: "/images/Gemini_Generated_Image_036672a17080aed7.png" },
      { slug: "pilonidal-sinus", title: "Pilonidal Sinus Treatment",imagePath: "/images/Gemini_Generated_Image_d81141357214a7ee.png" },
      { slug: "perianal-abscess-treatment", title: "Perianal Abscess Treatment",
        imagePath: "/images/Gemini_Generated_Image_35a213dd60a4ad96.png"
       },
      { slug: "rectal-prolapse-treatment", title: "Rectal Prolapse Treatment",
        imagePath: "/images/Gemini_Generated_Image_2d9164f8fdc05f4a.png"
       },
      { slug: "anal-skin-tag-treatment", title: "Anal Skin Tag Treatment" ,
        imagePath: "/images/Gemini_Generated_Image_667ed9e0a195a7123456789.png"
      },
      { slug: "anal-polyps-treatment", title: "Anal Polyps Treatment",imagePath: "/images/Gemini_Generated_Image_8e956a4f473c7096.png" },
      { slug: "rectal-bleeding-evaluation", title: "Rectal Bleeding Evaluation",
        imagePath: "/images/Gemini_Generated_Image_82432b0c0bb740de.png"
       },
      {
        slug: "anal-sphincter-disorders",
        title: "Anal Sphincter Disorders",
        imagePath: "/images/Gemini_Generated_Image_22095b9c12a049c8.png",
      },
      {
        slug: "fecal-incontinence",
        title: "Fecal Incontinence",
        imagePath: "/images/Gemini_Generated_Image_952a43cb14acfe43.png",
      },
    ],
  },
  {
    slug: "laparoscopic-surgery",
    title: "Laparoscopic Surgery",
    shortTitle: "Laparoscopic Surgery",
    icon: "Scan",
    imagePath: "/images/Gemini_Generated_Image_46a6a77344767bb5.png",
    description:
      "Keyhole surgery for selected hernia, gallbladder, appendix, gynaecological, and abdominal conditions when laparoscopy is suitable.",
    items: [
      { slug: "laparoscopic-hernia-surgery", title: "All Types of Hernia Surgery",
        imagePath: "/images/Gemini_Generated_Image_d755afa620ff57d0.png",
       },
      {
        slug: "laparoscopic-gallbladder-surgery",
        title: "Laparoscopic Gallbladder Stone Surgery",
        imagePath: "/images/Gemini_Generated_Image_46a6a77344767bb5.png",
      },
      { slug: "laparoscopic-appendix-surgery", title: "Laparoscopic Appendix Surgery",
        imagePath: "/images/Gemini_Generated_Image_a96e305ee21c2221.png",
       },
      // {
      //   slug: "laparoscopic-uterus-ovarian-surgery",
      //   title: "Laparoscopic Uterus & Ovarian Surgery",
      // },
      // { slug: "laparoscopic-varicocele-surgery", title: "Laparoscopic Varicocele Surgery" },
      // { slug: "laparoscopic-intestinal-surgery", title: "Laparoscopic Intestinal Surgery" },
      // {
      //   slug: "laparoscopic-hydatid-cyst-surgery",
      //   title: "Laparoscopic Hydatid Cyst Surgery",
      // },
      // {
      //   slug: "laparoscopic-liver-abscess-drainage",
      //   title: "Laparoscopic Liver Abscess Drainage",
      // },
    ],
  },
  {
    slug: "minor-general-surgery",
    title: "Minor & General Surgery",
    shortTitle: "Minor & General Surgery",
    icon: "ShieldCheck",
    imagePath: "/images/treatment-minor-surgery.jpg",
    description:
      "Day-care and general surgical care for lumps, wounds, infections, toenail problems, and related procedures.",
    items: [
      { slug: "ingrown-toenail-treatment", title: "Ingrown Toenail Treatment",imagePath: "/images/Ingrown-Toenail-Treatment.png" },
      { slug: "cyst-lipoma-removal", title: "Cyst & Lipoma Removal", imagePath: "/images/cyst-lipoma.png" },
      // {
      //   slug: "breast-lump-evaluation-surgery",
      //   title: "Breast Lump Evaluation & Surgery",
      // },
      // { slug: "gynecomastia-treatment", title: "Gynecomastia Treatment" },
      // { slug: "varicocele-treatment", title: "Varicocele Treatment" },
      // { slug: "cellulitis-treatment", title: "Cellulitis Treatment" },
      // { slug: "skin-grafting", title: "Skin Grafting" },
      { slug: "surgical-debridement", title: "Surgical Debridement", imagePath: "/images/Surgical-Debridement.png" },
      // { slug: "lymph-node-biopsy", title: "Lymph Node Biopsy" },
      {
        slug: "wound-care-diabetic-foot",
        title: "Wound Care",
        imagePath: "/images/Wound-Care.png",
      },
      {
        slug: "diabetic-foot-treatment",
        title: "Diabetic Foot Treatment",
        imagePath: "/images/diabetic-foot.png",
      },
      { slug: "abscess-drainage-surgery", title: "Abscess Drainage Surgery" , imagePath: "/images/treatment-abscess-drainage.png"},
    ],
  },
  {
    slug: "varicose-veins-treatment",
    title: "Varicose Veins Treatment",
    shortTitle: "Varicose Veins",
    icon: "GitBranch",
    imagePath: "/images/treatment-varicose-veins.jpg",
    description:
      "Assessment of leg vein problems and discussion of laser treatment when it is clinically suitable.",
    items: [
      { slug: "varicose-veins-evaluation", title: "Varicose Veins Evaluation",imagePath: "/images/Varicose-Veins-Evaluation.png" },
      { slug: "laser-varicose-veins", title: "Laser Treatment for Varicose Veins",imagePath: "/images/Laser-Treatment-for-Varicose Veins.png" },
    ],
  },
  {
    slug: "emergency-surgical-care",
    title: "Emergency Surgical Care",
    shortTitle: "Emergency Care",
    icon: "Siren",
    imagePath: "/images/treatment-emergency.jpg",
    description:
      "Urgent hospital assessment for conditions that should not wait for a routine clinic visit.",
    items: [
      // { slug: "intestinal-perforation", title: "Intestinal Perforation" },
      // { slug: "obstructed-hernia", title: "Obstructed Hernia" },
      // { slug: "ruptured-ectopic-pregnancy", title: "Ruptured Ectopic Pregnancy" },
      { slug: "intestinal-obstruction", title: "Intestinal Obstruction",imagePath: "/images/Obstructed-Hernia.png" },
      { slug: "grade-4-piles", title: "Grade 4 Piles",imagePath: "/images/Grade-4-Piles.png" },
      { slug: "emergency-perianal-abscess", title: "Perianal Abscess", imagePath: "/images/Gemini_Generated_Image_35a213dd60a4ad96.png" },
      { slug: "emergency-abscess-drainage", title: "Abscess Drainage" ,imagePath: "/images/treatment-abscess.png" },
      // { slug: "necrotizing-fasciitis", title: "Necrotizing Fasciitis" },
    ],
  },
];

const categoryBySlug = new Map(
  treatmentCategories.map((category) => [category.slug, category])
);

const catalogItems = treatmentCategories.flatMap((category) =>
  category.items.map((item) => ({ ...item, categorySlug: category.slug, icon: category.icon }))
);

const existingBySlug = new Map(
  detailedServices.map((service) => [service.slug, service])
);

function standardPlan(focus: string): TreatmentCopy["procedure"] {
  return [
    {
      title: "Consultation & examination",
      detail: `Symptoms, history, and a focused examination help confirm whether ${focus} is the likely problem.`,
    },
    {
      title: "Tests if needed",
      detail:
        "Blood tests, ultrasound, or other investigations are advised only when they will change the plan.",
    },
    {
      title: "Discuss suitable options",
      detail:
        "Medicines, observation, laser, laparoscopic, or open surgery are explained with expected limits and recovery.",
    },
    {
      title: "Follow-up",
      detail:
        "Wound care, activity, and warning signs are reviewed after any procedure or medical treatment.",
    },
  ];
}

function standardRecovery(): TreatmentCopy["recovery"] {
  return [
    {
      title: "Early recovery",
      detail:
        "Discomfort, swelling, or a short period of rest is common. Medicines are used only as prescribed.",
    },
    {
      title: "Return to routine",
      detail:
        "Light activity often resumes first. Work, driving, and lifting wait until review if advised.",
    },
    {
      title: "When to seek help",
      detail:
        "Contact the clinic or hospital for fever, heavy bleeding, increasing pain, or wound changes.",
    },
  ];
}

function emergencyPlan(focus: string): TreatmentCopy["procedure"] {
  return [
    {
      title: "Urgent hospital assessment",
      detail: `${focus} needs prompt evaluation. Do not wait for a routine appointment if pain, fever, vomiting, or collapse is present.`,
    },
    {
      title: "Stabilisation",
      detail:
        "Fluids, antibiotics, pain relief, and tests are given as needed while the surgical team confirms the diagnosis.",
    },
    {
      title: "Procedure if indicated",
      detail:
        "Surgery or drainage is planned once the patient is stable enough. The exact operation depends on findings.",
    },
    {
      title: "Hospital recovery",
      detail:
        "Observation, wound care, and medicines continue until eating, walking, and pain are improving.",
    },
  ];
}

const treatmentCopy: Record<string, TreatmentCopy> = {
  "laser-piles-treatment": {
    tagline: "Laser care for selected haemorrhoids after clinical assessment.",
    description:
      "Laser piles treatment may be discussed for selected patients with bleeding, swelling, or discomfort from haemorrhoids. Suitability is confirmed only after examination.",
    highlights: [
      "Examination before any laser plan",
      "Medical care tried when appropriate",
      "Recovery advice after the procedure",
    ],
    overview: [
      "Piles, also called haemorrhoids, are swollen vascular cushions in the anal canal. They can cause bleeding, itching, or a lump.",
      "Early grades often start with diet, medicines, and bowel-habit care. Laser treatment is one option when symptoms persist and examination supports it.",
      "The consultation explains whether laser, another procedure, or continued medical care is reasonable for that patient.",
    ],
    whoItHelps: [
      "Bleeding during or after passing stool",
      "Anal discomfort or swelling",
      "Piles that keep returning after medicines",
      "Patients seeking a minimally invasive option when suitable",
    ],
    procedure: standardPlan("piles"),
    recovery: standardRecovery(),
    faqs: [
      {
        question: "Is laser treatment used for every piles patient?",
        answer:
          "No. Grade, symptoms, and overall health decide the plan. Some patients need medicines only.",
      },
      {
        question: "How is this different from medicines alone?",
        answer:
          "Medicines ease symptoms. Laser treatment is considered when a procedure is needed and examination shows it is suitable.",
      },
    ],
  },
  "laser-varicose-veins": {
    tagline: "Laser treatment for selected varicose veins in the legs.",
    description:
      "Laser treatment for varicose veins may close diseased superficial veins in selected patients. A vein assessment comes before any procedure is advised.",
    highlights: [
      "Leg examination and symptoms reviewed first",
      "Laser discussed only when suitable",
      "Walking and compression advice after care",
    ],
    overview: [
      "Varicose veins are enlarged, twisted veins, usually in the legs. They may cause aching, swelling, itching, or skin change.",
      "Not every visible vein needs a procedure. Evaluation looks at symptoms, skin, and whether deeper veins are involved.",
      "When treatment is needed, laser ablation is one option among others. The plan depends on vein mapping and overall health.",
    ],
    whoItHelps: [
      "Aching or heavy legs after standing",
      "Visible bulging veins",
      "Ankle swelling linked with vein disease",
      "Skin darkening or itching over varicose veins",
    ],
    procedure: standardPlan("varicose veins"),
    recovery: [
      {
        title: "After the procedure",
        detail:
          "Walking is usually encouraged. Compression stockings may be advised for a period.",
      },
      {
        title: "Bruising",
        detail:
          "Mild bruising or tightness along the treated vein can occur and usually settles.",
      },
      {
        title: "Follow-up",
        detail:
          "Review checks healing and whether further vein care is needed.",
      },
    ],
    faqs: [
      {
        question: "Do all varicose veins need laser treatment?",
        answer:
          "No. Some patients improve with activity, elevation, and compression. A procedure is discussed when symptoms or complications justify it.",
      },
      {
        question: "Will the veins disappear immediately?",
        answer:
          "Treated veins close over time. Visible change is gradual and reviewed at follow-up.",
      },
    ],
  },
  "laser-pilonidal-sinus": {
    tagline: "Laser option for selected pilonidal sinus after infection is controlled.",
    description:
      "Laser pilonidal treatment may be considered for selected natal-cleft sinus disease. An acute abscess is usually drained first.",
    highlights: [
      "Infection assessed before a planned procedure",
      "Laser discussed for suitable tracts",
      "Hygiene and hair-care advice after healing",
    ],
    overview: [
      "Pilonidal sinus can cause pain, a pit, or discharge near the tailbone. Hair and prolonged sitting can contribute.",
      "An acute abscess often needs drainage. Laser treatment is considered later for selected chronic or recurrent disease.",
      "Other surgical methods remain appropriate when the sinus is extensive.",
    ],
    whoItHelps: [
      "Discharge or a pit in the buttock cleft",
      "Repeated pilonidal infection",
      "Pain while sitting",
      "Patients reviewed after abscess drainage",
    ],
    procedure: standardPlan("pilonidal sinus"),
    recovery: standardRecovery(),
    faqs: [
      {
        question: "Can laser be used during an acute abscess?",
        answer:
          "An acute abscess is usually drained first. A planned laser procedure is considered once infection is quieter.",
      },
      {
        question: "Can pilonidal sinus return?",
        answer:
          "Yes. Hygiene, hair control, and follow-up help reduce recurrence after any technique.",
      },
    ],
  },
  "laser-diabetic-foot": {
    tagline: "Laser-assisted care as part of diabetic foot assessment.",
    description:
      "Diabetic foot problems need prompt wound, infection, and circulation review. Laser treatment may support selected wound care; it does not replace debridement or urgent infection control when those are needed.",
    highlights: [
      "Wound, infection, and sugar control reviewed together",
      "Laser used only as part of a wider plan",
      "Urgent care if spreading infection is present",
    ],
    overview: [
      "Diabetes can reduce sensation and healing in the feet. A small wound can worsen if infection or poor blood flow is missed.",
      "Treatment may include offloading, dressings, antibiotics, debridement, and circulation review. Laser therapy is considered only in selected cases.",
      "Spreading redness, fever, black tissue, or severe pain needs emergency assessment.",
    ],
    whoItHelps: [
      "A foot ulcer or non-healing wound in diabetes",
      "Discharge, swelling, or reduced sensation",
      "Need for structured wound review",
      "Patients already under diabetes care who need surgical input",
    ],
    procedure: standardPlan("a diabetic foot wound"),
    recovery: [
      {
        title: "Wound protection",
        detail:
          "Offloading and dressing care continue until the wound is stable.",
      },
      {
        title: "Sugar and infection review",
        detail:
          "Glucose control and infection signs are followed with the treating team.",
      },
      {
        title: "Urgent warning signs",
        detail:
          "Fever, spreading redness, foul discharge, or black skin needs same-day hospital care.",
      },
    ],
    faqs: [
      {
        question: "Is laser enough to treat a diabetic foot ulcer?",
        answer:
          "No. Wound care, pressure relief, infection control, and circulation assessment remain essential.",
      },
      {
        question: "When is diabetic foot an emergency?",
        answer:
          "Seek urgent care for fever, rapidly spreading infection, severe pain, or black tissue.",
      },
    ],
  },
  "piles-hemorrhoids-treatment": {
    tagline: "Stepwise care for piles, from medicines to procedures when needed.",
    description:
      "Piles treatment starts with confirming the diagnosis. Many patients improve with diet and medicines; a procedure is discussed when symptoms persist.",
    highlights: [
      "Differentiates piles from fissure and other bleeding",
      "Medical care first when appropriate",
      "Laser or other surgery only if indicated",
    ],
    overview: [
      "Haemorrhoids may cause bleeding, itching, mucus, or a lump. Constipation and straining are common triggers.",
      "Grade and symptoms guide care. Not every patient needs surgery.",
      "If a procedure is advised, laser surgery is one option among others and is explained before consent.",
    ],
    whoItHelps: [
      "Bleeding with bowel movements",
      "Anal lump or swelling",
      "Itching or mucus discharge",
      "Symptoms not settling with home care",
    ],
    procedure: standardPlan("piles"),
    recovery: standardRecovery(),
    faqs: [
      {
        question: "Can piles be treated without surgery?",
        answer:
          "Yes. Many early cases improve with fibre, fluids, medicines, and avoiding straining.",
      },
      {
        question: "When is a procedure considered?",
        answer:
          "When bleeding, prolapse, or pain continues despite medical care, or when examination shows advanced disease.",
      },
    ],
  },
  "anal-fissure-treatment": {
    tagline: "Medical and surgical options for a painful anal tear.",
    description:
      "Anal fissure treatment focuses on pain relief and healing. Many fissures improve with medicines and stool care; a procedure is considered if the tear becomes chronic.",
    highlights: [
      "Pain and constipation addressed first",
      "Diagnosis separated from piles",
      "Procedure planned only if healing fails",
    ],
    overview: [
      "A fissure is a small tear that often causes cutting pain during and after stool, sometimes with a streak of blood.",
      "Acute fissures frequently heal with softeners, sitz baths, and local treatment.",
      "Chronic fissure may need a procedure. Laser treatment is one option after examination.",
    ],
    whoItHelps: [
      "Sharp pain while passing stool",
      "Bleeding with bowel movements",
      "Symptoms lasting several weeks",
      "Fissure that returns after temporary relief",
    ],
    procedure: standardPlan("an anal fissure"),
    recovery: standardRecovery(),
    faqs: [
      {
        question: "Is fissure the same as piles?",
        answer:
          "No. A fissure is a tear; piles are swollen cushions. Examination decides the correct plan.",
      },
      {
        question: "Can a fissure heal without surgery?",
        answer:
          "Yes. Many acute fissures heal with medical care. Surgery is considered when healing does not occur.",
      },
    ],
  },
  "anal-fistula-treatment": {
    tagline: "Assessment and treatment planning for anal fistula.",
    description:
      "An anal fistula is an abnormal tract that often follows an abscess. Mapping the tract comes before any laser or surgical plan.",
    highlights: [
      "Tract complexity reviewed carefully",
      "Continence safety considered",
      "Technique chosen after assessment",
    ],
    overview: [
      "Fistula-in-ano can cause discharge, recurrent swelling, or pain near the anus.",
      "Antibiotics may settle infection, but a formed tract usually needs a procedure.",
      "Laser surgery is one technique. Complex tracts may need a different operation to protect the sphincter.",
    ],
    whoItHelps: [
      "Persistent discharge near the anus",
      "Repeated abscess",
      "Pain with sitting",
      "A fistula that has recurred after earlier care",
    ],
    procedure: standardPlan("an anal fistula"),
    recovery: standardRecovery(),
    faqs: [
      {
        question: "Will medicines close a fistula?",
        answer:
          "Medicines may control infection. A formed tract usually needs a procedure.",
      },
      {
        question: "Is laser used for every fistula?",
        answer:
          "No. High or complex tracts may need another surgical approach.",
      },
    ],
  },
  "laser-fistula-surgery": {
    tagline: "Laser fistula surgery for selected tracts after mapping.",
    description:
      "Laser fistula surgery may be discussed when the tract and sphincter involvement make that technique suitable. Complex fistulas may need another operation.",
    highlights: [
      "Tract assessment before surgery",
      "Laser used only in suitable cases",
      "Wound review during healing",
    ],
    overview: [
      "Laser fistula surgery aims to treat the tract while limiting injury to surrounding muscle.",
      "Suitability depends on the internal opening, branches, and previous surgery.",
      "Healing can take time, and discharge may continue for a period.",
    ],
    whoItHelps: [
      "A mapped fistula considered suitable for laser",
      "Discharge from a fistula opening",
      "Patients counselled about other techniques as well",
      "Need for a sphincter-conscious plan",
    ],
    procedure: standardPlan("fistula suitable for laser surgery"),
    recovery: standardRecovery(),
    faqs: [
      {
        question: "Does laser fistula surgery always succeed?",
        answer:
          "No procedure can promise that. Healing depends on tract type, infection, and aftercare.",
      },
      {
        question: "What if the fistula is complex?",
        answer:
          "Another surgical method may be safer. That decision is made after assessment.",
      },
    ],
  },
  "perianal-abscess-treatment": {
    tagline: "Prompt care for a painful collection of pus near the anus.",
    description:
      "A perianal abscess usually needs drainage. Antibiotics alone often do not clear a formed collection. Review after drainage looks for fistula.",
    highlights: [
      "Drainage when a collection is confirmed",
      "Pain and fever assessed promptly",
      "Follow-up for possible fistula",
    ],
    overview: [
      "A perianal abscess causes throbbing pain, swelling, and sometimes fever. Sitting and passing stool can become difficult.",
      "Once pus has collected, drainage is the usual treatment. Delay can allow the infection to spread.",
      "Some patients later develop a fistula and need further assessment.",
    ],
    whoItHelps: [
      "Painful swelling near the anus",
      "Fever with local redness",
      "Difficulty sitting because of pain",
      "Recurrent swelling in the same area",
    ],
    procedure: standardPlan("a perianal abscess"),
    recovery: standardRecovery(),
    faqs: [
      {
        question: "Can an abscess settle with tablets alone?",
        answer:
          "A formed collection usually needs drainage. Medicines may be added, but they are not a substitute when pus is present.",
      },
      {
        question: "Does every abscess become a fistula?",
        answer:
          "No, but fistula can follow. Follow-up is important if discharge continues.",
      },
    ],
  },
  "rectal-prolapse-treatment": {
    tagline: "Evaluation of tissue coming down through the anus.",
    description:
      "Rectal prolapse means rectal tissue protrudes through the anus. Assessment confirms the type and whether surgery is needed.",
    highlights: [
      "Examination to confirm prolapse",
      "Bowel-habit and pelvic-floor factors reviewed",
      "Surgery discussed when prolapse persists",
    ],
    overview: [
      "Patients may notice a lump coming out during stool, mucus, bleeding, or a feeling of incomplete emptying.",
      "Partial and complete prolapse are managed differently. Constipation and straining should be addressed.",
      "Persistent complete prolapse often needs a surgical plan after fitness assessment.",
    ],
    whoItHelps: [
      "Tissue coming out during bowel movement",
      "Mucus or bleeding with a rectal lump",
      "Difficulty emptying the bowel",
      "Prolapse that no longer goes back easily",
    ],
    procedure: standardPlan("rectal prolapse"),
    recovery: standardRecovery(),
    faqs: [
      {
        question: "Is prolapse the same as piles?",
        answer:
          "No. Prolapsed piles and rectal prolapse can look similar but are different conditions.",
      },
      {
        question: "Does every prolapse need surgery?",
        answer:
          "Mild cases may be observed with bowel-habit care. Persistent or complete prolapse often needs a procedure.",
      },
    ],
  },
  "anal-skin-tag-treatment": {
    tagline: "Assessment of extra skin near the anus.",
    description:
      "Anal skin tags are extra folds of skin that may follow piles or fissure. Removal is considered if they cause hygiene problems or symptoms.",
    highlights: [
      "Tags distinguished from piles or warts",
      "Removal only if symptoms justify it",
      "Local wound care after excision",
    ],
    overview: [
      "Skin tags are usually harmless but can trap moisture and make cleaning difficult.",
      "They should be examined so that piles, fissure, or other lesions are not missed.",
      "If removal is planned, it is a minor procedure with local wound care afterwards.",
    ],
    whoItHelps: [
      "A persistent skin fold near the anus",
      "Itching or difficulty cleaning",
      "Tags after previous piles",
      "Need to exclude another anal lesion",
    ],
    procedure: standardPlan("an anal skin tag"),
    recovery: standardRecovery(),
    faqs: [
      {
        question: "Do all skin tags need removal?",
        answer:
          "No. Asymptomatic tags can be left alone after examination.",
      },
      {
        question: "Will removal stop piles from returning?",
        answer:
          "Tag removal treats extra skin. Bowel habits still matter if piles were the original cause.",
      },
    ],
  },
  "anal-polyps-treatment": {
    tagline: "Evaluation of a polyp found in the anal canal or rectum.",
    description:
      "Anal or rectal polyps need examination and, when indicated, endoscopic assessment. Removal and pathology depend on the finding.",
    highlights: [
      "Bleeding and bowel-habit change reviewed",
      "Endoscopy advised when indicated",
      "Pathology discussed after removal",
    ],
    overview: [
      "A polyp is a growth from the lining of the bowel or anal canal. Some cause bleeding; others are found during examination.",
      "Not every lump is a polyp. Piles and skin tags can look similar.",
      "If colonoscopy or removal is needed, bowel preparation and results are explained in advance.",
    ],
    whoItHelps: [
      "Rectal bleeding",
      "A lump felt or seen at the anus",
      "Change in bowel habit",
      "A polyp reported on a previous test",
    ],
    procedure: standardPlan("an anal or rectal polyp"),
    recovery: standardRecovery(),
    faqs: [
      {
        question: "Does every polyp need surgery?",
        answer:
          "Many polyps are removed endoscopically. The plan depends on size, site, and pathology.",
      },
      {
        question: "Is colonoscopy always required?",
        answer:
          "It is advised when the rest of the colon also needs assessment. That decision follows clinical review.",
      },
    ],
  },
  "rectal-bleeding-evaluation": {
    tagline: "Structured assessment of bleeding from the back passage.",
    description:
      "Rectal bleeding has several causes, including piles, fissure, and bowel disease. Evaluation aims to find the source rather than assume a diagnosis.",
    highlights: [
      "History and examination first",
      "Endoscopy or tests if indicated",
      "Urgent review for heavy bleeding",
    ],
    overview: [
      "Bright red blood on tissue or in the pan is often from piles or fissure, but that cannot be assumed.",
      "Black stool, weight loss, anaemia, or a change in bowel habit needs fuller assessment.",
      "Treatment follows the cause. Heavy bleeding, dizziness, or clots needs urgent care.",
    ],
    whoItHelps: [
      "Blood while passing stool",
      "Bleeding with pain or a lump",
      "Anaemia linked with bowel symptoms",
      "Bleeding that keeps returning",
    ],
    procedure: standardPlan("rectal bleeding"),
    recovery: [
      {
        title: "After assessment",
        detail:
          "Once the cause is clearer, the treatment plan and review date are explained.",
      },
      {
        title: "Bowel care",
        detail:
          "Fibre, fluids, and avoiding straining help while results are awaited.",
      },
      {
        title: "Urgent signs",
        detail:
          "Heavy bleeding, fainting, or black stool needs emergency review.",
      },
    ],
    faqs: [
      {
        question: "Is rectal bleeding always piles?",
        answer:
          "No. Fissure, polyps, colitis, and other bowel conditions can also bleed.",
      },
      {
        question: "When is bleeding an emergency?",
        answer:
          "Seek urgent care for heavy bleeding, dizziness, black stool, or bleeding with severe abdominal pain.",
      },
    ],
  },
  "anal-sphincter-disorders": {
    tagline: "Diagnosis and treatment of anal sphincter muscle disorders.",
    description:
      "Anal sphincter disorders involve weakness, damage, or dysfunction of the muscles responsible for controlling bowel movements. Proper assessment helps identify the cause and determine suitable treatment.",
    highlights: [
      "Detailed assessment of sphincter muscle function",
      "Evaluation of childbirth-related or surgical injuries",
      "Personalized medical and surgical treatment options",
    ],
    overview: [
      "The anal sphincter consists of muscles that help control the passage of stool and gas.",
      "Muscle weakness or injury may occur due to childbirth, previous anal surgery, trauma, or nerve-related conditions.",
      "Treatment depends on the underlying cause and may include medication, pelvic-floor rehabilitation, or sphincter repair surgery.",
    ],
    whoItHelps: [
      "Weakness of anal sphincter muscles",
      "Difficulty controlling bowel movements",
      "Sphincter injury after childbirth",
      "Muscle damage following anal surgery",
      "Reduced control over gas or stool",
    ],
    procedure: standardPlan("an anal sphincter disorder"),
    recovery: standardRecovery(),
    faqs: [
      {
        question: "What causes anal sphincter disorders?",
        answer:
          "Common causes include childbirth injuries, previous anal surgery, trauma, aging, and nerve-related problems.",
      },
      {
        question: "Can anal sphincter damage be treated without surgery?",
        answer:
          "Yes. Depending on the severity, treatment may include medication, bowel management, and pelvic-floor rehabilitation. Surgery may be considered for significant muscle damage.",
      },
    ],
  },
  "fecal-incontinence": {
    tagline: "Assessment and treatment of accidental stool or gas leakage.",
    description:
      "Fecal incontinence is the involuntary leakage of stool or gas due to problems with bowel control. Early evaluation helps identify the cause and find an appropriate treatment approach.",
    highlights: [
      "Confidential and sensitive symptom assessment",
      "Identification of possible causes of bowel leakage",
      "Individualized diet, medication, and treatment planning",
    ],
    overview: [
      "Fecal incontinence refers to the accidental passage of stool or gas when a person is unable to control bowel movements.",
      "It may result from sphincter muscle weakness, childbirth injuries, previous anal surgery, chronic diarrhoea, or nerve problems.",
      "Treatment may include dietary changes, bowel-regulating medicines, pelvic-floor exercises, or surgery in selected cases.",
    ],
    whoItHelps: [
      "Accidental leakage of stool",
      "Uncontrolled passage of gas",
      "Sudden urgency to pass stool",
      "Bowel leakage after childbirth",
      "Leakage following anal surgery",
      "Skin irritation due to frequent leakage",
    ],
    procedure: standardPlan("fecal incontinence"),
    recovery: standardRecovery(),
    faqs: [
      {
        question: "Is fecal incontinence always treated with surgery?",
        answer:
          "No. Many patients improve with dietary changes, medication, bowel management, and pelvic-floor therapy. Surgery is recommended only in selected cases.",
      },
      {
        question: "Can fecal incontinence improve with treatment?",
        answer:
          "Yes. Treatment depends on the underlying cause and severity. Many patients experience improvement with appropriate medical care and lifestyle changes.",
      },
    ],
  },
  // "laparoscopic-uterus-ovarian-surgery": {
  //   tagline: "Keyhole surgery for selected uterus and ovarian conditions.",
  //   description:
  //     "Laparoscopic uterus and ovarian surgery may be used for selected cysts, fibroids, or other gynaecological surgical problems after imaging and specialist review.",
  //   highlights: [
  //     "Ultrasound and symptoms reviewed first",
  //     "Fertility and organ-preserving options discussed when relevant",
  //     "Open surgery used if laparoscopy is not safe",
  //   ],
  //   overview: [
  //     "Ovarian cysts, fibroids, and related conditions can cause pain, bleeding, or pressure symptoms.",
  //     "Not every cyst needs surgery. Size, appearance, and symptoms guide the plan.",
  //     "When surgery is advised, laparoscopy is used if it is suitable. Emergency torsion or rupture needs urgent hospital care.",
  //   ],
  //   whoItHelps: [
  //     "Pelvic pain linked with a cyst or fibroid",
  //     "A mass needing surgical assessment",
  //     "Symptoms not settling with observation",
  //     "Patients advised keyhole surgery after review",
  //   ],
  //   procedure: standardPlan("a uterus or ovarian surgical condition"),
  //   recovery: standardRecovery(),
  //   faqs: [
  //     {
  //       question: "Do all ovarian cysts need surgery?",
  //       answer:
  //         "No. Many simple cysts are observed. Surgery is considered for persistent, large, symptomatic, or suspicious cysts.",
  //     },
  //     {
  //       question: "Is laparoscopy always possible?",
  //       answer:
  //         "No. Size, adhesions, suspected cancer, or emergency findings may need open surgery.",
  //     },
  //   ],
  // },
  // "laparoscopic-varicocele-surgery": {
  //   tagline: "Keyhole repair for selected varicoceles.",
  //   description:
  //     "Laparoscopic varicocele surgery treats enlarged scrotal veins in selected patients, usually after examination and ultrasound.",
  //   highlights: [
  //     "Pain, fertility, and examination reviewed",
  //     "Ultrasound used when needed",
  //     "Surgery only if clinically indicated",
  //   ],
  //   overview: [
  //     "A varicocele is a swelling of veins around the testis. It may cause a dragging ache or be found during fertility evaluation.",
  //     "Many varicoceles need no operation. Surgery is discussed for pain, testicular size difference, or selected fertility concerns.",
  //     "Laparoscopy is one surgical route. Recovery and recurrence risk are explained before consent.",
  //   ],
  //   whoItHelps: [
  //     "A dragging scrotal ache",
  //     "Visible or palpable varicose veins in the scrotum",
  //     "Varicocele found during fertility work-up",
  //     "Symptoms not settling with support and observation",
  //   ],
  //   procedure: standardPlan("a varicocele"),
  //   recovery: standardRecovery(),
  //   faqs: [
  //     {
  //       question: "Does every varicocele need surgery?",
  //       answer:
  //         "No. Observation is common when there is no pain, size change, or fertility indication.",
  //     },
  //     {
  //       question: "Will surgery guarantee fertility improvement?",
  //       answer:
  //         "No. Fertility depends on several factors. Surgery is one part of care when indicated.",
  //     },
  //   ],
  // },
  // "laparoscopic-intestinal-surgery": {
  //   tagline: "Keyhole surgery for selected intestinal conditions.",
  //   description:
  //     "Laparoscopic intestinal surgery may be used for selected bowel problems after imaging and diagnosis. Emergency obstruction or perforation needs urgent care.",
  //   highlights: [
  //     "Diagnosis confirmed before planned surgery",
  //     "Laparoscopy used when bowel findings allow",
  //     "Open conversion explained if needed for safety",
  //   ],
  //   overview: [
  //     "Intestinal surgery covers selected bowel conditions that have not settled with medical care.",
  //     "Planned laparoscopy depends on the disease, previous surgery, and imaging.",
  //     "Vomiting, a swollen abdomen, or severe constant pain needs emergency assessment rather than a routine visit.",
  //   ],
  //   whoItHelps: [
  //     "A bowel condition advised for surgery",
  //     "Need for keyhole assessment or resection when suitable",
  //     "Symptoms reviewed with scans",
  //     "Patients counselled about open surgery if required",
  //   ],
  //   procedure: standardPlan("an intestinal surgical condition"),
  //   recovery: standardRecovery(),
  //   faqs: [
  //     {
  //       question: "Can all bowel operations be done laparoscopically?",
  //       answer:
  //         "No. Emergency findings, dense adhesions, or cancer-related decisions may need open surgery.",
  //     },
  //     {
  //       question: "When is bowel pain an emergency?",
  //       answer:
  //         "Seek urgent care for persistent vomiting, a rigid abdomen, fever, or pain that is rapidly worsening.",
  //     },
  //   ],
  // },
  // "laparoscopic-hydatid-cyst-surgery": {
  //   tagline: "Surgical planning for selected hydatid cysts.",
  //   description:
  //     "Hydatid cyst surgery needs careful planning to reduce spill risk. Laparoscopy is used only in selected cases after imaging and medical preparation.",
  //   highlights: [
  //     "Imaging reviewed before any procedure",
  //     "Medicines may be used around surgery",
  //     "Technique chosen to limit cyst spill",
  //   ],
  //   overview: [
  //     "A hydatid cyst is caused by a parasitic infection, often in the liver. Many patients have few symptoms until the cyst enlarges.",
  //     "Surgery is considered for selected symptomatic or complicated cysts. Not every cyst is operated immediately.",
  //     "Laparoscopy is possible in selected anatomy. Open surgery remains appropriate when safer.",
  //   ],
  //   whoItHelps: [
  //     "A hydatid cyst confirmed on imaging",
  //     "Pain or pressure from a liver cyst",
  //     "Need for surgical review after medical advice",
  //     "Complicated cysts needing hospital care",
  //   ],
  //   procedure: standardPlan("a hydatid cyst"),
  //   recovery: standardRecovery(),
  //   faqs: [
  //     {
  //       question: "Is every hydatid cyst treated with laparoscopy?",
  //       answer:
  //         "No. Site, size, and complication risk decide the approach.",
  //     },
  //     {
  //       question: "Are medicines needed?",
  //       answer:
  //         "Anti-parasitic medicines are often used around treatment. The exact course is decided by the treating team.",
  //     },
  //   ],
  // },
  // "laparoscopic-liver-abscess-drainage": {
  //   tagline: "Drainage of selected liver abscesses, including a laparoscopic route when needed.",
  //   description:
  //     "Liver abscess treatment usually starts with antibiotics and image-guided drainage. Laparoscopic drainage is considered when simpler drainage is not suitable.",
  //   highlights: [
  //     "Fever and imaging reviewed promptly",
  //     "Antibiotics started as advised",
  //     "Drainage method chosen by abscess type and response",
  //   ],
  //   overview: [
  //     "A liver abscess can cause fever, right-upper abdominal pain, and feeling unwell. Blood tests and ultrasound or CT help confirm it.",
  //     "Many abscesses drain with a needle or catheter under imaging. Surgery is reserved for selected cases.",
  //     "High fever, jaundice, or collapse needs hospital care.",
  //   ],
  //   whoItHelps: [
  //     "Fever with right-upper abdominal pain",
  //     "A liver abscess seen on scan",
  //     "Incomplete response to initial drainage",
  //     "Need for surgical drainage review",
  //   ],
  //   procedure: standardPlan("a liver abscess"),
  //   recovery: standardRecovery(),
  //   faqs: [
  //     {
  //       question: "Does every liver abscess need laparoscopy?",
  //       answer:
  //         "No. Antibiotics and image-guided drainage treat many cases. Surgery is for selected situations.",
  //     },
  //     {
  //       question: "How long do antibiotics continue?",
  //       answer:
  //         "The course depends on the organism, size, and clinical response. Stopping early can allow relapse.",
  //     },
  //   ],
  // },
  "ingrown-toenail-treatment": {
    tagline: "Care for a toenail growing into the surrounding skin.",
    description:
      "Ingrown toenail treatment ranges from nail care and infection control to a minor procedure when the nail keeps embedding.",
    highlights: [
      "Infection treated before or with a procedure",
      "Nail-edge surgery for recurrent cases",
      "Footwear and trimming advice after care",
    ],
    overview: [
      "An ingrown toenail causes pain, redness, and sometimes pus along the nail edge, often the big toe.",
      "Mild cases may settle with soaking, correct trimming, and footwear changes.",
      "Recurrent or infected nails may need partial nail removal with treatment of the nail bed.",
    ],
    whoItHelps: [
      "Pain along a toenail edge",
      "Swelling or discharge beside the nail",
      "Repeated ingrown toenail",
      "Difficulty walking because of nail pain",
    ],
    procedure: standardPlan("an ingrown toenail"),
    recovery: standardRecovery(),
    faqs: [
      {
        question: "Will cutting the nail at home always work?",
        answer:
          "Incorrect cutting can worsen embedding. Recurrent cases often need professional nail-edge treatment.",
      },
      {
        question: "Can the nail grow back the same way?",
        answer:
          "Partial nail-bed treatment reduces recurrence, but footwear and trimming still matter.",
      },
    ],
  },
  "cyst-lipoma-removal": {
    tagline: "Assessment and removal of selected cysts and fatty lumps.",
    description:
      "Cysts and lipomas are common lumps. Removal is considered for growth, pain, infection, or diagnostic uncertainty after examination.",
    highlights: [
      "Lump examined before removal",
      "Infected cysts treated first",
      "Tissue sent for testing when indicated",
    ],
    overview: [
      "A lipoma is a fatty lump. A cyst may contain keratin and can become infected.",
      "Not every lump needs surgery. Change in size, pain, or uncertain diagnosis prompts review.",
      "Removal is usually a minor procedure. The wound is closed and reviewed as advised.",
    ],
    whoItHelps: [
      "A growing or painful lump",
      "A cyst that has become infected",
      "A lump causing pressure or cosmetic concern",
      "Need to confirm the nature of a lump",
    ],
    procedure: standardPlan("a cyst or lipoma"),
    recovery: standardRecovery(),
    faqs: [
      {
        question: "Do all lipomas need removal?",
        answer:
          "No. Quiet, typical lipomas can be observed. Removal is for symptoms, growth, or diagnostic need.",
      },
      {
        question: "Can a cyst come back?",
        answer:
          "Recurrence is possible if the cyst lining remains. Complete removal reduces that risk.",
      },
    ],
  },
  // "breast-lump-evaluation-surgery": {
  //   tagline: "Careful assessment of a breast lump before any surgery.",
  //   description:
  //     "A breast lump needs clinical examination and, when indicated, imaging or biopsy. Surgery is planned only after the nature of the lump is clearer.",
  //   highlights: [
  //     "Examination and indicated tests first",
  //     "No assumption that every lump is harmless",
  //     "Surgery discussed after results",
  //   ],
  //   overview: [
  //     "Breast lumps have many causes, including cysts and benign tumours. Some need urgent specialist assessment.",
  //     "Age, family history, skin change, and nipple discharge are reviewed.",
  //     "If excision is advised, the plan and pathology are explained beforehand.",
  //   ],
  //   whoItHelps: [
  //     "A newly noticed breast lump",
  //     "A lump that is changing",
  //     "Nipple discharge or skin change with a lump",
  //     "Need for surgical biopsy or excision",
  //   ],
  //   procedure: standardPlan("a breast lump"),
  //   recovery: standardRecovery(),
  //   faqs: [
  //     {
  //       question: "Does every breast lump need surgery?",
  //       answer:
  //         "No. Some lumps are observed after imaging. Biopsy or excision is advised when results or clinical findings require it.",
  //     },
  //     {
  //       question: "Should a new lump be checked promptly?",
  //       answer:
  //         "Yes. Early assessment is safer than waiting, even if many lumps are benign.",
  //     },
  //   ],
  // },
  // "gynecomastia-treatment": {
  //   tagline: "Evaluation of male breast enlargement.",
  //   description:
  //     "Gynecomastia is enlargement of male breast tissue. Assessment looks for medicines, hormone causes, and whether surgery is appropriate.",
  //   highlights: [
  //     "Cause reviewed before surgery",
  //     "Observation when enlargement is mild",
  //     "Surgery discussed for persistent tissue",
  //   ],
  //   overview: [
  //     "Gynecomastia can occur in adolescence or later life. Tenderness and a firm disc under the nipple are common.",
  //     "Medicines, weight change, and medical conditions are considered.",
  //     "Surgery may be discussed if tissue persists and causes distress, after other causes are reviewed.",
  //   ],
  //   whoItHelps: [
  //     "Enlarged male breast tissue",
  //     "Nipple tenderness",
  //     "Persistent enlargement after observation",
  //     "Need to exclude another breast lump",
  //   ],
  //   procedure: standardPlan("gynecomastia"),
  //   recovery: standardRecovery(),
  //   faqs: [
  //     {
  //       question: "Does teenage gynecomastia always need surgery?",
  //       answer:
  //         "No. Many cases settle with time. Surgery is considered if it persists and the patient wants treatment.",
  //     },
  //     {
  //       question: "Can medicines cause it?",
  //       answer:
  //         "Yes. A medicine review is part of assessment before any operation.",
  //     },
  //   ],
  // },
  // "varicocele-treatment": {
  //   tagline: "Assessment and treatment options for varicocele.",
  //   description:
  //     "Varicocele treatment includes observation, support, and surgery in selected patients with pain, testicular change, or fertility concerns.",
  //   highlights: [
  //     "Examination of the scrotum",
  //     "Ultrasound when indicated",
  //     "Surgery only if criteria are met",
  //   ],
  //   overview: [
  //     "Varicocele feels like a bag of worms in the scrotum and may ache after standing.",
  //     "Many men need no treatment. Fertility decisions are made with the wider clinical picture.",
  //     "Open or laparoscopic repair may be offered when surgery is indicated.",
  //   ],
  //   whoItHelps: [
  //     "Scrotal ache or heaviness",
  //     "A palpable varicocele",
  //     "Fertility evaluation with varicocele",
  //     "A difference in testicular size in adolescents, when relevant",
  //   ],
  //   procedure: standardPlan("varicocele"),
  //   recovery: standardRecovery(),
  //   faqs: [
  //     {
  //       question: "Is surgery required for painless varicocele?",
  //       answer:
  //         "Often no. Observation is reasonable unless other indications are present.",
  //     },
  //     {
  //       question: "Can varicocele return after surgery?",
  //       answer:
  //         "Recurrence is possible. Follow-up reviews symptoms and examination.",
  //     },
  //   ],
  // },
  // "cellulitis-treatment": {
  //   tagline: "Medical and surgical review of spreading skin infection.",
  //   description:
  //     "Cellulitis is a spreading skin and soft-tissue infection. Most cases need antibiotics; abscess or necrotising infection needs urgent surgical review.",
  //   highlights: [
  //     "Redness, fever, and spread assessed",
  //     "Antibiotics when infection is confirmed",
  //     "Urgent care if the infection is rapidly worsening",
  //   ],
  //   overview: [
  //     "Cellulitis causes warm, red, tender skin, sometimes with fever. A cut, ulcer, or athlete’s foot can be the entry point.",
  //     "Marked borders may be drawn to watch spread. Diabetes and poor circulation increase risk.",
  //     "Severe pain, blistering, or rapidly advancing infection needs emergency hospital care.",
  //   ],
  //   whoItHelps: [
  //     "Spreading redness and warmth of the skin",
  //     "Fever with a skin infection",
  //     "Cellulitis around a wound or ulcer",
  //     "Infection not settling with initial treatment",
  //   ],
  //   procedure: standardPlan("cellulitis"),
  //   recovery: [
  //     {
  //       title: "Antibiotic course",
  //       detail:
  //         "Complete the prescribed course even if redness starts to fade.",
  //     },
  //     {
  //       title: "Limb elevation",
  //       detail:
  //         "Rest and elevation help swelling while infection settles.",
  //     },
  //     {
  //       title: "Urgent review",
  //       detail:
  //         "Return promptly if redness spreads, fever rises, or pain becomes severe.",
  //     },
  //   ],
  //   faqs: [
  //     {
  //       question: "Does cellulitis always need surgery?",
  //       answer:
  //         "No. Many cases settle with antibiotics. Surgery is needed for abscess or deeper infection.",
  //     },
  //     {
  //       question: "When is it an emergency?",
  //       answer:
  //         "Seek urgent care for rapid spread, severe pain, blistering, confusion, or fever with feeling very unwell.",
  //     },
  //   ],
  // },
  // "skin-grafting": {
  //   tagline: "Skin grafting to cover selected wounds that cannot close on their own.",
  //   description:
  //     "Skin grafting places a thin layer of skin onto a prepared wound. It is used for selected burns, trauma, or surgical defects after the wound bed is ready.",
  //   highlights: [
  //     "Wound bed prepared before grafting",
  //     "Donor site care explained",
  //     "Dressings and immobilisation as advised",
  //   ],
  //   overview: [
  //     "A graft may be considered when a wound is too large to close directly or to heal quickly by dressings alone.",
  //     "Infection must be controlled first. Diabetes and blood flow affect graft take.",
  //     "The grafted area and donor site both need dressing care.",
  //   ],
  //   whoItHelps: [
  //     "A wound that needs coverage",
  //     "Selected burns or traumatic skin loss",
  //     "A surgical defect not suitable for simple closure",
  //     "Wounds reviewed after debridement",
  //   ],
  //   procedure: standardPlan("a wound that may need grafting"),
  //   recovery: [
  //     {
  //       title: "Graft protection",
  //       detail:
  //         "The grafted area is kept still and dressed as advised so the graft can take.",
  //     },
  //     {
  //       title: "Donor site",
  //       detail:
  //         "The donor area can sting like a graze and is dressed separately.",
  //     },
  //     {
  //       title: "Review",
  //       detail:
  //         "Dressing changes check whether the graft has taken and watch for infection.",
  //     },
  //   ],
  //   faqs: [
  //     {
  //       question: "Is grafting needed for every wound?",
  //       answer:
  //         "No. Many wounds heal with dressings and time. Grafting is for selected defects.",
  //     },
  //     {
  //       question: "Will the grafted skin look the same as surrounding skin?",
  //       answer:
  //         "Colour and texture can differ. Function and wound closure are the first goals.",
  //     },
  //   ],
  // },
  "surgical-debridement": {
    tagline: "Removal of dead or infected tissue to help a wound heal.",
    description:
      "Surgical debridement clears unhealthy tissue from a wound. It is used for selected infected, diabetic, or traumatic wounds after assessment.",
    highlights: [
      "Dead tissue removed under suitable anaesthesia",
      "Infection and blood flow reviewed",
      "Further dressings or grafting planned if needed",
    ],
    overview: [
      "Dead tissue can hide infection and delay healing. Debridement creates a cleaner wound bed.",
      "The procedure may be done in clinic or theatre depending on depth and pain.",
      "Repeat debridement is sometimes required until the wound is stable.",
    ],
    whoItHelps: [
      "A wound with slough or dead tissue",
      "Diabetic or infected wounds",
      "Wounds not progressing with dressings alone",
      "Need for surgical cleaning before further repair",
    ],
    procedure: standardPlan("a wound needing debridement"),
    recovery: standardRecovery(),
    faqs: [
      {
        question: "Is debridement the same as a simple dressing?",
        answer:
          "No. Dressings cover the wound. Debridement removes unhealthy tissue.",
      },
      {
        question: "Will one sitting always be enough?",
        answer:
          "Not always. Deeper or infected wounds may need staged cleaning.",
      },
    ],
  },
  // "lymph-node-biopsy": {
  //   tagline: "Sampling of an enlarged lymph node when diagnosis is needed.",
  //   description:
  //     "Lymph node biopsy removes part or all of a node for laboratory testing. It is advised when examination and scans cannot give a clear answer.",
  //   highlights: [
  //     "Node examined and imaged when needed",
  //     "Biopsy type chosen for the clinical question",
  //     "Results explained at follow-up",
  //   ],
  //   overview: [
  //     "Lymph nodes enlarge with infection and, less often, with other diseases. Most settle.",
  //     "A node that persists, grows, or feels hard may need biopsy.",
  //     "The procedure is usually minor, but the result guides any further treatment.",
  //   ],
  //   whoItHelps: [
  //     "A lymph node that remains enlarged",
  //     "A hard or growing node",
  //     "Need for tissue diagnosis",
  //     "Nodes reviewed after scans",
  //   ],
  //   procedure: standardPlan("an enlarged lymph node"),
  //   recovery: standardRecovery(),
  //   faqs: [
  //     {
  //       question: "Does every enlarged node need biopsy?",
  //       answer:
  //         "No. Many reactive nodes are observed. Biopsy is for persistent or concerning nodes.",
  //     },
  //     {
  //       question: "When are results available?",
  //       answer:
  //         "Timing depends on the laboratory. The review appointment is set to discuss the report.",
  //     },
  //   ],
  // },
  "wound-care": {
    tagline: "Comprehensive care for chronic, infected, and slow-healing wounds.",
    description:
      "Wound care focuses on cleaning, protecting, and treating injuries that are not healing properly. Proper assessment helps identify infection, damaged tissue, and factors affecting wound healing.",
    highlights: [
      "Detailed wound assessment and measurement",
      "Professional dressing and infection management",
      "Treatment planning for faster wound healing",
    ],
    overview: [
      "Some wounds take longer to heal due to infection, poor circulation, pressure, or underlying health conditions.",
      "Treatment may involve wound cleaning, regular dressing, removal of dead tissue, and management of infection.",
      "Regular monitoring helps track healing progress and identify complications at an early stage.",
    ],
    whoItHelps: [
      "Non-healing wounds",
      "Chronic or recurring wounds",
      "Infected wounds with discharge or odour",
      "Surgical wounds requiring regular dressing",
      "Wounds with dead or damaged tissue",
      "Skin injuries requiring professional wound care",
    ],
    procedure: standardPlan("a chronic or non-healing wound"),
    recovery: [
      {
        title: "Dressing schedule",
        detail:
          "Change dressings according to medical advice and keep the wound protected between visits.",
      },
      {
        title: "Wound protection",
        detail:
          "Avoid unnecessary pressure, friction, or injury to the affected area.",
      },
      {
        title: "Warning signs",
        detail:
          "Increasing pain, swelling, fever, spreading redness, or unusual discharge requires prompt medical review.",
      },
    ],
    faqs: [
      {
        question: "How often should a wound dressing be changed?",
        answer:
          "The dressing schedule depends on the wound type, amount of discharge, and healing condition. Follow the treating doctor's instructions.",
      },
      {
        question: "When should I consult a doctor for a wound?",
        answer:
          "Consult a doctor if a wound is not healing, develops increasing redness or swelling, produces pus, or becomes increasingly painful.",
      },
    ],
  },

  "diabetic-foot-treatment": {
    tagline: "Specialized treatment for diabetic foot ulcers and infections.",
    description:
      "Diabetic foot treatment focuses on managing foot ulcers, preventing infection, improving wound healing, and protecting the foot from serious complications associated with diabetes.",
    highlights: [
      "Assessment of diabetic foot ulcers and circulation",
      "Infection control and specialized wound dressings",
      "Pressure relief and prevention of further tissue damage",
    ],
    overview: [
      "Diabetes can damage nerves and reduce blood circulation, making foot injuries difficult to detect and slower to heal.",
      "Diabetic foot ulcers require careful evaluation, regular wound care, pressure reduction, and proper blood sugar management.",
      "Treatment may include debridement, infection management, specialized dressings, and vascular or surgical evaluation when necessary.",
    ],
    whoItHelps: [
      "Diabetic foot ulcers",
      "Non-healing wounds on the feet",
      "Foot swelling or redness",
      "Pus or discharge from diabetic wounds",
      "Blackened or damaged foot tissue",
      "Recurring foot infections",
      "Foot wounds requiring specialist evaluation",
    ],
    procedure: standardPlan("a diabetic foot ulcer"),
    recovery: [
      {
        title: "Regular wound dressing",
        detail:
          "Follow the recommended dressing schedule and attend regular wound assessments to monitor healing.",
      },
      {
        title: "Pressure relief",
        detail:
          "Use prescribed footwear or offloading devices to reduce pressure on the affected foot and support healing.",
      },
      {
        title: "Blood sugar control",
        detail:
          "Maintaining blood glucose levels within the recommended range supports recovery and reduces complications.",
      },
      {
        title: "Warning signs",
        detail:
          "Fever, spreading redness, increasing swelling, pus, or black tissue requires urgent medical assessment. Do not delay care.",
      },
    ],
    faqs: [
      {
        question: "Can diabetic foot ulcers heal without surgery?",
        answer:
          "Yes. Many diabetic foot ulcers improve with proper wound care, pressure relief, infection management, and blood sugar control. Surgery may be needed in selected cases.",
      },
      {
        question: "Does every diabetic foot ulcer lead to amputation?",
        answer:
          "No. Early diagnosis and appropriate treatment can help heal many ulcers and reduce the risk of serious complications.",
      },
      {
        question: "How can diabetic foot ulcers be prevented?",
        answer:
          "Check your feet daily, wear properly fitting footwear, maintain blood sugar control, and seek medical attention for even minor foot injuries.",
      },
    ],
  },
  "abscess-drainage-surgery": {
    tagline: "Surgical drainage of a collection of pus.",
    description:
      "Abscess drainage releases pus so infection can settle. Antibiotics may be added, but a formed abscess usually needs drainage.",
    highlights: [
      "Collection confirmed clinically or on scan",
      "Drainage under suitable anaesthesia",
      "Wound care until the cavity heals",
    ],
    overview: [
      "An abscess is a painful, often warm swelling filled with pus. Fever may be present.",
      "Drainage is the main treatment. The site decides whether this is a minor or hospital procedure.",
      "Recurrent abscesses need a search for an underlying cause.",
    ],
    whoItHelps: [
      "A painful swelling with pus",
      "Fever with a localised infection",
      "An abscess not settling with medicines",
      "Need for wound review after drainage",
    ],
    procedure: standardPlan("an abscess"),
    recovery: standardRecovery(),
    faqs: [
      {
        question: "Why not antibiotics alone?",
        answer:
          "Antibiotics may not reach pus inside a closed cavity. Drainage lets the infection settle.",
      },
      {
        question: "Will the wound be left open?",
        answer:
          "Some abscess wounds heal open with dressings. The method depends on site and size.",
      },
    ],
  },
  "varicose-veins-evaluation": {
    tagline: "Clinical assessment of leg veins before any procedure.",
    description:
      "Varicose veins evaluation reviews symptoms, skin, and circulation. Treatment, including laser, is discussed only if findings support it.",
    highlights: [
      "Symptoms and skin changes examined",
      "Duplex scan advised when needed",
      "Compression and lifestyle explained",
    ],
    overview: [
      "Aching, swelling, itching, or visible veins prompt evaluation. Night cramps and skin darkening also matter.",
      "Not every vein needs a procedure. Deep-vein problems and arterial disease must not be missed.",
      "If treatment is suitable, laser and other options are compared.",
    ],
    whoItHelps: [
      "Visible varicose veins",
      "Leg ache after standing",
      "Ankle swelling",
      "Skin change or a healed ulcer over a vein",
    ],
    procedure: [
      {
        title: "History and examination",
        detail:
          "Standing examination reviews veins, skin, and swelling.",
      },
      {
        title: "Scan if indicated",
        detail:
          "A duplex ultrasound maps reflux and checks deeper veins.",
      },
      {
        title: "Discuss options",
        detail:
          "Observation, compression, laser, or other procedures are explained.",
      },
      {
        title: "Plan follow-up",
        detail:
          "If treatment is chosen, dates and aftercare are arranged. If not, review advice is given.",
      },
    ],
    recovery: [
      {
        title: "After evaluation",
        detail:
          "Most patients continue daily activity. Compression may start before any procedure.",
      },
      {
        title: "Skin care",
        detail:
          "Moisturising and avoiding injury help fragile skin over veins.",
      },
      {
        title: "Urgent signs",
        detail:
          "Sudden one-leg swelling, calf pain, or bleeding from a vein needs prompt review.",
      },
    ],
    faqs: [
      {
        question: "Is a scan always required?",
        answer:
          "A scan is advised when a procedure is being considered or findings are unclear.",
      },
      {
        question: "Can evaluation end without surgery?",
        answer:
          "Yes. Many patients start with compression, walking, and weight and activity advice.",
      },
    ],
  },
  // "intestinal-perforation": {
  //   tagline: "Emergency care for a hole in the intestine.",
  //   description:
  //     "Intestinal perforation is a surgical emergency. Sudden severe abdominal pain, fever, or collapse needs immediate hospital assessment.",
  //   highlights: [
  //     "Do not wait for a routine appointment",
  //     "Hospital resuscitation and tests",
  //     "Emergency surgery when perforation is confirmed",
  //   ],
  //   overview: [
  //     "A perforation lets bowel contents leak into the abdomen and can cause peritonitis.",
  //     "Pain is often sudden and severe. The abdomen may become rigid.",
  //     "Call emergency services or go to hospital. Clinic review is not appropriate for suspected perforation.",
  //   ],
  //   whoItHelps: [
  //     "Sudden severe abdominal pain",
  //     "A rigid or very tender abdomen",
  //     "Fever and vomiting with abdominal pain",
  //     "Collapse or feeling critically unwell",
  //   ],
  //   procedure: emergencyPlan("Suspected intestinal perforation"),
  //   recovery: standardRecovery(),
  //   faqs: [
  //     {
  //       question: "Can perforation be treated at home?",
  //       answer:
  //         "No. It is an emergency and needs hospital care.",
  //     },
  //     {
  //       question: "Is surgery always required?",
  //       answer:
  //         "Most confirmed perforations need an operation. The exact procedure depends on the site and cause.",
  //     },
  //   ],
  // },
  // "obstructed-hernia": {
  //   tagline: "Emergency care when a hernia becomes trapped.",
  //   description:
  //     "An obstructed or strangulated hernia can cut off bowel or blood supply. A painful, irreducible lump with vomiting needs urgent hospital care.",
  //   highlights: [
  //     "Do not try to force a trapped hernia back if pain is severe",
  //     "Urgent surgical assessment",
  //     "Emergency repair if the bowel is compromised",
  //   ],
  //   overview: [
  //     "A hernia that was previously reducible may suddenly become hard, tender, and irreducible.",
  //     "Vomiting and abdominal swelling suggest obstruction.",
  //     "Delay can lead to bowel injury. Go to hospital immediately.",
  //   ],
  //   whoItHelps: [
  //     "A hernia lump that will not go back",
  //     "Severe pain over a hernia",
  //     "Vomiting with a trapped hernia",
  //     "Redness or skin change over the lump",
  //   ],
  //   procedure: emergencyPlan("An obstructed hernia"),
  //   recovery: standardRecovery(),
  //   faqs: [
  //     {
  //       question: "Is a painless hernia an emergency?",
  //       answer:
  //         "A reducible, painless hernia is usually planned electively. Sudden pain or irreducibility is urgent.",
  //     },
  //     {
  //       question: "Can medicines release a strangulated hernia?",
  //       answer:
  //         "No. Hospital assessment is required.",
  //     },
  //   ],
  // },
  // "ruptured-ectopic-pregnancy": {
  //   tagline: "Emergency care for a ruptured ectopic pregnancy.",
  //   description:
  //     "A ruptured ectopic pregnancy can cause internal bleeding and collapse. Severe one-sided pelvic pain, shoulder-tip pain, or fainting in pregnancy needs immediate hospital care.",
  //   highlights: [
  //     "This is a medical emergency",
  //     "Do not wait for a routine gynaecology visit",
  //     "Hospital resuscitation and surgery when needed",
  //   ],
  //   overview: [
  //     "An ectopic pregnancy grows outside the uterus, usually in a tube. Rupture can cause life-threatening bleeding.",
  //     "A positive pregnancy test with pain or bleeding should be assessed urgently even before rupture.",
  //     "Call emergency services or go to the nearest hospital.",
  //   ],
  //   whoItHelps: [
  //     "Positive pregnancy test with pelvic pain",
  //     "Fainting or dizziness in early pregnancy",
  //     "Shoulder-tip pain with abdominal pain",
  //     "Vaginal bleeding with one-sided pain",
  //   ],
  //   procedure: emergencyPlan("Suspected ruptured ectopic pregnancy"),
  //   recovery: standardRecovery(),
  //   faqs: [
  //     {
  //       question: "Can this wait until morning clinic?",
  //       answer:
  //         "No. Suspected rupture needs immediate emergency care.",
  //     },
  //     {
  //       question: "Is surgery always needed?",
  //       answer:
  //         "Rupture with instability usually needs emergency surgery. Stable selected cases follow specialist protocol in hospital.",
  //     },
  //   ],
  // },
  "intestinal-obstruction": {
    tagline: "Emergency assessment of a blocked intestine.",
    description:
      "Intestinal obstruction causes vomiting, constipation, bloating, and colicky pain. It needs hospital assessment because bowel blood supply can be at risk.",
    highlights: [
      "Hospital review for suspected blockage",
      "Fluids and imaging as needed",
      "Surgery if the bowel does not settle or is compromised",
    ],
    overview: [
      "Obstruction may follow adhesions, hernia, tumour, or twist of the bowel.",
      "Patients often cannot pass stool or wind and may vomit repeatedly.",
      "Home observation is unsafe when pain is severe or the abdomen is distending.",
    ],
    whoItHelps: [
      "Vomiting with a swollen abdomen",
      "Inability to pass stool or wind",
      "Colicky abdominal pain",
      "A known hernia with obstructive symptoms",
    ],
    procedure: emergencyPlan("Intestinal obstruction"),
    recovery: standardRecovery(),
    faqs: [
      {
        question: "Can obstruction settle without surgery?",
        answer:
          "Some partial obstructions settle in hospital with observation. Complete or strangulated obstruction often needs surgery.",
      },
      {
        question: "Should I eat and drink while waiting?",
        answer:
          "If obstruction is suspected, go to hospital. Do not keep eating through repeated vomiting.",
      },
    ],
  },
  "grade-4-piles": {
    tagline: "Urgent and planned care for advanced prolapsed piles.",
    description:
      "Grade 4 piles remain prolapsed and may become painful, thrombosed, or ulcerated. Severe pain, bleeding, or irreducible prolapse needs prompt surgical review.",
    highlights: [
      "Examination to confirm advanced piles",
      "Urgent care if piles are thrombosed or irreducible",
      "Surgery often discussed for lasting grade 4 disease",
    ],
    overview: [
      "Grade 4 haemorrhoids stay outside the anus and cannot be pushed back.",
      "They can bleed, discharge mucus, and soil clothing. Sudden severe pain suggests thrombosis.",
      "Medical care may ease symptoms, but many patients with persistent grade 4 piles are counselled about surgery.",
    ],
    whoItHelps: [
      "Piles that stay prolapsed",
      "Severe anal pain or swelling",
      "Bleeding with advanced piles",
      "Difficulty cleaning after stool",
    ],
    procedure: standardPlan("grade 4 piles"),
    recovery: standardRecovery(),
    faqs: [
      {
        question: "Are grade 4 piles always an emergency?",
        answer:
          "They need timely review. Sudden severe pain, heavy bleeding, or black tissue is more urgent.",
      },
      {
        question: "Can grade 4 piles be treated with medicines only?",
        answer:
          "Medicines may reduce swelling, but lasting grade 4 prolapse often needs a procedure.",
      },
    ],
  },
  "emergency-perianal-abscess": {
    tagline: "Urgent drainage of a perianal abscess.",
    description:
      "A perianal abscess with severe pain, fever, or spreading redness needs prompt drainage. Waiting at home can allow infection to spread.",
    highlights: [
      "Same-day or emergency assessment",
      "Drainage of the collection",
      "Antibiotics added when indicated",
    ],
    overview: [
      "Emergency presentation includes throbbing anal pain, swelling, fever, and difficulty sitting.",
      "Diabetes and delayed care increase the risk of deeper infection.",
      "After drainage, follow-up checks healing and possible fistula.",
    ],
    whoItHelps: [
      "Severe pain near the anus",
      "Fever with anal swelling",
      "Spreading redness",
      "Unable to sit or pass stool because of pain",
    ],
    procedure: emergencyPlan("A perianal abscess"),
    recovery: standardRecovery(),
    faqs: [
      {
        question: "Can I wait for painkillers to work?",
        answer:
          "Pain relief does not drain pus. Seek prompt surgical care.",
      },
      {
        question: "Is this the same as piles?",
        answer:
          "No. An abscess is an infection with pus. Examination distinguishes it from piles.",
      },
    ],
  },
  "emergency-abscess-drainage": {
    tagline: "Urgent drainage when an abscess is causing systemic illness.",
    description:
      "Emergency abscess drainage is needed when pain, fever, or spreading infection is present. Hospital care is required if the patient is very unwell.",
    highlights: [
      "Urgent assessment of fever and swelling",
      "Drainage to control infection",
      "Admission if sepsis is suspected",
    ],
    overview: [
      "Abscesses in the skin, perianal area, or deeper tissues can worsen quickly.",
      "Warning signs include high fever, confusion, rapid pulse, or rapidly spreading redness.",
      "Drainage plus antibiotics is the usual hospital plan.",
    ],
    whoItHelps: [
      "Fever with a painful swelling",
      "Rapidly enlarging abscess",
      "Feeling very unwell with infection",
      "Abscess in a patient with diabetes",
    ],
    procedure: emergencyPlan("An emergency abscess"),
    recovery: standardRecovery(),
    faqs: [
      {
        question: "When should I go to emergency rather than clinic?",
        answer:
          "Go to hospital for high fever, confusion, spreading infection, or severe uncontrolled pain.",
      },
      {
        question: "Will I need admission?",
        answer:
          "Admission depends on infection severity, diabetes, and response after drainage.",
      },
    ],
  },
  // "necrotizing-fasciitis": {
  //   tagline: "Emergency surgical care for rapidly spreading deep infection.",
  //   description:
  //     "Necrotizing fasciitis is a life-threatening soft-tissue infection. Severe pain, rapid spread, blistering, or dusky skin needs immediate hospital care and surgical debridement.",
  //   highlights: [
  //     "This is a surgical emergency",
  //     "Immediate hospital transfer",
  //     "Urgent debridement and intensive support",
  //   ],
  //   overview: [
  //     "The infection tracks along tissue planes and can progress within hours.",
  //     "Pain is often worse than the skin looks at first. Later the skin may blister or turn dark.",
  //     "Do not wait for a clinic appointment. Go to the nearest emergency department.",
  //   ],
  //   whoItHelps: [
  //     "Severe pain out of proportion to skin findings",
  //     "Rapidly spreading redness or swelling",
  //     "Blisters, dusky skin, or foul discharge",
  //     "Fever and feeling critically ill",
  //   ],
  //   procedure: emergencyPlan("Suspected necrotizing fasciitis"),
  //   recovery: [
  //     {
  //       title: "Intensive hospital care",
  //       detail:
  //         "Patients often need repeated surgery, antibiotics, and close monitoring.",
  //     },
  //     {
  //       title: "Wound care",
  //       detail:
  //         "Large wounds need staged dressings and later reconstruction when stable.",
  //     },
  //     {
  //       title: "Rehabilitation",
  //       detail:
  //         "Recovery can be prolonged. Physiotherapy and nutrition support healing.",
  //     },
  //   ],
  //   faqs: [
  //     {
  //       question: "Can antibiotics alone treat this?",
  //       answer:
  //         "No. Antibiotics are essential, but surgical removal of dead tissue is required.",
  //     },
  //     {
  //       question: "Is this the same as ordinary cellulitis?",
  //       answer:
  //         "No. Necrotizing infection progresses faster and is far more dangerous. Emergency care is mandatory.",
  //     },
  //   ],
  // },
};

function shortTitleFrom(title: string) {
  return title
    .replace(" Treatment", "")
    .replace(" Surgery", "")
    .replace(" Evaluation", "")
    .replace(" & Surgery", "");
}

function buildGeneratedService(
  slug: string,
  title: string,
  icon: string
): DetailedService {
  const copy = treatmentCopy[slug];
  if (!copy) {
    return {
      slug,
      title,
      shortTitle: shortTitleFrom(title),
      tagline: `${title} is planned after examination.`,
      description: `${title} is offered after clinical assessment with Dr. Ravi Khandal in Jaipur. Suitability is confirmed only after consultation.`,
      icon,
      highlights: [
        "Examination before any procedure",
        "Options explained in plain language",
        "Follow-up advice after treatment",
      ],
      overview: [
        `${title} starts with understanding symptoms and confirming the diagnosis.`,
        "Medicines, observation, or surgery are chosen according to findings, not a single routine plan.",
        "Risks, recovery, and warning signs are discussed before consent.",
      ],
      whoItHelps: [
        "Patients with related symptoms",
        "Need for surgical consultation",
        "Symptoms not settling with initial care",
        "Need to confirm the next treatment step",
      ],
      procedure: standardPlan(title.toLowerCase()),
      recovery: standardRecovery(),
      faqs: [
        {
          question: `Is ${title.toLowerCase()} suitable for everyone?`,
          answer:
            "No. Examination and reports decide whether this treatment is appropriate.",
        },
        {
          question: "When should I book a consultation?",
          answer:
            "Book if symptoms persist, return, or interfere with daily activity. Seek emergency care for severe sudden pain, heavy bleeding, or fever with feeling very unwell.",
        },
      ],
    };
  }

  return {
    slug,
    title,
    shortTitle: shortTitleFrom(title),
    icon,
    ...copy,
  };
}

const catalogTitleBySlug = new Map<string, { title: string; icon: string }>();
for (const item of catalogItems) {
  if (!catalogTitleBySlug.has(item.slug)) {
    catalogTitleBySlug.set(item.slug, { title: item.title, icon: item.icon });
  }
}

export const treatmentPages: DetailedService[] = [
  ...Array.from(catalogTitleBySlug.entries()).map(([slug, meta]) => {
    const existing = existingBySlug.get(slug);
    if (existing) {
      return {
        ...existing,
        title: meta.title,
        icon: existing.icon || meta.icon,
      };
    }
    return buildGeneratedService(slug, meta.title, meta.icon);
  }),
  ...detailedServices.filter((service) => !catalogTitleBySlug.has(service.slug)),
];

export const uniqueMenuTreatments = Array.from(catalogTitleBySlug.entries()).map(
  ([slug, meta]) => ({
    slug,
    title: meta.title,
  })
);

export function getTreatmentCategory(slug: string) {
  return categoryBySlug.get(slug);
}

export function getTreatmentPage(slug: string) {
  return treatmentPages.find((page) => page.slug === slug);
}

export function getCategoriesForTreatment(slug: string) {
  return treatmentCategories.filter((category) =>
    category.items.some((item) => item.slug === slug)
  );
}

export function getRelatedTreatments(slug: string, limit = 4) {
  const categories = getCategoriesForTreatment(slug);
  const relatedSlugs = new Set<string>();
  for (const category of categories) {
    for (const item of category.items) {
      if (item.slug !== slug) relatedSlugs.add(item.slug);
    }
  }
  const related = Array.from(relatedSlugs)
    .map((relatedSlug) => getTreatmentPage(relatedSlug))
    .filter((page): page is DetailedService => Boolean(page));
  if (related.length >= limit) return related.slice(0, limit);
  const extras = treatmentPages.filter(
    (page) => page.slug !== slug && !relatedSlugs.has(page.slug)
  );
  return [...related, ...extras].slice(0, limit);
}

export function getAllServiceSlugs() {
  return [
    ...treatmentCategories.map((category) => ({ slug: category.slug })),
    ...treatmentPages.map((page) => ({ slug: page.slug })),
  ];
}
