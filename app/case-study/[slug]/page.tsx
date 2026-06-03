import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ExternalLink, CheckCircle2 } from "lucide-react";
import { getCaseStudy, getAllCaseStudySlugs } from "@/lib/case-studies";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export async function generateStaticParams() {
  return getAllCaseStudySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const caseStudy = getCaseStudy(slug);
  
  if (!caseStudy) {
    return { title: "Case Study Not Found" };
  }

  return {
    title: `${caseStudy.title} | Case Study | Abdul Rehman`,
    description: caseStudy.overview,
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const caseStudy = getCaseStudy(slug);

  if (!caseStudy) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className={`relative py-16 md:py-24 overflow-hidden`}>
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/30 via-secondary/10 to-background" />
        <div className={`absolute inset-0 bg-gradient-to-br ${caseStudy.color} opacity-50`} />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px]" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back button */}
          <Link 
            href="/#projects" 
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Projects
          </Link>

          <div className="grid lg:grid-cols-[1fr,400px] gap-12 items-start">
            {/* Left: Project Info */}
            <div className="space-y-6">
              <div className="space-y-2">
                <p className="text-sm font-medium text-primary tracking-wider uppercase">{caseStudy.type}</p>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">{caseStudy.title}</h1>
              </div>

              <p className="text-lg text-muted-foreground">{caseStudy.role}</p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2">
                {caseStudy.tech.map((t) => (
                  <Badge 
                    key={t} 
                    variant="secondary" 
                    className="bg-background/50 backdrop-blur-sm border border-border/50"
                  >
                    {t}
                  </Badge>
                ))}
              </div>

              <Button asChild size="lg" className="gap-2">
                <a href={caseStudy.liveUrl} target="_blank" rel="noopener noreferrer">
                  View Live Website
                  <ExternalLink className="w-4 h-4" />
                </a>
              </Button>
            </div>

            {/* Right: Hero Screenshot Placeholder */}
            <div className="relative">
              <div className="bg-card rounded-2xl border border-border/50 overflow-hidden shadow-2xl">
                <div className="flex items-center gap-1.5 px-4 py-3 bg-secondary/50 border-b border-border/50">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/60" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                    <div className="w-3 h-3 rounded-full bg-green-500/60" />
                  </div>
                  <div className="flex-1 mx-4">
                    <div className="bg-background/50 rounded-md px-3 py-1 text-xs text-muted-foreground text-center truncate">
                      {caseStudy.liveUrl.replace('https://', '').replace('www.', '').split('/')[0]}
                    </div>
                  </div>
                </div>
                <div className="aspect-[4/3] bg-gradient-to-br from-muted/20 to-secondary/10 flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20 flex items-center justify-center">
                      <span className="text-2xl font-bold gradient-text">{caseStudy.initial}</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium">{caseStudy.title}</p>
                      <p className="text-xs text-muted-foreground">Desktop Screenshot</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section with Sticky Sidebar */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[1fr,320px] gap-12 lg:gap-16">
            {/* Main Content */}
            <div className="space-y-16">
              {/* Overview */}
              <div className="space-y-4">
                <h2 className="text-2xl font-bold">Project Overview</h2>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  {caseStudy.overview}
                </p>
              </div>

              {/* My Role */}
              <div className="space-y-4">
                <h2 className="text-2xl font-bold">My Role</h2>
                <div className="p-6 rounded-xl bg-card/30 border border-border/50">
                  <p className="text-muted-foreground leading-relaxed">
                    {caseStudy.myRole}
                  </p>
                </div>
              </div>

              {/* Scope of Work */}
              <div className="space-y-6">
                <h2 className="text-2xl font-bold">Scope of Work</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {caseStudy.scopeOfWork.map((item, index) => (
                    <div 
                      key={index}
                      className="flex items-start gap-3 p-4 rounded-lg bg-card/20 border border-border/30"
                    >
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-sm text-muted-foreground">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Development Process */}
              <div className="space-y-6">
                <h2 className="text-2xl font-bold">Development Process</h2>
                <div className="relative">
                  {/* Timeline line */}
                  <div className="absolute left-[11px] top-6 bottom-6 w-0.5 bg-gradient-to-b from-primary via-primary/50 to-primary/20" />
                  
                  <div className="space-y-0">
                    {caseStudy.process.map((step, index) => (
                      <div key={index} className="relative flex items-start gap-6 pb-8 last:pb-0">
                        {/* Timeline dot */}
                        <div className="relative z-10 w-6 h-6 rounded-full bg-background border-2 border-primary flex items-center justify-center shrink-0">
                          <span className="text-[10px] font-bold text-primary">{index + 1}</span>
                        </div>
                        
                        {/* Content */}
                        <div className="flex-1 pt-0.5">
                          <p className="font-medium">{step}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Screenshots Section */}
              <div className="space-y-6">
                <h2 className="text-2xl font-bold">Project Screenshots</h2>
                <div className="grid gap-6">
                  {/* Desktop Screenshots */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <ScreenshotPlaceholder label="Desktop Homepage" aspect="video" />
                    <ScreenshotPlaceholder label="Product Page" aspect="video" />
                  </div>
                  
                  {/* Mobile Screenshots */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <ScreenshotPlaceholder label="Mobile Home" aspect="mobile" />
                    <ScreenshotPlaceholder label="Mobile Menu" aspect="mobile" />
                    <ScreenshotPlaceholder label="Mobile Product" aspect="mobile" />
                    <ScreenshotPlaceholder label="Mobile Cart" aspect="mobile" />
                  </div>

                  {/* Additional Screenshots */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <ScreenshotPlaceholder label="Collection Page" aspect="video" />
                    <ScreenshotPlaceholder label="Custom Section" aspect="video" />
                  </div>
                </div>
              </div>

              {/* Result */}
              <div className="space-y-4">
                <h2 className="text-2xl font-bold">Result</h2>
                <div className="p-6 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20">
                  <p className="text-muted-foreground leading-relaxed">
                    {caseStudy.result}
                  </p>
                </div>
              </div>
            </div>

            {/* Sticky Sidebar */}
            <div className="hidden lg:block">
              <div className="sticky top-24 space-y-6">
                {/* Project Details Card */}
                <div className="p-6 rounded-xl bg-card/30 border border-border/50 space-y-5">
                  <h3 className="font-semibold text-lg">Project Details</h3>
                  
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground uppercase tracking-wider">Project</p>
                      <p className="font-medium">{caseStudy.title}</p>
                    </div>
                    
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground uppercase tracking-wider">Type</p>
                      <p className="font-medium">{caseStudy.type}</p>
                    </div>
                    
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground uppercase tracking-wider">Role</p>
                      <p className="font-medium">{caseStudy.role}</p>
                    </div>
                    
                    <div className="space-y-2">
                      <p className="text-xs text-muted-foreground uppercase tracking-wider">Tech Stack</p>
                      <div className="flex flex-wrap gap-1.5">
                        {caseStudy.tech.map((t) => (
                          <span 
                            key={t} 
                            className="text-xs bg-secondary/50 px-2 py-1 rounded border border-border/50"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-2">
                    <Button asChild className="w-full gap-2">
                      <a href={caseStudy.liveUrl} target="_blank" rel="noopener noreferrer">
                        View Live Site
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </Button>
                  </div>
                </div>

                {/* Navigation */}
                <div className="p-6 rounded-xl bg-card/30 border border-border/50 space-y-4">
                  <h3 className="font-semibold">Quick Navigation</h3>
                  <nav className="space-y-2">
                    {["Overview", "My Role", "Scope of Work", "Development Process", "Screenshots", "Result"].map((item) => (
                      <a 
                        key={item}
                        href={`#${item.toLowerCase().replace(/ /g, '-')}`}
                        className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {item}
                      </a>
                    ))}
                  </nav>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 border-t border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold">Interested in Working Together?</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            I&apos;m available for Shopify development, front-end projects, and Figma to code work.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/#contact">Get in Touch</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/#projects">View More Projects</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}

function ScreenshotPlaceholder({ label, aspect }: { label: string; aspect: "video" | "mobile" }) {
  return (
    <div 
      className={`rounded-xl bg-card/30 border border-border/50 overflow-hidden ${
        aspect === "mobile" ? "aspect-[9/16]" : "aspect-video"
      }`}
    >
      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-muted/10 to-secondary/5">
        <div className="text-center space-y-2 p-4">
          <div className="w-10 h-10 mx-auto rounded-lg bg-secondary/30 flex items-center justify-center">
            <svg className="w-5 h-5 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <p className="text-xs text-muted-foreground">{label}</p>
        </div>
      </div>
    </div>
  );
}
