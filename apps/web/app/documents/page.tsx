// Template: document library (PLAN §7) v5, audited 2026-12-23: every file the old site
// publishes outside the notice board (budgets, project lists, reports, minutes, laws,
// rules, circulars, committee and asset sheets). v7: in-page filter (document-library.tsx).
import type { Metadata } from "next"
import { toBnDigits } from "@workspace/ui/lib/bn"
import { DOCUMENTS, DOC_GROUPS } from "@workspace/content/data"
import { PageHeader } from "@/components/site/page-header"
import { DocumentLibrary } from "./document-library"

export const metadata: Metadata = { title: "নথিপত্র" }

export default function DocumentsPage() {
  const groups = DOC_GROUPS.filter((g) => DOCUMENTS.some((d) => d.group === g))
  return (
    <>
      <PageHeader title="নথিপত্র" meta={<>মোট {toBnDigits(DOCUMENTS.length)}টি</>} />
      <div className="content-grid">
        <DocumentLibrary groups={groups} docs={DOCUMENTS} />
      </div>
    </>
  )
}
