import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { BLOG_POSTS } from "@/data/seedData";
import { TRAVEL_GUIDE_ARTICLES } from "@/data/travelGuidesContent";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ArrowLeft, ArrowRight, BookOpen, Calendar, CheckCircle2, Clock, User } from "lucide-react";

interface GuidePageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug);
  if (!post) {
    return {
      title: "Travel Guide Not Found | Chouhan Travels",
    };
  }
  return {
    title: `${post.title} | Chouhan Travels`,
    description: post.excerpt,
  };
}

export default function TravelGuideDetailPage({ params }: GuidePageProps) {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug);
  if (!post) {
    notFound();
  }

  const article = TRAVEL_GUIDE_ARTICLES[post.slug];
  const relatedGuides = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <div className="flex flex-col min-h-screen bg-haveli text-indigo">
      {/* 1. EDITORIAL HERO HEADER */}
      <section className="bg-gradient-to-b from-[#0F1722] via-[#1A2534] to-[#2B1B18] text-marble py-14 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-[#2C3B4E]">
        <div className="max-w-4xl mx-auto space-y-5">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Travel Guides", href: "/planning-guide" },
              { label: post.title },
            ]}
          />

          <div className="flex flex-wrap items-center gap-3">
            <Badge
              variant="gold"
              size="sm"
              className="bg-white/10 text-gold-light border-gold/40 text-xs font-semibold uppercase tracking-wider"
            >
              {post.category}
            </Badge>
            <span className="text-xs text-marble/80 flex items-center gap-1.5 font-sans">
              <Clock className="w-3.5 h-3.5 text-gold" />
              {post.readTimeMinutes} min read
            </span>
            <span className="text-xs text-marble/80 flex items-center gap-1.5 font-sans">
              <Calendar className="w-3.5 h-3.5 text-gold" />
              {post.publishedAt}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif text-marble font-normal tracking-tight leading-tight">
            {post.title}
          </h1>

          <p className="text-sm sm:text-base text-marble/85 font-sans leading-relaxed font-light">
            {post.excerpt}
          </p>

          <div className="pt-2 flex items-center gap-2 text-xs text-marble/80 font-sans border-t border-white/15">
            <User className="w-4 h-4 text-gold shrink-0" />
            <span>
              Written by <strong className="text-marble font-medium">{post.authorName}</strong> &bull; {post.authorRole}
            </span>
          </div>
        </div>
      </section>

      {/* 2. ARTICLE CONTENT */}
      <article className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full space-y-10">
        <Link
          href="/planning-guide"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-terracotta hover:underline font-sans"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to All Travel Guides</span>
        </Link>

        {/* Key Takeaways Box */}
        {article?.keyTakeaways && article.keyTakeaways.length > 0 && (
          <div className="p-6 rounded-palace bg-marble border border-gold/40 shadow-palace-sm space-y-3">
            <div className="flex items-center gap-2 text-indigo">
              <BookOpen className="w-4 h-4 text-gold-dark shrink-0" />
              <h2 className="text-base sm:text-lg font-serif font-semibold">
                Key Takeaways
              </h2>
            </div>
            <ul className="space-y-2">
              {article.keyTakeaways.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-charcoal font-sans leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-sage shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Main Sections */}
        <div className="bg-marble p-6 sm:p-10 rounded-palace border border-jali/70 shadow-palace-sm space-y-8">
          {article?.sections && article.sections.length > 0 ? (
            article.sections.map((section, idx) => (
              <section key={idx} className="space-y-3 pb-6 border-b border-jali/50 last:border-b-0 last:pb-0">
                <h2 className="text-xl sm:text-2xl font-serif text-indigo font-medium">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="text-sm sm:text-base text-charcoal font-sans leading-relaxed">
                    {p}
                  </p>
                ))}
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="space-y-2 pt-2 pl-1">
                    {section.bullets.map((b, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-charcoal font-sans leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold-dark shrink-0 mt-2" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))
          ) : (
            <p className="text-sm sm:text-base text-charcoal font-sans leading-relaxed">
              {post.content}
            </p>
          )}
        </div>

        {/* Related Guides */}
        <div className="space-y-5 pt-4">
          <h2 className="text-2xl font-serif text-indigo">More Practical Travel Guides</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedGuides.map((rel) => (
              <Link
                key={rel.id}
                href={`/planning-guide/${rel.slug}`}
                className="group p-5 rounded-palace bg-marble border border-jali/70 hover:border-gold/60 shadow-palace-sm flex flex-col justify-between gap-3 transition-colors"
              >
                <div className="space-y-2">
                  <span className="text-[10px] uppercase tracking-wider font-semibold text-gold-dark font-sans">
                    {rel.category}
                  </span>
                  <h3 className="text-base font-serif text-indigo group-hover:text-terracotta transition-colors leading-snug">
                    {rel.title}
                  </h3>
                </div>
                <span className="text-xs font-semibold text-terracotta flex items-center gap-1 font-sans">
                  <span>Read Guide</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </article>

      {/* 3. CTA */}
      <section className="bg-indigo text-marble py-14 px-4 sm:px-6 lg:px-8 border-t border-indigo-light mt-auto">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <h2 className="text-2xl sm:text-3xl font-serif text-marble">
            Planning Your Journey Across Rajasthan?
          </h2>
          <p className="text-xs sm:text-sm text-marble/85 font-sans leading-relaxed max-w-xl mx-auto">
            Share your dates and interests, and our team will tailor a private itinerary with realistic pacing and verified heritage stays.
          </p>
          <div className="pt-2">
            <Link href="/bespoke-planner">
              <Button variant="gold" size="lg" className="font-semibold text-indigo">
                Start Planning Your Trip
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
