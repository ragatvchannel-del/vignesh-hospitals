// Real reviews from the hospital's Google listing, copied word for word (28 December 2026).
// Do not edit the wording or add reviews that are not on Google.
// Leave out reviews that promise or describe a cure: Indian law restricts using those in advertising.

/** Opens the Reviews tab of the main branch directly. */
export const GOOGLE_REVIEWS_URL =
  "https://www.google.com/maps/place/Vignesh+Hospital/@11.6583909,78.1674673,17z/data=!4m8!3m7!1s0x3babf1ce5a73d94d:0x3fc9713c5f90387a!8m2!3d11.6583909!4d78.1674673!9m1!1b1!16s%2Fg%2F11cn77p073?hl=en"

/** Update these three together from the Google listing. */
export const googleRating = { score: "4.7", count: 54, asOf: "December 2026" }

export interface GoogleReview {
  name: string
  stars: number
  text: string
}

export const googleReviews: GoogleReview[] = [
  { name: "gnanapechimani b", stars: 5, text: "Vera cool and quick treatment good guidance" },
  {
    name: "karthik vasantha kumar",
    stars: 5,
    text: "Dr. Ragavendra Balaji did a great job with my first ever health checkup. He explained everything to me in a very clear manner. He was also kind and friendly. All the staff was great – they were helpful and patient.",
  },
  {
    name: "MOHAMED BILAL",
    stars: 5,
    text: "Very good treatment & affordable price, highly recommend this hospital for everyone 👍👍👍",
  },
  {
    name: "chandrasekar selvarajan",
    stars: 5,
    text: "Continuous follow up will be done from him even if people or customer fails for their appointment. Self care will be given individually for every door step persons",
  },
  { name: "Thamil Rajan", stars: 5, text: "Nice hospital in salem. Good hospitality and treatment" },
]
