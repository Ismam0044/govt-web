import type { Metadata } from "next"
import Link from "next/link"
import { CONTACT } from "@workspace/content/facts"
import { PageHeader } from "@/components/site/page-header"
import { card, link, prose } from "@/components/site/kit"
import { HAS_ART } from "@/components/site/sketch-art"

export const metadata: Metadata = { title: "প্রবেশযোগ্যতা বিবৃতি" }

export default function AccessibilityPage() {
  return (
    <>
      <PageHeader title="প্রবেশযোগ্যতা বিবৃতি" lead="আমরা চাই সবাই — দৃষ্টি, শ্রবণ বা চলাচলে প্রতিবন্ধিতা থাকুক বা না থাকুক — এই সাইট ব্যবহার করতে পারুক।" />
      <div className="content-grid">
        <article className={`mx-auto max-w-3xl p-6 md:p-12 ${card} ${prose}`}>
          <h2>আমাদের মান</h2>
          <p>
            এই ওয়েবসাইট জাতীয় ওয়েব প্রবেশযোগ্যতা নির্দেশিকা ২০২২ এবং <abbr title="Web Content Accessibility Guidelines" lang="en">WCAG</abbr> ২.২ AA মান অনুসরণ করে তৈরি: কিবোর্ড দিয়ে সব কাজ করা যায়, লেখা ও পটভূমির রঙে যথেষ্ট পার্থক্য আছে, ছবির বিকল্প লেখা আছে এবং চলমান ভিডিও থামানো যায়।
          </p>
          <h2>নিজের মতো করে দেখুন</h2>
          <ul>
            <li>পাতার একেবারে উপরে &ldquo;লেখার আকার&rdquo; থেকে A+ বা A++ বেছে লেখা বড় করতে পারেন। মোবাইলে এগুলো উপরের ডান কোণের &ldquo;Aa&rdquo; বোতামে আছে।</li>
            <li>কম্পিউটার বা ফোনের সেটিংসে উচ্চ কনট্রাস্ট (যেমন Windows-এর <span lang="en">Contrast themes</span>) চালু করলে এই সাইট সেই রং মেনে চলে{HAS_ART ? " এবং পটভূমির সাজসজ্জার চিত্র সরে যায়" : ""}।</li>
            <li>আপনার পছন্দ এই ব্রাউজারে মনে রাখা হয়।</li>
          </ul>
          {HAS_ART ? <p>পটভূমির গ্রামবাংলার চিত্র শুধু সাজসজ্জা; এতে কোনো তথ্য নেই এবং স্ক্রিন রিডার এটি এড়িয়ে যায়।</p> : null}
          <h2>পাতা খোঁজার উপায়</h2>
          <p>
            উপরের মেনু, প্রতিটি পাতার &ldquo;খুঁজুন&rdquo; বোতাম এবং <Link className={link} href="/site-map">সাইট ম্যাপ</Link> &mdash; তিন উপায়ে যেকোনো পাতায় পৌঁছানো যায়। প্রতিটি পাতার শুরুতে &ldquo;মূল বিষয়বস্তুতে যান&rdquo; লিংক আছে।
          </p>
          <h2>জানা সীমাবদ্ধতা</h2>
          <ul>
            <li>নোটিশ ও নথির মূল কপি স্ক্যান করা ছবি বা পিডিএফ, যা স্ক্রিন রিডারে পুরোপুরি পড়া না-ও যেতে পারে। প্রতিটির শিরোনাম, তারিখ ও ধরন লেখা আকারে দেওয়া আছে; পুরো লেখা প্রয়োজন হলে দপ্তরে ফোন করুন: <a className={link} href={`tel:${CONTACT.officePhone.tel}`}>{CONTACT.officePhone.display}</a></li>
          </ul>
          <h2>সমস্যা জানান</h2>
          <p>কোনো অংশ ব্যবহার করতে না পারলে ই-মেইল করুন: <a className={link} href={`mailto:${CONTACT.emails[0]}`} lang="en">{CONTACT.emails[0]}</a></p>
        </article>
      </div>
    </>
  )
}
