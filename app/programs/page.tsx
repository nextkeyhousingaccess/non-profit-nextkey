import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BookOpen, Users, TrendingUp } from "lucide-react"
import { programsPage } from "@/app/content/site"

export default function ProgramsPage() {
  const priorityIcons = [BookOpen, Users, TrendingUp]
  const serviceLinks = [
    { href: "https://www.youtube.com/watch?v=dt-yueN2-_k", label: "Watch the Introductory Video", external: true },
    { href: "https://www.nextkeyacademy.org/?view=public-pilot", label: "Open the Free Academy Preview", external: true },
    { href: "/contact#host-or-sponsor", label: "Host or Sponsor a Workshop", external: false },
  ]

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-nextkey-purple mb-6">{programsPage.heading}</h1>
          <p className="text-xl text-gray-700 max-w-4xl mx-auto whitespace-pre-line">
            {programsPage.intro}
          </p>
        </div>

        {/* Priorities Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {programsPage.priorities.map((priority, index) => {
            const IconComponent = priorityIcons[index]
            return (
              <Card key={index} className="h-full">
                <CardHeader>
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="p-3 bg-nextkey-light-purple rounded-lg">
                      <IconComponent className="h-8 w-8 text-nextkey-purple" />
                    </div>
                    <CardTitle className="text-xl text-nextkey-purple">{priority.title}</CardTitle>
                  </div>
                  {priority.text && (
                    <p className="text-gray-600 mb-4">{priority.text}</p>
                  )}
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {priority.bullets.map((bullet, bulletIndex) => (
                      <li key={bulletIndex} className="flex items-start">
                        <span className="w-2 h-2 bg-nextkey-gold rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span className="text-gray-700">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  <Button asChild className="mt-6 w-full whitespace-normal h-auto py-3 bg-nextkey-purple hover:bg-purple-800 text-white">
                    <a href={serviceLinks[index].href} target={serviceLinks[index].external ? "_blank" : undefined} rel={serviceLinks[index].external ? "noopener noreferrer" : undefined}>
                      {serviceLinks[index].label}
                    </a>
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <section id="academy-launch" aria-labelledby="academy-launch-heading" className="scroll-mt-28 mb-16 rounded-2xl border border-purple-200 bg-nextkey-light-purple p-6 sm:p-8">
          <p className="mb-2 text-sm font-semibold text-nextkey-purple">Funding opportunity</p>
          <h2 id="academy-launch-heading" className="mb-3 text-3xl font-bold text-nextkey-purple">Help Launch NextKey Academy</h2>
          <p className="mb-6 max-w-3xl text-gray-700">NextKey Academy is a self-paced digital housing education program from NextKey Housing Access Foundation. The goal is to give New York City families free lessons they can use on a computer, at home or through a community partner, without needing an onsite instructor from NextKey.</p>
          <div className="mb-6 grid gap-4 md:grid-cols-3">
            <div className="rounded-xl bg-white p-5">
              <h3 className="mb-2 font-semibold text-nextkey-purple">What’s ready now</h3>
              <p className="text-gray-700">The curriculum and a free public preview are available. Families can explore lessons on rental assistance, organizing documents, and figuring out what to do next.</p>
            </div>
            <div className="rounded-xl bg-white p-5">
              <h3 className="mb-2 font-semibold text-nextkey-purple">What funding would support</h3>
              <p className="text-gray-700">Finish and test free account sign-up and saved progress, review privacy and security, and budget for hosting and updates so families can keep using the Academy at no cost.</p>
            </div>
            <div className="rounded-xl bg-white p-5">
              <h3 className="mb-2 font-semibold text-nextkey-purple">How we’ll measure progress</h3>
              <p className="text-gray-700">Start with one community partner once the platform is ready. The goal is to report totals for households that start and finish without sharing names or housing case details.</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Button asChild className="min-h-11 h-auto whitespace-normal bg-nextkey-purple text-white hover:bg-purple-800">
              <a href="/contact#academy-funding">Discuss Funding the Launch</a>
            </Button>
            <a href="/events" className="inline-flex min-h-11 items-center font-semibold text-nextkey-purple underline underline-offset-4">See Past Community Workshops</a>
          </div>
        </section>

        <section aria-labelledby="resource-guidance" className="mb-16 bg-gray-50 rounded-lg p-6 sm:p-8">
          <h2 id="resource-guidance" className="text-2xl font-bold text-nextkey-purple mb-4">Housing Resources & Practical Preparation</h2>
          <p className="text-lg text-gray-700 mb-4">Explore information about voucher programs, tenant rights and housing processes. Use these resources to organize your questions and prepare for conversations with housing agencies and service providers.</p>
          <a href="/resources" className="font-semibold text-nextkey-purple underline">Browse Housing Resources</a>
          <p className="text-sm text-gray-600 mt-6">Our focus is education and access to information. Individual housing placement, legal representation and rental assistance payments are not offered through these learning resources.</p>
        </section>

        {/* Call to Action */}
        <div className="bg-nextkey-purple text-white rounded-lg p-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Involved?</h2>
          <p className="text-lg mb-6">
            Whether you need support or want to help others, we're here to connect you with the right resources.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-nextkey-gold text-nextkey-purple hover:bg-yellow-500 rounded-xl" asChild>
              <a href="/get-involved">Get Involved</a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-purple-500 hover:text-nextkey-purple rounded-xl"
              asChild
            >
              <a href="/contact">Contact Us</a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
