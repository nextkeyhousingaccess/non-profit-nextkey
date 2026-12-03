import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, Clock } from "lucide-react"
import { eventsPage } from "@/app/content/site"
import { WorkshopAnnouncement } from "@/components/WorkshopAnnouncement"
import { shelterSurveyUrl } from "@/lib/shelter-survey"
import { jamaicaSurvey } from "@/lib/jamaica-survey"

export const dynamic = "force-dynamic"

export default function EventsPage() {
  const surveyOpen = Boolean(shelterSurveyUrl())
  const upcomingEvents = eventsPage.upcoming.filter((event) => new Date(event.date).getTime() >= Date.now())
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-nextkey-purple mb-6">{eventsPage.heading}</h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            {eventsPage.intro}
          </p>
        </div>

        <figure className="mx-auto mb-8 max-w-4xl">
          <Image
            src="/images/community-workshop-illustration.webp"
            alt="Illustration of a community workshop with adults using laptops and notebooks"
            width={1440}
            height={810}
            sizes="(max-width: 896px) 100vw, 896px"
            className="h-auto w-full rounded-2xl"
            unoptimized
          />
          <figcaption className="mt-2 text-center text-sm text-gray-600">Illustrative image, not a photo of a NextKey event.</figcaption>
        </figure>

        <section aria-labelledby="workshop-options" className="mb-12">
          <h2 id="workshop-options" className="mb-3 text-3xl font-bold text-nextkey-purple">Community Workshops</h2>
          <p className="mb-6 text-gray-700">Our in-person workshops are volunteer-led. Attend a scheduled community event, request a session for your organization, or sponsor education for your community.</p>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { title: "Attend a Workshop", description: "Explore confirmed events below or share your interest in future sessions. Grant-funded and sponsored sessions may be offered at no cost.", href: "/contact", label: "Workshop Interest" },
              { title: "Request a Workshop", description: "Request a session and a quote for your organization. Any fee is paid by the host or a sponsor, not participants.", href: "/contact#host-or-sponsor", label: "Request a Workshop" },
              { title: "Sponsor a Workshop", description: "Cover delivery for a community group so participants can attend at no cost.", href: "/contact#sponsor-workshop", label: "Sponsor a Workshop" },
            ].map((option) => (
              <Card key={option.title} className="flex flex-col">
                <CardHeader><CardTitle className="text-xl text-nextkey-purple">{option.title}</CardTitle></CardHeader>
                <CardContent className="flex flex-1 flex-col gap-4">
                  <p className="text-gray-700">{option.description}</p>
                  <Button asChild className="mt-auto h-auto min-h-11 whitespace-normal bg-nextkey-purple text-white hover:bg-purple-800"><a href={option.href}>{option.label}</a></Button>
                </CardContent>
              </Card>
            ))}
          </div>
          <p className="mt-5 text-gray-700">Prefer to learn at your own pace? <a className="font-semibold text-nextkey-purple underline" href="https://www.nextkeyacademy.org/?view=public-pilot">Explore NextKey Academy</a>.</p>
        </section>

        <div className="mb-16 overflow-hidden rounded-2xl">
          <WorkshopAnnouncement />
        </div>

        {/* Only future listings belong in Upcoming Events. Historical source records are preserved. */}
        {upcomingEvents.length > 0 && (
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-nextkey-purple mb-8">More Upcoming Events</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {upcomingEvents.map((event, index) => (
              <Card key={index} className="flex flex-col h-full">
                <CardHeader>
                  <CardTitle className="text-xl text-nextkey-purple mb-4">{event.title}</CardTitle>
                  <div className="space-y-2">
                    <div className="flex items-center text-gray-600">
                      <Calendar className="h-4 w-4 mr-2" />
                      <span className="text-sm">{event.date}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Clock className="h-4 w-4 mr-2" />
                      <span className="text-sm">{event.time}</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="flex flex-col justify-between flex-grow">
                  <div>
                    <p className="text-gray-700 mb-6">{event.blurb}</p>
                  </div>
                  <div className="mt-auto">
                    <Button 
                      className="w-full bg-nextkey-purple hover:bg-purple-800 text-white rounded-xl"
                      asChild
                    >
                      <a href={event.cta.href}>
                        {event.cta.label}
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
        )}

        {surveyOpen && (
          <section aria-labelledby="shelter-survey-heading" className="mb-16 rounded-2xl border border-purple-200 bg-purple-50 p-6 sm:p-8">
            <h2 id="shelter-survey-heading" className="mb-3 text-2xl font-bold text-nextkey-purple">
              Help shape our shelter workshops
            </h2>
            <p className="mb-5 max-w-2xl text-gray-800">
              Currently living in a shelter? Take a short, optional survey about what would help you move toward permanent housing.
            </p>
            <Button asChild className="min-h-11 rounded-xl bg-nextkey-purple text-white hover:bg-purple-800">
              <a href="/shelter-resident-survey">Take the shelter resident survey</a>
            </Button>
          </section>
        )}

        <section id="landlord-survey" aria-labelledby="landlord-survey-heading" className="mb-16 scroll-mt-28 rounded-2xl border border-purple-200 bg-purple-50 p-6 sm:p-8">
          <h2 id="landlord-survey-heading" className="mb-3 text-2xl font-bold text-nextkey-purple">
            NYC Landlord &amp; Property Manager Survey
          </h2>
          <p className="mb-5 max-w-2xl text-gray-800">
            Own or manage rental housing in NYC? Tell us what would make the housing voucher process clearer. This optional survey takes about three minutes and does not ask for names or emails.
          </p>
          <Button asChild className="min-h-11 whitespace-normal rounded-xl bg-nextkey-purple text-center text-white hover:bg-purple-800">
            <a href="https://docs.google.com/forms/d/e/1FAIpQLScThjmO9YhqidBc0F4cHoqiOoiSOTETIPernEL6qvqILcAyVw/viewform?usp=header">Take the landlord survey</a>
          </Button>
        </section>

        <section id="jamaica-queens-survey" aria-labelledby="jamaica-survey-heading" className="mb-16 scroll-mt-28 rounded-2xl border border-purple-200 bg-purple-50 p-6 sm:p-8">
          <h2 id="jamaica-survey-heading" className="mb-3 text-2xl font-bold text-nextkey-purple">{jamaicaSurvey.name}</h2>
          <p className="mb-5 max-w-2xl text-gray-800">
            {jamaicaSurvey.description} This optional survey takes about three minutes and does not ask for names or emails.
          </p>
          <Button asChild className="min-h-11 whitespace-normal rounded-xl bg-nextkey-purple text-center text-white hover:bg-purple-800">
            <a href={jamaicaSurvey.url}>{jamaicaSurvey.label}</a>
          </Button>
        </section>

        {/* Past Events */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-nextkey-purple mb-8">Past Events</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {eventsPage.past.map((event, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg text-nextkey-purple">{event.title}</CardTitle>
                  <p className="text-sm text-gray-500">{event.date}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">{event.blurb}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Stay Connected CTAs */}
        <div className="bg-nextkey-purple text-white rounded-lg p-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Stay Connected</h2>
          <p className="text-lg mb-6">
            Don't miss out on our upcoming events! Follow us on social media and join our mailing list to stay updated on all NextKey activities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-nextkey-gold text-nextkey-purple hover:bg-yellow-500 rounded-xl"
              asChild
            >
              <a href={eventsPage.stayConnectedCtas[0].href}>
                {eventsPage.stayConnectedCtas[0].label}
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-purple-500 hover:text-nextkey-purple rounded-xl"
              asChild
            >
              <a href={eventsPage.stayConnectedCtas[1].href}>
                {eventsPage.stayConnectedCtas[1].label}
              </a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
