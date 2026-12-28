// Content for the individual /treatments/<slug> pages.
// Wording is deliberately free of cure promises and success rates. Have a doctor review any change.
import { erectileDysfunctionFaqs, type Faq } from "@/lib/faqs"

export interface Treatment {
  /** Matches the card id in components/treatments/treatments-grid.tsx */
  id: string
  slug: string
  name: string
  heading: string
  title: string
  description: string
  intro: string
  symptoms: string[]
  /** Replaces the default "Our Siddha and Homeopathy approach" heading */
  approachHeading?: string
  approach: string
  steps: string[]
  seekCare: string
  relatedPostId?: string
  faqs?: Faq[]
}

export const treatments: Treatment[] = [
  {
    id: "asthma",
    slug: "asthma-treatment",
    name: "Asthma",
    heading: "Asthma Treatment in Salem",
    title: "Asthma Treatment in Salem | Vignesh Hospital",
    description:
      "Siddha and Homeopathy consultation for asthma, wheezing and chronic cough at Vignesh Hospital, Salem. See symptoms, our approach and how to book.",
    intro:
      "Asthma is a long-term condition in which the airways become inflamed and narrow, making it harder to breathe. Dust, smoke, cold air, infections and allergies are common triggers. Our doctors look at your triggers, history and general health before suggesting a plan.",
    symptoms: ["Shortness of breath", "Wheezing", "Chest tightness", "Chronic cough", "Tiredness"],
    approach:
      "Care may include Siddha herbal formulations or individually chosen homeopathic medicines, together with breathing exercises and advice on avoiding triggers.",
    steps: [
      "Initial assessment, including medical history and pulse diagnosis",
      "Individually selected medicines",
      "Breathing exercises and lifestyle guidance",
      "Regular follow-up and adjustments",
    ],
    seekCare:
      "Do not stop or reduce a prescribed inhaler without your doctor's advice. Go to an emergency department at once for severe breathlessness, blue lips, or difficulty speaking.",
    relatedPostId: "1",
  },
  {
    id: "kidney-stones",
    slug: "kidney-stone-treatment",
    name: "Kidney Stones",
    heading: "Kidney Stone Treatment in Salem",
    title: "Kidney Stone Treatment in Salem | Vignesh Hospital",
    description:
      "Kidney stone consultation in Salem with Siddha and Homeopathy doctors at Vignesh Hospital. Learn the symptoms, assessment and care process, and book a visit.",
    intro:
      "Kidney stones are hard deposits of minerals and salts that form in the kidneys. Small stones may pass on their own, while larger ones can cause severe pain or block the flow of urine. The size and position of the stone guide what care is suitable.",
    symptoms: ["Severe pain in the abdomen or side", "Painful urination", "Blood in the urine", "Nausea", "Frequent urination"],
    approach:
      "After reviewing your scan, our doctors may suggest Siddha or homeopathic medicines along with fluid intake and diet advice aimed at lowering the chance of further stones.",
    steps: [
      "Review of symptoms and ultrasound report",
      "Individually selected medicines where suitable",
      "Hydration plan",
      "Diet and prevention guidance",
    ],
    seekCare:
      "Get urgent medical care for fever or chills with pain, inability to pass urine, constant vomiting, or pain that does not settle. Some stones need hospital procedures.",
  },
  {
    id: "arthritis",
    slug: "arthritis-treatment",
    name: "Arthritis",
    heading: "Arthritis and Joint Pain Treatment in Salem",
    title: "Arthritis & Joint Pain Treatment in Salem | Vignesh Hospital",
    description:
      "Arthritis and joint pain care in Salem using Siddha and Homeopathy at Vignesh Hospital. Read about symptoms, our approach and booking a consultation.",
    intro:
      "Arthritis is inflammation or wear in one or more joints. It commonly affects the knees, hands, hips and spine and can make everyday movement painful. There are several types, so a proper assessment comes first.",
    symptoms: ["Joint pain", "Morning stiffness", "Swelling", "Reduced movement", "Muscle weakness"],
    approach:
      "Care may combine Siddha herbs or homeopathic medicines with massage oils, suitable exercise and changes to daily habits.",
    steps: [
      "Joint assessment and review of any reports",
      "Individually selected medicines",
      "Massage oils where suitable",
      "Diet and exercise recommendations",
    ],
    seekCare:
      "See a doctor promptly if a joint becomes suddenly hot, red and very swollen, if you have fever with joint pain, or if you cannot put weight on the joint.",
    relatedPostId: "4",
  },
  {
    id: "piles",
    slug: "piles-treatment",
    name: "Piles",
    heading: "Piles Treatment in Salem",
    title: "Piles Treatment in Salem | Vignesh Hospital",
    description:
      "Confidential piles (haemorrhoids) consultation in Salem with Siddha and Homeopathy doctors at Vignesh Hospital. Symptoms, care process and appointments.",
    intro:
      "Piles, or haemorrhoids, are swollen veins in or around the lower rectum. Constipation, straining, long hours of sitting and pregnancy can all contribute. Consultations are private and unhurried.",
    symptoms: ["Bleeding during bowel movements", "Pain or discomfort", "Swelling around the anus", "Itching"],
    approach:
      "Care may include internal medicines and external herbal applications, supported by diet changes to ease constipation and straining.",
    steps: [
      "Private assessment",
      "Individually selected internal medicines",
      "External herbal applications where suitable",
      "Diet and lifestyle changes",
    ],
    seekCare:
      "Rectal bleeding can have other causes, so always have it checked. Get urgent care for heavy bleeding, black stools, dizziness or severe pain.",
    relatedPostId: "2",
  },
  {
    id: "hair-fall",
    slug: "hair-fall-treatment",
    name: "Hair Problems",
    heading: "Hair Fall Treatment in Salem",
    title: "Hair Fall Treatment in Salem | Vignesh Hospital",
    description:
      "Consult Siddha and Homeopathy doctors in Salem for hair fall, thinning hair and dandruff. See common symptoms and how care works at Vignesh Hospital.",
    intro:
      "Hair fall can be linked to family history, stress, diet, hormonal changes, illness or scalp conditions. Finding the likely cause is the first step, because the right care depends on it.",
    symptoms: ["Excessive hair fall", "Thinning hair", "Dandruff", "Itchy scalp", "Bald patches"],
    approach: "Care may include herbal hair oils, internal medicines and guidance on nutrition and daily habits.",
    steps: [
      "Scalp and hair assessment",
      "Herbal hair oils where suitable",
      "Individually selected internal medicines",
      "Nutrition guidance",
    ],
    seekCare:
      "See a doctor soon for sudden patchy hair loss, a painful or infected scalp, or hair loss with tiredness or weight change, which may need blood tests.",
  },
  {
    id: "skin-disorders",
    slug: "skin-disease-treatment",
    name: "Skin Problems",
    heading: "Skin Disease Treatment in Salem",
    title: "Skin Disease Treatment in Salem | Vignesh Hospital",
    description:
      "Siddha and Homeopathy care in Salem for psoriasis, eczema, acne and skin allergies. Learn about symptoms and our approach, and book at Vignesh Hospital.",
    intro:
      "Skin problems such as psoriasis, eczema, acne and allergic rashes can look alike but have different causes. Our doctors examine the skin and ask about triggers, diet and medical history before planning care.",
    symptoms: ["Skin rashes", "Itching", "Discolouration", "Dry patches", "Acne breakouts"],
    approach: "Care may include internal Siddha or homeopathic medicines, external herbal applications and advice on triggers.",
    steps: [
      "Skin examination and history",
      "Individually selected internal medicines",
      "External herbal applications where suitable",
      "Diet and lifestyle guidance",
    ],
    seekCare:
      "Get urgent care for a rash with fever, facial swelling, breathing difficulty, or skin that is blistering or spreading quickly.",
  },
  {
    id: "menstrual-disorder",
    slug: "pcod-menstrual-disorder-treatment",
    name: "Menstrual Disorders and PCOD",
    heading: "PCOD and Menstrual Disorder Treatment in Salem",
    title: "PCOD & Irregular Periods Treatment in Salem | Vignesh Hospital",
    description:
      "Consultation in Salem for PCOD, irregular, heavy or painful periods with Siddha and Homeopathy doctors at Vignesh Hospital. See symptoms and care process.",
    intro:
      "Irregular, heavy or painful periods can be related to PCOD/PCOS, thyroid problems, stress, weight changes or other conditions. Understanding the cause helps in choosing the right care.",
    symptoms: ["Irregular periods", "Heavy bleeding", "Painful periods", "PCOD/PCOS", "Mood swings"],
    approach:
      "Care may include individually selected Siddha or homeopathic medicines together with support for diet, exercise and stress management.",
    steps: [
      "Detailed history and review of scans or hormone tests",
      "Individually selected medicines",
      "Diet and exercise guidance",
      "Regular follow-up",
    ],
    seekCare:
      "See a doctor promptly for very heavy bleeding, bleeding between periods or after menopause, severe pelvic pain, or a missed period if you could be pregnant.",
    relatedPostId: "5",
  },
  {
    id: "male-impotency",
    slug: "infertility-sexual-health-treatment",
    name: "Infertility and Sexual Health",
    heading: "Infertility and Sexual Health Treatment in Salem",
    title: "Infertility & Sexual Health Care in Salem | Vignesh Hospital",
    description:
      "Confidential consultation in Salem for infertility and sexual health concerns, for men and women, with Siddha and Homeopathy doctors at Vignesh Hospital.",
    intro:
      "Fertility and sexual health concerns are common and can have physical, hormonal or emotional causes in men and women. All consultations are confidential.",
    symptoms: ["Difficulty conceiving", "Erectile difficulties", "Premature ejaculation", "Low libido", "Low stamina"],
    approach:
      "Care may include individually selected medicines, stress management and lifestyle guidance. Couples may be asked to attend together where that helps.",
    steps: [
      "Confidential consultation",
      "Review of reports or advice on tests",
      "Individually selected medicines",
      "Stress management and lifestyle guidance",
    ],
    seekCare:
      "Erectile difficulties can be an early sign of diabetes or heart disease, so a general check-up is sensible. Couples who have tried for a year (six months if the woman is over 35) should have a fertility evaluation.",
  },
  {
    // Indian law (Drugs and Magic Remedies Act, 1954) restricts advertising medicines for sexual impotence.
    // Keep this page to information and consultation: do not name or promise medicines here.
    id: "erectile-dysfunction",
    slug: "erectile-dysfunction-impotency",
    name: "Erectile Dysfunction (Impotency)",
    heading: "Erectile Dysfunction and Impotency Consultation in Salem",
    title: "Erectile Dysfunction & Impotency Doctor in Salem",
    description:
      "Confidential erectile dysfunction (impotency) consultation at Vignesh Hospital, Salem. Learn the common causes, which tests may help and how to book.",
    intro:
      "Erectile dysfunction, also called impotency or ED, means regularly having difficulty getting or keeping an erection firm enough for sex. It is common, becomes more likely with age, and is often linked to general health. You can discuss it privately with a doctor at Vignesh Hospital, Salem.",
    symptoms: [
      "Difficulty getting an erection",
      "Difficulty keeping an erection",
      "Reduced sexual desire",
      "Worry or stress about sex",
    ],
    approachHeading: "What the consultation covers",
    approach:
      "The first aim is to find out why it is happening. The doctor talks with you about your general health, medicines, habits, stress and relationship, and explains which checks are worthwhile. You are welcome to bring your partner.",
    steps: [
      "Private discussion of symptoms and medical history",
      "Review of the medicines you take and any existing reports",
      "Advice on tests, such as blood sugar, cholesterol and testosterone",
      "Guidance on sleep, exercise, smoking, alcohol and stress",
      "Referral to a specialist where needed",
    ],
    seekCare:
      "Go to an emergency department for an erection that lasts more than four hours, or for chest pain during sex. See a doctor soon if the problem started after an injury or a new medicine, or if you have diabetes, high blood pressure or heart disease.",
    faqs: erectileDysfunctionFaqs,
  },
  {
    id: "nervous-weakness",
    slug: "nervous-weakness-treatment",
    name: "Nervous Weakness and Stress",
    heading: "Nervous Weakness, Stress and Anxiety Treatment in Salem",
    title: "Stress, Anxiety & Nervous Weakness Care in Salem",
    description:
      "Consult doctors at Vignesh Hospital, Salem about mental fatigue, stress, anxiety and poor concentration. Read about symptoms, our approach and booking.",
    intro:
      "Ongoing stress, poor sleep, anxiety and low mood can leave you feeling mentally and physically drained. Our chief physician also holds an M.Sc in Psychology, and consultations cover both physical and emotional health.",
    symptoms: ["Mental fatigue", "Memory problems", "Anxiety", "Low mood", "Poor concentration"],
    approach:
      "Care may include individually selected medicines alongside stress management, meditation and practical changes to daily routine.",
    steps: [
      "Assessment of physical and mental health",
      "Individually selected medicines",
      "Stress management techniques",
      "Meditation and lifestyle guidance",
    ],
    seekCare:
      "Do not stop prescribed psychiatric medicine without your doctor's advice. If you have thoughts of harming yourself, call Tele-MANAS on 14416 (free, 24 hours) or go to the nearest hospital now.",
    relatedPostId: "6",
  },
  {
    id: "ulcer",
    slug: "ulcer-treatment",
    name: "Ulcer and Acidity",
    heading: "Ulcer and Gastritis Treatment in Salem",
    title: "Ulcer & Gastritis Treatment in Salem | Vignesh Hospital",
    description:
      "Siddha and Homeopathy consultation in Salem for stomach ulcer, gastritis and acidity. Learn the symptoms, care process and how to book at Vignesh Hospital.",
    intro:
      "Stomach ulcers are sores in the lining of the stomach or upper intestine. Bacterial infection (H. pylori) and frequent use of painkillers are the most common causes, and spicy food, stress or smoking may make symptoms worse.",
    symptoms: ["Stomach pain", "Burning sensation", "Acidity", "Nausea", "Loss of appetite"],
    approach: "Care may include individually selected medicines, digestive support and a diet plan suited to your symptoms.",
    steps: [
      "Digestive assessment and review of reports",
      "Individually selected medicines",
      "Diet plan",
      "Follow-up and lifestyle changes",
    ],
    seekCare:
      "Get emergency care for vomiting blood, black stools, or sudden severe stomach pain. H. pylori infection needs testing and usually antibiotics.",
    relatedPostId: "2",
  },
]

const byId = new Map(treatments.map((t) => [t.id, t]))

export const treatmentPath = (id: string) => {
  const treatment = byId.get(id)
  return treatment ? `/treatments/${treatment.slug}` : "/treatments"
}
