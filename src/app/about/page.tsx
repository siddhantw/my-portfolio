import type { Metadata } from "next";
import SEO from "@/components/seo";
import AboutContent from "./AboutContent";

export const metadata: Metadata = {
  title: "About | Siddhant Wadhwani",
  description: "Engineering Manager - SDET with ~11 years in quality engineering, global speaker, mentor, and BrowserStack Champion based in Mumbai.",
  openGraph: {
    title: "About Siddhant Wadhwani",
    description: "Engineering Manager - SDET, global tech speaker & quality engineering leader.",
    url: "https://siddhantwadhwani.com/about",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Siddhant Wadhwani - About" }]
  },
  alternates: { canonical: "https://siddhantwadhwani.com/about" }
};

export default function About() {
  const achievements = [
    {
      icon: "trophy" as const,
      title: "Sherlock Holmes Award",
      description: "For exceptional problem-solving and detective skills in quality assurance"
    },
    {
      icon: "award" as const,
      title: "Einstein Award",
      description: "Recognizing innovative thinking and technical excellence"
    },
    {
      icon: "trophy" as const,
      title: "Rockstar Award",
      description: "Outstanding performance and leadership in engineering"
    },
    {
      icon: "globe" as const,
      title: "BrowserStack Champion",
      description: "Community leader and advocate for cross-browser testing"
    }
  ];
  const workExperience = [
    {
      period: "2019-26",
      role: "Engineering Manager - SDET",
      company: "Newfold Digital",
      description: "Leading quality engineering initiatives, managing cross-functional teams, and driving automation excellence across the organization."
    },
    {
      period: "2016-19",
      role: "Sr. Module Lead SDET & PM",
      company: "Endurance International Group",
      description: "Led SDET teams and project management for critical web presence solutions, maintaining 95%+ automation coverage."
    },
    {
      period: "2015-16",
      role: "Software Development Engineer",
      company: "SoGoSurvey Pvt. Ltd.",
      description: "Developed and tested experience management platform features, focusing on advanced customizations and analytics."
    }
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Siddhant Wadhwani",
    jobTitle: "Engineering Manager - SDET",
    url: "https://siddhantwadhwani.com/about",
    image: "https://siddhantwadhwani.com/profile-photo.jpg",
    sameAs: [
      "https://linkedin.com/in/siddhantwadhwani",
      "https://twitter.com/siddhantwadhwani",
      "https://youtube.com/@siddhantwadhwani",
      "https://github.com/siddhantwadhwani"
    ],
    award: achievements.map(a => a.title),
    worksFor: { "@type": "Organization", name: "Newfold Digital" },
    address: { "@type": "PostalAddress", addressLocality: "Mumbai", addressRegion: "Maharashtra", addressCountry: "IN" }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <SEO jsonLd={jsonLd} />
      <AboutContent achievements={achievements} workExperience={workExperience} />
    </div>
  );
}