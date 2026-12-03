"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Home, Users, GraduationCap, Shield, BookOpen } from "lucide-react";
import { siteContent } from "@/lib/content";
import { hero } from "@/app/content/site";
import { HowItWorks } from "@/components/HowItWorks";
import { CurrentFocus } from "@/components/CurrentFocus";
import { FAQ } from "@/components/FAQ";
import { WorkshopAnnouncement } from "@/components/WorkshopAnnouncement";
import { jamaicaSurvey } from "@/lib/jamaica-survey";


export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-nextkey-light-purple to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold text-nextkey-purple mb-6">
                {hero.title}
              </h1>
              <p className="text-xl text-gray-700 mb-8 whitespace-pre-line">
                {hero.description}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  className="bg-nextkey-purple hover:bg-purple-800 text-white rounded-xl"
                  asChild
                >
                  <a href={hero.ctas[0].href}>
                    {hero.ctas[0].label}
                  </a>
                </Button>
                <Button
                  size="lg"
                  className="bg-white text-nextkey-purple border-2 border-nextkey-purple hover:bg-nextkey-purple hover:text-white font-semibold rounded-xl"
                  asChild
                >
                  <a href={hero.ctas[1].href}>
                    {hero.ctas[1].label}
                  </a>
                </Button>
              </div>
              <div className="mt-4 flex flex-wrap gap-x-5">
                <a href="#community-surveys" className="inline-flex min-h-11 items-center font-semibold text-nextkey-purple underline underline-offset-4">Take a community needs survey</a>
                <a href="/programs#academy-launch" className="inline-flex min-h-11 items-center font-semibold text-nextkey-purple underline underline-offset-4">Help Launch NextKey Academy</a>
              </div>
            </div>
            <div className="flex justify-center">
              <Image
                src="/images/nextkey-logo.png"
                alt="NextKey Housing Access Foundation logo"
                width={500}
                height={500}
                className="max-w-full h-auto rounded-xl shadow-md"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="community-surveys" aria-labelledby="community-surveys-heading" className="scroll-mt-28 bg-nextkey-light-purple py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="community-surveys-heading" className="mb-3 text-3xl font-bold text-nextkey-purple">Community Needs Surveys</h2>
          <p className="mb-6 max-w-3xl text-gray-700">
            Tell us what would help. Each optional survey takes about three minutes and helps Next Key plan future housing workshops and guides.
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardContent className="flex h-full flex-col items-start gap-3 p-5">
                <h3 className="text-xl font-semibold text-nextkey-purple">{jamaicaSurvey.name}</h3>
                <p className="text-gray-700">{jamaicaSurvey.description}</p>
                <Button asChild className="mt-auto min-h-11 whitespace-normal bg-nextkey-purple text-center text-white hover:bg-purple-800">
                  <a href={jamaicaSurvey.url}>{jamaicaSurvey.label}</a>
                </Button>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex h-full flex-col items-start gap-3 p-5">
                <h3 className="text-xl font-semibold text-nextkey-purple">For NYC Shelter Residents</h3>
                <p className="text-gray-700">Tell us what would help you find or move into permanent housing.</p>
                <Button asChild className="mt-auto min-h-11 whitespace-normal bg-nextkey-purple text-center text-white hover:bg-purple-800">
                  <a href="/shelter-resident-survey">Take the shelter resident survey</a>
                </Button>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex h-full flex-col items-start gap-3 p-5">
                <h3 className="text-xl font-semibold text-nextkey-purple">For NYC Landlords &amp; Property Managers</h3>
                <p className="text-gray-700">Tell us what would make the housing voucher process clearer.</p>
                <Button asChild className="mt-auto min-h-11 whitespace-normal bg-nextkey-purple text-center text-white hover:bg-purple-800">
                  <a href="https://docs.google.com/forms/d/e/1FAIpQLScThjmO9YhqidBc0F4cHoqiOoiSOTETIPernEL6qvqILcAyVw/viewform?usp=header">Take the landlord survey</a>
                </Button>
              </CardContent>
            </Card>
          </div>
          <a href="/surveys" className="mt-5 inline-flex min-h-11 items-center font-semibold text-nextkey-purple underline underline-offset-4">See all community needs surveys</a>
        </div>
      </section>

      <WorkshopAnnouncement />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold text-nextkey-purple mb-6">Our Mission</h2>
            <p className="text-xl text-gray-700">{siteContent.organization.mission}</p>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-nextkey-purple mb-6">Our Vision</h2>
            <p className="text-xl text-gray-700">{siteContent.organization.vision}</p>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <HowItWorks />

      {/* Current Focus Section */}
      <CurrentFocus />

      {/* Built for Impact Section */}
      <section id="impact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-nextkey-purple mb-6">
            {siteContent.pages.home.impact.title}
          </h2>
          <p className="text-lg text-gray-700 mb-12 max-w-3xl mx-auto">
            {siteContent.pages.home.impact.subtitle}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 text-left">
            <Card>
              <CardContent className="p-6 flex items-start gap-4">
                <Users className="h-8 w-8 text-nextkey-purple mt-1" />
                <div>
                  <h3 className="text-xl font-semibold text-nextkey-purple mb-2">
                    Helps Renters Understand Their Options
                  </h3>
                  <p className="text-gray-700">
                    Helps renters navigate complex housing systems with clarity, dignity, and support.
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 flex items-start gap-4">
                <Home className="h-8 w-8 text-nextkey-purple mt-1" />
                <div>
                  <h3 className="text-xl font-semibold text-nextkey-purple mb-2">
                    Makes Housing Information Clearer
                  </h3>
                  <p className="text-gray-700">
                    Shares practical information about housing applications, assistance programs, and available resources.
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 flex items-start gap-4">
                <Heart className="h-8 w-8 text-nextkey-purple mt-1" />
                <div>
                  <h3 className="text-xl font-semibold text-nextkey-purple mb-2">Built with Community Input</h3>
                  <p className="text-gray-700">
                    We listen to community feedback as we improve our education and resources.
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 flex items-start gap-4">
                <GraduationCap className="h-8 w-8 text-nextkey-purple mt-1" />
                <div>
                  <h3 className="text-xl font-semibold text-nextkey-purple mb-2">Growing Through Education</h3>
                  <p className="text-gray-700">
                    We develop workshops and learning tools with community feedback as our capacity grows.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-nextkey-purple mb-6">
              Housing Resources & Support
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Watch our videos, explore self-paced lessons, and find housing resources for your next steps.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6 text-center">
                <Home className="h-12 w-12 text-nextkey-purple mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-nextkey-purple mb-3">
                  Voucher Programs
                </h3>
                <p className="text-gray-700 mb-4">
                  Learn about FHEPS, CityFHEPS, and Section 8 housing assistance programs.
                </p>
                <Button asChild className="w-full bg-nextkey-purple hover:bg-purple-800 text-white rounded-lg">
                  <a href="/resources">View Resources</a>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6 text-center">
                <Shield className="h-12 w-12 text-nextkey-purple mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-nextkey-purple mb-3">
                  Tenant Rights
                </h3>
                <p className="text-gray-700 mb-4">
                  Understand your rights as a tenant and learn about broker fee protections.
                </p>
                <Button asChild className="w-full bg-nextkey-purple hover:bg-purple-800 text-white rounded-lg">
                  <a href="/resources">Learn More</a>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6 text-center">
                <BookOpen className="h-12 w-12 text-nextkey-purple mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-nextkey-purple mb-3">
                  NextKey Academy
                </h3>
                <p className="text-gray-700 mb-4">
                  Explore free, self-paced housing lessons and practical resources in the public preview. The full learning platform is still in development.
                </p>
                <Button asChild className="w-full bg-nextkey-purple hover:bg-purple-800 text-white rounded-lg">
                  <a
                    href="https://www.nextkeyacademy.org/?view=public-pilot"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open the Free Preview
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6 text-center">
                <Users className="h-12 w-12 text-nextkey-purple mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-nextkey-purple mb-3">
                  Community Partners
                </h3>
                <p className="text-gray-700 mb-4">
                  Connect with our community partners for additional support and resources.
                </p>
                <Button asChild className="w-full bg-nextkey-purple hover:bg-purple-800 text-white rounded-lg">
                  <a href="/resources">Explore Partners</a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <div className="bg-gray-50 pb-12 text-center px-4">
        <a href="/programs" className="font-semibold text-nextkey-purple underline">Explore Our Programs, Services & Workshop Inquiries</a>
      </div>

      {/* Housing Education Video */}
      <section id="housing-education-video" aria-labelledby="housing-video-heading" className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card>
            <CardContent className="p-6 sm:p-10">
              <p className="text-sm font-semibold text-nextkey-purple mb-3">Free Housing Education on YouTube</p>
              <h2 id="housing-video-heading" className="text-2xl sm:text-3xl font-bold text-nextkey-purple mb-4">
                Understanding Housing Vouchers 101
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                Start with our free video “How Voucher Portions Work.” Continue learning in NextKey Academy, then bring your questions to a school or community workshop.
              </p>
              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4">
                <Button asChild className="bg-nextkey-purple hover:bg-purple-800 text-white rounded-lg">
                  <a href="https://www.youtube.com/watch?v=dt-yueN2-_k" target="_blank" rel="noopener noreferrer">
                    Watch the Video on YouTube
                  </a>
                </Button>
                <Button asChild variant="outline" className="text-nextkey-purple border-nextkey-purple rounded-lg">
                  <a href="https://www.youtube.com/@NextKeyhousing" target="_blank" rel="noopener noreferrer">
                    Visit Our YouTube Channel
                  </a>
                </Button>
                <Button asChild variant="outline" className="text-nextkey-purple border-nextkey-purple rounded-lg">
                  <a href="/contact">Ask About a Workshop</a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQ />

      {/* Call to Action */}
      <section className="py-16 bg-nextkey-purple text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Heart className="h-16 w-16 text-nextkey-gold mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-6">{siteContent.pages.home.cta.title}</h2>
          <p className="text-xl mb-8">
            {siteContent.pages.home.cta.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/donate"
            >
              <Button size="lg" className="bg-nextkey-gold text-nextkey-purple hover:bg-yellow-500 rounded-xl font-semibold">
                {siteContent.cta.donate}
              </Button>
            </a>
            <a href="/resources">
              <Button
                size="lg"
                className="bg-white text-nextkey-purple hover:bg-gray-100 rounded-xl font-semibold"
              >
                View Resources
              </Button>
            </a>
            <a href="/get-involved">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-nextkey-purple rounded-xl font-semibold"
              >
                {siteContent.cta.volunteer}
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

