import type { Metadata } from "next"
import { CONSENT_VERSION } from "@workspace/content/schemas"
import { PageHeader } from "@/components/site/page-header"
import { card, prose } from "@/components/site/kit"

export const metadata: Metadata = { title: "গোপনীয়তা নীতি" }

// Draft for the office's legal review (PLAN §10, GRC skill privacy controls).
export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        title="গোপনীয়তা নীতি"
        lead="আপনার দেওয়া তথ্য আমরা কী কাজে, কতদিন এবং কীভাবে সুরক্ষিত রাখি।"
        meta={<>সংস্করণ: <span lang="en">{CONSENT_VERSION}</span> · খসড়া, দপ্তরের অনুমোদনের অপেক্ষায়</>}
      />
      <div className="content-grid">
        <article className={`mx-auto max-w-3xl p-6 md:p-12 ${card} ${prose}`}>
          <h2>কী তথ্য নিই</h2>
          <p>অভিযোগ, আবেদন বা ডাকবাংলোর অনুরোধে আপনি যে নাম, মোবাইল নম্বর, ই-মেইল ও বিবরণ দেন — শুধু সেটুকু।</p>
          <h2>কী কাজে লাগে</h2>
          <p>শুধু সেই অভিযোগ, আবেদন বা অনুরোধ নিষ্পত্তি এবং আপনাকে অবস্থা জানানোর জন্য। বিজ্ঞাপন বা অন্য কারও কাছে বিক্রির জন্য কখনো নয়।</p>
          <h2>সুরক্ষা</h2>
          <p>তথ্য এনক্রিপ্ট করা সংযোগে আসে এবং এনক্রিপ্ট করা অবস্থায় সংরক্ষিত থাকে। শুধু দায়িত্বপ্রাপ্ত কর্মকর্তারা দেখতে পারেন, এবং কে কখন দেখেছেন তার রেকর্ড রাখা হয়।</p>
          <h2>কুকি</h2>
          <p>এই সাইট বিজ্ঞাপন বা ট্র্যাকিং কুকি ব্যবহার করে না।</p>
        </article>
      </div>
    </>
  )
}
