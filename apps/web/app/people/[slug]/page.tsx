// Template: person (PLAN §7) v4. Profile card: inset portrait + facts. Only published facts.
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { EnvelopeSimple, Phone, User } from "@phosphor-icons/react/ssr"
import { bdTel, bnDate } from "@workspace/ui/lib/bn"
import { LEADERS, OFFICERS } from "@workspace/content/data"
import { SITE } from "@workspace/content/facts"
import { PageHeader } from "@/components/site/page-header"
import { MediaSlot, SlotFallback } from "@/components/media/media-slot"
import { JsonLd } from "@/components/site/json-ld"
import { CardTitle, card, pill } from "@/components/site/kit"

const ALL = [...LEADERS, ...OFFICERS].filter((p) => !p.vacant)

export function generateStaticParams() {
  return ALL.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: PageProps<"/people/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const p = ALL.find((x) => x.slug === slug)
  return { title: p ? `${p.name}, ${p.role}` : "পাওয়া যায়নি" }
}

export default async function PersonPage({ params }: PageProps<"/people/[slug]">) {
  const { slug } = await params
  const p = ALL.find((x) => x.slug === slug)
  if (!p) notFound()

  // Labels as on the source profile pages (2116, 2162).
  const rows: [string, React.ReactNode][] = [["পদবী", p.role]]
  if (p.cadre) rows.push(["ক্যাডার", p.cadre])
  if (p.idNo) rows.push(["পরিচিতি নং", p.idNo])
  if (p.phone) rows.push(["মোবাইল নং", p.phone])
  if (p.email) rows.push(["ই-মেইল", <span key="e"><span lang="en">{p.email}</span>{p.emailNote ? ` (${p.emailNote})` : ""}</span>])
  if (p.joined) rows.push([p.slug === "administrator" ? "বর্তমান পদে যোগদানের তারিখ" : "যোগদানের তারিখ", <time key="j" dateTime={p.joined}>{bnDate(p.joined)}</time>])

  return (
    <>
      <PageHeader title={p.name} lead={`${p.role}, ${SITE.name}`} crumbs={[{ label: "কর্মকর্তা ও কর্মচারী", href: "/people" }]} />
      <div className="content-grid">
        <div className={`grid grid-cols-1 gap-8 p-3.5 md:grid-cols-[16rem_minmax(0,1fr)] lg:grid-cols-[20rem_minmax(0,1fr)] ${card}`}>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-xs overflow-hidden rounded-card md:max-w-none">
            {p.slot ? <MediaSlot id={p.slot} fill sizes="320px" /> : <SlotFallback icon={User} />}
          </div>
          <div className="px-3 py-4 md:px-4 md:py-8">
            <CardTitle>পরিচিতি</CardTitle>
            <dl className="mt-6 divide-y divide-hairline">
              {rows.map(([k, v]) => (
                <div key={k} className="grid gap-1 py-4 first:pt-0 sm:grid-cols-[10rem_minmax(0,1fr)] md:grid-cols-1 lg:grid-cols-[12rem_minmax(0,1fr)]">
                  <dt className="text-ink-muted">{k}</dt>
                  <dd className="font-semibold [overflow-wrap:anywhere]">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap gap-3">
              {p.phone ? <a className={pill.primary} href={`tel:${bdTel(p.phone)}`}><Phone aria-hidden /> {p.phone}</a> : null}
              {p.email ? <a className={pill.outline} href={`mailto:${p.email}`}><EnvelopeSimple aria-hidden /> ই-মেইল করুন</a> : null}
            </div>
          </div>
        </div>
      </div>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Person", name: p.name, jobTitle: p.role, worksFor: { "@type": "GovernmentOrganization", name: SITE.name }, email: p.email }} />
    </>
  )
}
