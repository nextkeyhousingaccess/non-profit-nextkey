import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Website Privacy Notice | Next Key Housing Access Foundation",
  description: "Learn how the Next Key Foundation website handles surveys, inquiries and links to other services.",
}

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-7 px-4 py-12 text-gray-700 sm:px-6">
      <h1 className="text-3xl font-bold text-nextkey-purple sm:text-4xl">Website Privacy Notice</h1>
      <p>This notice covers the public website of Next Key Housing Access Foundation. Separate services, including NextKey Academy, have their own sign-in and data practices.</p>
      <section className="space-y-2">
        <h2 className="text-xl font-semibold text-nextkey-purple">Community needs surveys</h2>
        <p>Our community needs surveys are optional. They are hosted by Google Forms and do not ask for names or email addresses. We use responses to understand housing barriers and plan future workshops and guides. Survey responses are not displayed publicly. Do not include names, contact information, addresses, case numbers, or housing paperwork in your answers.</p>
      </section>
      <section className="space-y-2">
        <h2 className="text-xl font-semibold text-nextkey-purple">Emails and interest forms</h2>
        <p>If you email us or submit an interest form, we receive the information you choose to provide. We use it to respond, follow up about the opportunity you asked about, or send Foundation updates if you request them. To stop receiving updates, reply to an email or contact us below. Please do not send identity documents, voucher paperwork, or client records through a website form or general inquiry.</p>
      </section>
      <section className="space-y-2">
        <h2 className="text-xl font-semibold text-nextkey-purple">Donations and other services</h2>
        <p>Online donations are handled on Zeffy. Enter payment information only on the donation platform, not in a Foundation email or survey. Linked services such as Google Forms, Zeffy and YouTube process information under their own privacy policies. Our hosting provider may process technical information about requests to deliver and operate the website.</p>
      </section>
      <section className="space-y-2">
        <h2 className="text-xl font-semibold text-nextkey-purple">Questions about your information</h2>
        <p>Email <a className="font-semibold text-nextkey-purple underline" href="mailto:info@nextkeyhousingaccess.org?subject=Website%20privacy%20question">info@nextkeyhousingaccess.org</a> with a privacy question or request about information you shared with us.</p>
      </section>
    </article>
  )
}
