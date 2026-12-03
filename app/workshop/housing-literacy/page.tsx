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
      <section aria-labelledby="welcome-heading" className="mb-10 rounded-2xl border border-purple-200 p-6 sm:p-8">
        <h2 id="welcome-heading" className="mb-3 text-2xl font-bold text-nextkey-purple">Welcome to NextKey Academy</h2>
        <p className="mb-5 text-gray-800">Housing paperwork can leave you wondering what to do next. Hear why founder Brittany Walford built NextKey, then try one quick activity. No sign-in needed.</p>
        <video
          aria-labelledby="welcome-heading"
          className="mx-auto block aspect-[384/682] w-full max-w-[19rem] rounded-xl bg-gray-950"
          controls
          playsInline
          preload="metadata"
          poster="/videos/nextkey-founder-poster.webp"
        >
          <source src="/videos/nextkey-founder-welcome.mp4" type="video/mp4" />
          <a href="/videos/nextkey-founder-welcome.mp4">Open the welcome video</a>
        </video>
        <details className="mt-4 rounded-lg bg-gray-50 p-4">
          <summary className="cursor-pointer font-semibold text-nextkey-purple">Read the welcome video transcript</summary>
          <div className="mt-3 space-y-3 text-gray-800">
            <p>Hi, my name is Brittany Walford, and welcome to the NextKey Housing Education Hub.</p>
            <p>I created this course because too many people are given a list of documents or told to complete a step, but no one explains how the full housing process connects.</p>
            <p>Together, we will turn the process into clear actions. I will explain the official information, share practical field notes from real housing work, and guide you through realistic situations so you can practice making the next decision yourself.</p>
            <p>This course is educational and does not replace legal advice, financial advice, or an agency eligibility decision.</p>
            <p>Your first step is to identify where you are now and what you want to accomplish. Then we will move forward one step at a time.</p>
          </div>
        </details>
        <a href="#sample-activity" className="mt-4 inline-flex min-h-11 items-center font-semibold text-nextkey-purple underline underline-offset-4">Try the sample activity</a>
      </section>
      <section id="sample-activity" aria-labelledby="sample-heading" className="mb-10 scroll-mt-28 rounded-2xl border border-purple-200 p-6 sm:p-8">
        <h2 id="sample-heading" className="mb-3 text-2xl font-bold text-nextkey-purple">Try one sample activity</h2>
        <p className="mb-4 text-gray-800">Imagine you submitted your housing paperwork but haven’t heard back. What would you ask before sending it again?</p>
        <details className="mb-4 rounded-lg bg-nextkey-light-purple p-4">
          <summary className="cursor-pointer font-semibold text-nextkey-purple">See an example follow-up</summary>
          <blockquote className="mt-3 border-l-4 border-nextkey-purple pl-4 text-lg font-semibold text-gray-800">
            “Can you confirm you received my paperwork, tell me if anything is missing, and let me know when to check back?”
          </blockquote>
        </details>
        <p className="text-sm leading-relaxed text-gray-600">
          No sign-in is needed for this sample. It is not a housing application. Do not submit personal documents or case details here.
        </p>
      </section>
      <section aria-labelledby="partner-heading" className="rounded-2xl bg-gray-50 p-6 sm:p-8">
        <h2 id="partner-heading" className="mb-3 text-2xl font-bold text-nextkey-purple">Bring the workshop to your community</h2>
        <p className="mb-5 text-gray-800">Schools, shelters, and community organizations can request a quote for a group session. The host or a sponsor pays for delivery so residents attend at no cost. The welcome video and sample are free to view; full lessons are not included in this preview.</p>
        <div className="flex flex-wrap items-center gap-4">
          <Button asChild className="min-h-11 bg-nextkey-purple text-white hover:bg-purple-800"><a href="/contact#host-or-sponsor">Request a Workshop Quote</a></Button>
          <a href="/contact#sponsor-workshop" className="inline-flex min-h-11 items-center font-semibold text-nextkey-purple underline underline-offset-4">Sponsor a Workshop</a>
          <a href="/programs#academy-launch" className="inline-flex min-h-11 items-center font-semibold text-nextkey-purple underline underline-offset-4">Help Launch the Free Academy</a>
        </div>
      </section>
    </main>
  )
}
