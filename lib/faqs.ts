// Questions and answers shown on the pages and repeated in FAQ structured data.
// Each answer should make sense on its own, because search and AI tools quote them separately.
export interface Faq {
  question: string
  answer: string
}

const nearest: Faq = {
  question: "Which Vignesh Hospital branch is nearest to me in Salem?",
  answer:
    "There are three branches in Salem: the main branch at 2nd Agraharam (636001) for Salem Town, the Junction branch opposite the police station for the Salem Junction side, and Ruthra Clinic in GV Complex, Thiruvagoundanur Bypass (636005). Please call before travelling to check which doctor is available at that branch.",
}

const booking: Faq = {
  question: "How do I book an appointment at Vignesh Hospital, Salem?",
  answer:
    "Call +91 96263 61797, or fill in the short form on the appointment page of this website and send it to the hospital on WhatsApp.",
}

export const homeFaqs: Faq[] = [
  {
    question: "Is there a hospital in Salem that offers both Siddha and Homeopathy?",
    answer:
      "Yes. Vignesh Siddha and Homeopathy Hospital in Salem, Tamil Nadu offers both. Dr. P. Ravi (BSMS) practises Siddha medicine, and Dr. R. Ragavendra Balaji (BHMS, MD Homeopathy) practises homeopathy. The hospital was founded in 1995.",
  },
  nearest,
  {
    question: "How do I choose the best homeo or Siddha hospital in Salem?",
    answer:
      "Check that the doctor holds a recognised degree, such as BHMS or MD (Homeopathy) for homeopathy and BSMS for Siddha. Ask about their experience with your condition, the fee and the follow-up plan. Be careful of anyone who guarantees a cure or asks you to stop medicines prescribed by another doctor.",
  },
  {
    question: "What is the consultation fee at Vignesh Hospital?",
    answer: "The consultation fee listed for both doctors is ₹200. Medicines and tests are separate. Please confirm the current fee when you call.",
  },
  booking,
]

export const siddhaFaqs: Faq[] = [
  {
    question: "Who is the Siddha doctor at Vignesh Hospital, Salem?",
    answer:
      "Dr. P. Ravi, BSMS, is the founder and chief Siddha physician. Dr. Ravi studied at the Government Siddha Medical College, Palayamkottai, served as District Siddha Medical Officer for Salem and Namakkal from 2009 to 2015, and has more than 40 years of experience.",
  },
  {
    question: "What is the difference between Siddha and Ayurveda?",
    answer:
      "Both are traditional Indian systems recognised under the Ministry of Ayush. Siddha developed mainly in Tamil Nadu and its classical texts are in Tamil, while the classical texts of Ayurveda are in Sanskrit. They share ideas such as balance between three humours, but differ in their medicines and methods.",
  },
  {
    question: "What should I bring to a Siddha consultation?",
    answer:
      "Bring your recent test reports and scans, a list of every medicine and supplement you take, and details of any allergies. Tell the doctor if you are pregnant, breastfeeding, or have kidney or liver disease, as some herbal and mineral medicines may not be suitable.",
  },
  nearest,
]

export const homeopathyFaqs: Faq[] = [
  {
    question: "Who is the homeopathy doctor at Vignesh Hospital, Salem?",
    answer:
      "Dr. R. Ragavendra Balaji, BHMS, MD (Homeopathy), M.Sc Psychology, is the chief physician. Dr. Balaji trained under the Tamil Nadu Dr. M.G.R. Medical University, has more than 15 years of experience, and consults in Tamil, English, Malayalam and Hindi.",
  },
  {
    question: "What happens at a first homeo consultation?",
    answer:
      "The doctor asks in detail about your symptoms, medical history, sleep, diet and stress, and looks at your reports. You then discuss a plan and a follow-up date. Bring recent test reports and a list of the medicines you take.",
  },
  {
    question: "Can I take homeopathy along with my regular medicines?",
    answer:
      "Tell the doctor about everything you take, and do not stop or reduce prescribed medicines without speaking to the doctor who prescribed them. Homeopathy should not replace emergency care or essential treatment, such as insulin, inhalers or antibiotics.",
  },
  nearest,
]

export const erectileDysfunctionFaqs: Faq[] = [
  {
    question: "Where can I consult a doctor for erectile dysfunction in Salem?",
    answer:
      "You can have a confidential consultation at Vignesh Hospital, 2nd Agraharam, Salem. Call +91 96263 61797 to book, and you do not need to describe the problem in detail on the phone.",
  },
  {
    question: "Are impotency and erectile dysfunction the same?",
    answer:
      "Yes. Impotency (impotence) is the older word for erectile dysfunction, which means regularly having difficulty getting or keeping an erection firm enough for sex. An occasional difficulty is common and is usually not a cause for concern.",
  },
  {
    question: "What causes erectile dysfunction?",
    answer:
      "Common causes include diabetes, high blood pressure, heart and blood vessel disease, low testosterone, smoking, alcohol, some medicines, stress, anxiety and relationship problems. Often there is more than one cause.",
  },
  {
    question: "Which tests may be needed for erectile dysfunction?",
    answer:
      "A doctor may check blood pressure and suggest blood tests for sugar, cholesterol and testosterone, depending on your age and history. Erectile dysfunction can appear before heart symptoms do, so a general check-up matters.",
  },
  {
    question: "Are sexual performance medicines sold online safe?",
    answer:
      "Avoid products without a clear label or a doctor's advice. Some products sold as herbal have been found to contain undeclared prescription drugs, which can be dangerous, especially for people taking nitrate medicines for the heart.",
  },
]
