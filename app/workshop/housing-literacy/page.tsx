import { Button } from "@/components/ui/button"

export default function HousingLiteracyWorkshopPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="mb-9 rounded-2xl bg-nextkey-light-purple p-6 sm:p-9">
        <p className="mb-2 text-sm font-bold uppercase tracking-wider text-nextkey-purple">NextKey Academy · Free public preview</p>
        <h1 className="mb-4 text-3xl font-bold text-nextkey-purple sm:text-5xl">Housing Next Steps</h1>
        <p className="max-w-2xl text-lg leading-relaxed text-gray-800">
          A self-paced housing workshop from Next Key Housing Access Foundation. Families learn to find trusted NYC housing resources,
          organize their paperwork, and ask clearer questions when they’re waiting for an update.
        </p>
      </header>
      <section aria-labelledby="sample-heading" className="mb-10 rounded-2xl border border-purple-200 p-6 sm:p-8">
        <h2 id="sample-heading" className="mb-3 text-2xl font-bold text-nextkey-purple">Try one sample activity</h2>
        <p className="mb-4 text-gray-800">Imagine you submitted paperwork but haven’t heard back. Here’s one way to follow up:</p>
        <blockquote className="mb-4 border-l-4 border-nextkey-purple pl-4 text-lg font-semibold text-gray-800">
          “Can you confirm you received my paperwork, tell me if anything is missing, and let me know when to check back?”
        </blockquote>
        <p className="text-sm leading-relaxed text-gray-600">
          No sign-in is needed for this sample. It is not a housing application. Do not submit personal documents or case details here.
        </p>
      </section>
      <section aria-labelledby="partner-heading" className="rounded-2xl bg-gray-50 p-6 sm:p-8">
        <h2 id="partner-heading" className="mb-3 text-2xl font-bold text-nextkey-purple">Bring the workshop to your community</h2>
        <p className="mb-5 text-gray-800">Schools, shelters, and community organizations can ask about a hosted session. A host or sponsor covers any delivery fee; families attend at no cost. This page is an introduction, not the full curriculum.</p>
        <div className="flex flex-wrap items-center gap-4">
          <Button asChild className="min-h-11 bg-nextkey-purple text-white hover:bg-purple-800"><a href="/contact#host-or-sponsor">Host or Sponsor a Workshop</a></Button>
          <a href="/programs#academy-launch" className="inline-flex min-h-11 items-center font-semibold text-nextkey-purple underline underline-offset-4">Help Launch the Free Academy</a>
        </div>
      </section>
    </main>
  )
}
