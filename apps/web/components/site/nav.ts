// The site's information architecture (PLAN §3), rebuilt from the old menu.
export type NavLink = { label: string; href: string; note?: string }
export type NavGroup = { label: string; href?: string; items?: NavLink[] }

export const NAV: NavGroup[] = [
  {
    label: "আমাদের সম্পর্কে",
    items: [
      { label: "এক নজরে জেলা পরিষদ", href: "/about", note: "প্রতিষ্ঠা, জমি, রাস্তা, সম্পদ" },
      { label: "জেলা পরিচিতি", href: "/about/district", note: "পটভূমি, ভৌগোলিক পরিচিতি, নামকরণ, ঐতিহ্য" },
      { label: "জেলা পরিষদ ইতিহাস", href: "/about/history", note: "ডিস্ট্রিক্ট বোর্ড থেকে জেলা পরিষদ" },
      { label: "কর্মকর্তা / কর্মচারী", href: "/people", note: "কর্মকর্তা, প্রশাসনিক ও প্রকৌশল শাখা" },
      { label: "পূর্বতন কর্মকর্তা ও চেয়ারম্যানগণ", href: "/people/former", note: "সাবেক চেয়ারম্যান / প্রশাসক, প্রধান নির্বাহী" },
      { label: "কমিটি", href: "/committees", note: "গাছ মূল্যায়ন, নিয়োগ ও পদোন্নতি" },
      { label: "তথ্য অধিকার", href: "/rti", note: "তথ্য প্রদানকারী কর্মকর্তা, আপীল কর্তৃপক্ষ" },
    ],
  },
  {
    label: "সেবা",
    items: [
      { label: "সিটিজেন চার্টার", href: "/services", note: "নাগরিকদেরকে প্রদেয় সেবা ও সুবিধাদি" },
      { label: "ডাকবাংলো", href: "/bungalows", note: "ডাকবাংলো, কক্ষ ও যোগাযোগ" },
      { label: "অভিযোগ দাখিল", href: "/complaints/new", note: "অনলাইনে অভিযোগ, ট্র্যাকিং নম্বরসহ" },
      { label: "আবেদনের অবস্থা", href: "/track", note: "ট্র্যাকিং নম্বর দিয়ে খুঁজুন" },
    ],
  },
  { label: "নোটিশ", href: "/notices" },
  {
    // v6 (2026-12-24): the National Portal convention puts budget, projects, integrity-strategy
    // and service-commitment reports one click from the menu. Labels are the old site's own
    // (home sidebar blocks); each opens its group on the documents page.
    label: "নথিপত্র",
    items: [
      { label: "সব নথিপত্র", href: "/documents", note: "বাজেট, প্রকল্প, প্রতিবেদন, আইন ও বিধিমালা" },
      { label: "বাজেট", href: "/documents#g0" },
      { label: "প্রকল্প তালিকা", href: "/documents#g1" },
      { label: "শুদ্ধাচার ও সেবা প্রদান প্রতিশ্রুতি", href: "/documents#g2", note: "ত্রৈমাসিক / মূল্যায়ন প্রতিবেদন" },
      { label: "আইন ও বিধিমালা", href: "/documents#g4" },
    ],
  },
  { label: "স্বচ্ছতা", href: "/transparency" },
  { label: "যোগাযোগ", href: "/contact" },
]
