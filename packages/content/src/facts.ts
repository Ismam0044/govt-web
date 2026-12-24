// facts.ts — the one facts file (struq facts.ts / JsonLd pattern, PLAN §18).
// Every contact detail, address and number on the site comes from here, so the
// header, footer, contact page and JSON-LD can never disagree.
// Source: the live site, crawled 2026-12 (see _research/site), audited 2026-12-23.
// Nothing here that the old site does not publish (no office hours, no tagline).
// Phone numbers keep their Latin form in `tel` (tel: links and JSON-LD need it).

export const SITE = {
  name: "জেলা পরিষদ, ঠাকুরগাঁও",
  nameEn: "Zila Parishad, Thakurgaon",
  url: "https://www.zpthakurgaon.gov.bd",
  locale: "bn-BD",
  ministry: "স্থানীয় সরকার বিভাগ",
  government: "গণপ্রজাতন্ত্রী বাংলাদেশ সরকার",
  /** "প্রতিষ্ঠার সন: ১৯৮৮ইং" (এক নজরে জেলা পরিষদ). */
  established: 1988,
} as const

/** Page 255 "যোগাযোগ" (modified 2025-10-20), word for word:
 *  "জেলা পরিষদ, ঠাকুরগাঁও। ফোনঃ ০২৫৮৯৯-৩১০৪০(অফিস) , মোবাইলঃ ০১৭১৫১৭০৩৬৫/০১৩১৭-০০৯৯১১ ;
 *   ইমেইলঃ ceozptha@gmail.com/zpthakurgaon@lgd.gov.bd" */
export const CONTACT = {
  address: "জেলা পরিষদ, ঠাকুরগাঁও।",
  officePhone: { display: "০২৫৮৯৯-৩১০৪০", tel: "+8802589931040" },
  mobiles: [
    { display: "০১৭১৫১৭০৩৬৫", tel: "+8801715170365" },
    { display: "০১৩১৭-০০৯৯১১", tel: "+8801317009911" },
  ],
  emails: ["ceozptha@gmail.com", "zpthakurgaon@lgd.gov.bd"],
  /** From the Google map embedded on page 255 ("District Council, Thakurgaon"). */
  geo: { lat: 26.038471, lng: 88.43109 },
} as const

/** Page 2314 "অভিযোগ ও অনুসন্ধান", word for word. */
export const COMPLAINT_DESK = {
  phone: "০২৫৮৯৯-৩১০৪০",
  mobiles: ["০১৭২১৩৪০৩৯৬", "০১৭১২৫১০৫৪২", "০১৭১৩৭১২৭০৩"],
  email: "ceozptha@gmail.com",
} as const

/** Home sidebar "জরুরি হটলাইন" (the picture National-Helpline.png, uploaded 2025-01), as text:
 *  all nine numbers, in the picture's order, with the picture's own wording. The picture
 *  itself is not reused (no old-site images). */
export const NATIONAL_HOTLINES: readonly { number: string; tel: string; label: string; lang?: "en" }[] = [
  { number: "৩৩৩", tel: "333", label: "সরকারি তথ্য ও সেবা" },
  { number: "৯৯৯", tel: "999", label: "জরুরি সেবা" },
  { number: "১০৯", tel: "109", label: "নারী ও শিশু নির্যাতন প্রতিরোধে" },
  { number: "১০৬", tel: "106", label: "দুদক" },
  { number: "১৬১৭১", tel: "16171", label: "বাংলাদেশ মুক্তিযোদ্ধা কল্যাণ ট্রাস্ট" },
  { number: "১০৯০", tel: "1090", label: "দুর্যোগের আগাম বার্তা" },
  { number: "১০৯৮", tel: "1098", label: "শিশুর সহায়তায় ফোন" },
  { number: "১৬১২২", tel: "16122", label: "ভূমিসেবা পেতে… অভিযোগ জানাতে" },
  { number: "১৬৫৭৫", tel: "16575", label: "CPTU e-GP Emergency Hotline", lang: "en" },
]

/** Home sidebar "গুরুত্বপূর্ণ লিংক": labels and addresses as on the old site. */
export const IMPORTANT_LINKS = [
  { label: "জাতীয় তথ্য বাতায়ন", href: "https://bangladesh.gov.bd/" },
  { label: "স্থানীয় সরকার বিভাগ", href: "https://lgd.gov.bd/" },
  { label: "জনপ্রশাসন মন্ত্রণালয়", href: "https://mopa.gov.bd/" },
  { label: "সিপিটিউ", href: "https://cptu.gov.bd/" },
  { label: "রেলওয়ে টিকেটিং সিস্টেম", href: "https://eticket.railway.gov.bd/" },
] as const
