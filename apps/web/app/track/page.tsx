// Template: status tracker (PLAN §7).
import type { Metadata } from "next"
import { PageHeader } from "@/components/site/page-header"
import { TrackForm } from "./track-form"

export const metadata: Metadata = { title: "আবেদনের অবস্থা", robots: { index: false } }

export default function TrackPage() {
  return (
    <>
      <PageHeader
        title="আবেদন ও অভিযোগের অবস্থা"
        lead="ট্র্যাকিং নম্বর এবং মোবাইল নম্বরের শেষ ৪ অঙ্ক দিয়ে দেখুন আপনার আবেদন বা অভিযোগ কোন ধাপে আছে।"
        crumbs={[{ label: "সেবা", href: "/services" }]}
      />
      <div className="content-grid">
        <TrackForm />
      </div>
    </>
  )
}
