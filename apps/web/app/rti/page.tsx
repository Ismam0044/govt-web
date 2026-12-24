// তথ্য অধিকার (audited against posts 357, 359, 361): the three published contacts,
// each with the fields the source prints (নাম, পদবী, মোবাইল, অফিস, ই-মেইল).
import type { Metadata } from "next"
import { EnvelopeSimple, Phone, UserCircle } from "@phosphor-icons/react/ssr"
import { bdTel } from "@workspace/ui/lib/bn"
import { RTI } from "@workspace/content/data"
import { PageHeader } from "@/components/site/page-header"
import { CardTitle, IconTile, card, pill } from "@/components/site/kit"

export const metadata: Metadata = { title: "তথ্য অধিকার" }

export default function RtiPage() {
  return (
    <>
      <PageHeader title="তথ্য অধিকার" />
      <div className="content-grid">
        <ul className="grid gap-6 lg:grid-cols-3">
          {RTI.map((r, i) => (
            <li key={r.title} className={`flex flex-col p-6 md:p-8 ${card}`}>
              <IconTile tone={i === 2 ? "red" : "green"} icon={UserCircle} />
              <CardTitle className="mt-5">{r.title}</CardTitle>
              <p className="mt-3 text-lead font-semibold">{r.name}</p>
              <p className="text-ink-muted">{r.role}</p>
              <p className="mt-1 text-small text-ink-muted">{r.office}</p>
              <div className="mt-auto flex flex-wrap gap-3 pt-6">
                <a href={`tel:${bdTel(r.phone)}`} className={pill.primary}><Phone aria-hidden /> {r.phone}</a>
                <a href={`mailto:${r.email}`} className={`${pill.outline} break-all`}><EnvelopeSimple aria-hidden /> <span className="sr-only">ই-মেইল: </span><span lang="en">{r.email}</span></a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
