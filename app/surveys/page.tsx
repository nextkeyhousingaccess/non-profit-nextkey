import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { shelterSurveyUrl } from "@/lib/shelter-survey"
import { jamaicaSurvey } from "@/lib/jamaica-survey"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Community Needs Surveys | Next Key Housing Access Foundation",
  description: "Help shape future housing workshops and guides. Choose a survey for Jamaica, Queens residents, NYC shelter residents, landlords and property managers, or shelter case managers.",
}

export default function SurveysPage() {
  const shelterSurveyOpen = Boolean(shelterSurveyUrl())

  return (
    <main className="mx-auto min-h-screen max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="mb-4 text-3xl font-bold text-nextkey-purple sm:text-4xl">Community Needs Surveys</h1>
      <p className="mb-8 max-w-3xl text-lg text-gray-700">
        Tell us what would help. Each optional survey takes about three minutes and helps Next Key plan future housing workshops and guides. Choose the survey that fits your situation.
      </p>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Card id="jamaica-queens-survey" className="scroll-mt-28">
          <CardContent className="flex h-full flex-col items-start gap-3 p-5 sm:p-6">
            <h2 className="text-xl font-semibold text-nextkey-purple">{jamaicaSurvey.name}</h2>
            <p className="text-gray-700">{jamaicaSurvey.description}</p>
            <Button asChild className="mt-auto min-h-11 whitespace-normal rounded-xl bg-nextkey-purple text-center text-white hover:bg-purple-800">
              <a href={jamaicaSurvey.url}>{jamaicaSurvey.label}</a>
            </Button>
          </CardContent>
        </Card>
        {shelterSurveyOpen && (
          <Card>
            <CardContent className="flex h-full flex-col items-start gap-3 p-5 sm:p-6">
              <h2 className="text-xl font-semibold text-nextkey-purple">For NYC Shelter Residents</h2>
              <p className="text-gray-700">Currently living in a NYC shelter? Tell us what would help you find or move into permanent housing.</p>
              <Button asChild className="mt-auto min-h-11 whitespace-normal rounded-xl bg-nextkey-purple text-center text-white hover:bg-purple-800">
                <a href="/shelter-resident-survey">Take the shelter resident survey</a>
              </Button>
            </CardContent>
          </Card>
        )}
        <Card>
          <CardContent className="flex h-full flex-col items-start gap-3 p-5 sm:p-6">
            <h2 className="text-xl font-semibold text-nextkey-purple">For NYC Landlords &amp; Property Managers</h2>
            <p className="text-gray-700">Own or manage rental housing in NYC? Tell us what would make the housing voucher process clearer.</p>
            <Button asChild className="mt-auto min-h-11 whitespace-normal rounded-xl bg-nextkey-purple text-center text-white hover:bg-purple-800">
              <a href="https://docs.google.com/forms/d/e/1FAIpQLScThjmO9YhqidBc0F4cHoqiOoiSOTETIPernEL6qvqILcAyVw/viewform?usp=header">Take the landlord survey</a>
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex h-full flex-col items-start gap-3 p-5 sm:p-6">
            <h2 className="text-xl font-semibold text-nextkey-purple">For NYC Shelter Case Managers &amp; Housing Staff</h2>
            <p className="text-gray-700">Help NYC shelter residents move into permanent housing? Tell us where the process gets stuck and what support would help.</p>
            <Button asChild className="mt-auto min-h-11 whitespace-normal rounded-xl bg-nextkey-purple text-center text-white hover:bg-purple-800">
              <a href="https://docs.google.com/forms/d/e/1FAIpQLSexj5uYWTtWHCLL2uWCn7vQa_OM_8PycAzSyTysHgm_93Y2QA/viewform?usp=publish-editor">Take the shelter case manager survey</a>
            </Button>
          </CardContent>
        </Card>
      </div>
      <p className="mt-8 max-w-3xl text-sm text-gray-700">
        These surveys do not ask for names or email addresses. Please leave out addresses, case numbers, and other personal details. This is not a housing application. Read our <a href="/privacy" className="font-semibold text-nextkey-purple underline">website privacy notice</a>.
      </p>
    </main>
  )
}
