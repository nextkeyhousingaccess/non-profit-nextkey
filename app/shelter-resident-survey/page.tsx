import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { shelterSurveyUrl } from "@/lib/shelter-survey"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Shelter Resident Needs Assessment | Next Key Housing Access Foundation",
  description: "Help shape free housing workshops for people living in shelters.",
  robots: { index: false, follow: false },
}

export default function ShelterSurveyPage() {
  const form = shelterSurveyUrl()
  if (!form) notFound()

  const embed = new URL(form)
  embed.searchParams.set("embedded", "true")

  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <p className="mb-2 text-sm font-semibold text-nextkey-purple">Next Key Housing Access Foundation</p>
      <h1 className="mb-4 text-3xl font-bold text-nextkey-purple sm:text-4xl">
        Shelter Resident Needs Assessment
      </h1>
      <div className="space-y-3 text-base leading-relaxed text-gray-800">
        <p>We’re planning free workshops for people currently living in shelters. Tell us what would help you take your next step toward permanent housing.</p>
        <p>The survey takes about three minutes. It’s optional and is not a housing application or a request for services. Please don’t share your name, contact information, case number, or housing documents.</p>
      </div>
      <a className="my-5 inline-flex min-h-11 items-center rounded-xl bg-nextkey-purple px-5 py-3 font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-900" href={form.href}>
        Open the survey directly
      </a>
      <iframe
        title="Shelter Resident Needs Assessment survey"
        src={embed.href}
        className="block h-[70vh] min-h-[540px] w-full rounded-lg border border-gray-200"
        referrerPolicy="no-referrer"
      />
    </main>
  )
}
