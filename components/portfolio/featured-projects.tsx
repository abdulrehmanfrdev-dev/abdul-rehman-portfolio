import Link from "next/link";
import Image from "next/image";
import { ExternalLink, ArrowUpRight, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const featuredProjects = [
  {
    title: "ART DISCOUNT",
    slug: "art-discount",
    link: "https://artdiscount.co.uk/",
    role: "Shopify Front-End Developer",
    type: "Shopify eCommerce Store",
    description:
      "Developed the Shopify store from provided Figma designs using Liquid, HTML, CSS, and JavaScript. Focused on homepage structure, navigation, product/category sections, spacing, typography, and responsive layout.",
    tech: ["Shopify", "Liquid", "HTML", "CSS", "JavaScript"],
    color: "from-red-500/10 to-yellow-500/5",
    desktopImage: "/images/projects/art-discount-desktop.png",
    mobileImage: "/images/projects/art-discount-mobile.png",
  },
  {
    title: "DIVCHI",
    slug: "divchi",
    link: "https://www.divchi.co.uk/",
    role: "Shopify Front-End Developer",
    type: "Multi-category Shopify Store",
    description:
      "Developed the Shopify store from provided Figma designs using Liquid, HTML, CSS, and JavaScript. Worked on homepage sections, popular categories, product cards, bestsellers, responsive structure, and storefront UI implementation.",
    tech: ["Shopify", "Liquid", "HTML", "CSS", "JavaScript"],
    color: "from-rose-500/10 to-pink-500/5",
    desktopImage: "/images/projects/divchi-desktop.png",
    mobileImage: "/images/projects/divchi-mobile.png",
  },
  {
    title: "My Travel Passport",
    slug: "my-travel-passport",
    link: "https://mytravelpassport.eu/en",
    role: "Shopify Front-End Developer",
    type: "Product-focused Shopify Store",
    description:
      "Developed the Shopify store from provided Figma designs using Liquid, HTML, CSS, and JavaScript. Focused on product storytelling, product cards, CTA sections, responsive design, mobile layout, and clean eCommerce implementation.",
    tech: ["Shopify", "Liquid", "HTML", "CSS", "JavaScript"],
    color: "from-purple-500/10 to-violet-500/5",
    desktopImage: "/images/projects/travel-passport-desktop.png",
    mobileImage: "/images/projects/travel-passport-mobile.png",
  },
];

const moreProjects = [
  { 
    title: "VEZORLA", 
    link: "https://www.vezorla.com/", 
    tech: ["Shopify", "Liquid", "CSS"],
    image: "/images/projects/vezorla-desktop.png",
  },
  { 
    title: "SCAFF SHOP", 
    link: "https://thescaffshop.com/", 
    tech: ["Shopify", "Liquid", "CSS"],
    image: "/images/projects/scaff-shop-desktop.png",
  },
  { 
    title: "SheShe Boutique", 
    slug: "sheshe-boutique", 
    link: "https://sheshemontrose.com/", 
    tech: ["Shopify", "Liquid", "CSS"],
    image: "/images/projects/sheshe-desktop.png",
  },
  {
    title: "Faraway Finds",
    slug: "faraway-finds",
    link: "https://faraway-finds.myshopify.com/?preview_theme_id=194628878713",
    tech: ["Shopify", "Liquid", "CSS"],
  },
  {
    title: "Bidet Toilets",
    slug: "bidet-toilets",
    link: "https://bidet-toilets.myshopify.com/?preview_theme_id=181784641915",
    tech: ["Shopify", "Liquid", "CSS"],
  },
];

export function FeaturedProjects() {
  return (
    <section id="projects" className="py-24 md:py-32 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/10 via-secondary/5 to-transparent" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center space-y-4 mb-16">
          <p className="text-sm font-medium text-primary tracking-wider uppercase">Portfolio</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">Featured Shopify Projects</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base sm:text-lg">
            Real client projects where I developed Shopify stores from provided Figma designs.
          </p>
        </div>

        {/* Featured Projects Grid */}
        <div className="space-y-8">
          {featuredProjects.map((project, index) => (
            <div
              key={project.title}
              className="group relative rounded-2xl bg-card/50 border border-border/50 hover:border-primary/30 overflow-hidden transition-all duration-500 hover:shadow-xl hover:shadow-primary/5"
            >
              <div className={`grid lg:grid-cols-2 ${index % 2 === 1 ? '' : ''}`}>
                {/* Preview Image Area with Desktop & Mobile */}
                <div className={`relative min-h-[400px] lg:min-h-[500px] bg-gradient-to-br ${project.color} overflow-hidden ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  {/* Decorative grid */}
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px]" />
                  
                  {/* Desktop mockup */}
                  <div className="absolute top-8 left-1/2 -translate-x-1/2 lg:left-8 lg:translate-x-0 w-[85%] max-w-[500px] transform group-hover:scale-[1.02] group-hover:-translate-y-1 transition-all duration-500">
                    <div className="bg-card rounded-lg border border-border/50 overflow-hidden shadow-2xl shadow-black/20">
                      <div className="flex items-center gap-1.5 px-3 py-2 bg-secondary/70 border-b border-border/50">
                        <div className="flex gap-1.5">
                          <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
                          <div className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
                        </div>
                        <div className="flex-1 mx-3">
                          <div className="bg-background/60 rounded px-3 py-1 text-xs text-muted-foreground text-center truncate">
                            {project.link.replace('https://', '').replace('www.', '').split('/')[0]}
                          </div>
                        </div>
                      </div>
                      <div className="relative aspect-[16/10] bg-muted overflow-hidden">
                        <Image
                          src={project.desktopImage}
                          alt={`${project.title} desktop screenshot`}
                          fill
                          className="object-cover object-top"
                          sizes="(max-width: 768px) 90vw, 500px"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Mobile mockup */}
                  <div className="absolute bottom-4 right-4 lg:right-8 w-24 sm:w-28 transform group-hover:scale-[1.05] group-hover:translate-y-[-4px] transition-all duration-500 delay-75">
                    <div className="bg-card rounded-2xl border border-border/50 overflow-hidden shadow-xl shadow-black/20">
                      <div className="h-2 bg-secondary/70 flex justify-center items-end pb-0.5">
                        <div className="w-10 h-1 bg-border/60 rounded-full" />
                      </div>
                      <div className="relative aspect-[9/16] bg-muted overflow-hidden">
                        <Image
                          src={project.mobileImage}
                          alt={`${project.title} mobile screenshot`}
                          fill
                          className="object-cover object-top"
                          sizes="112px"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className={`p-6 sm:p-8 lg:p-10 flex flex-col justify-center ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="space-y-5">
                    {/* Header */}
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-1">
                        <h3 className="text-2xl sm:text-3xl font-bold group-hover:text-primary transition-colors duration-300">
                          {project.title}
                        </h3>
                        <p className="text-sm text-primary font-medium">{project.role}</p>
                        <p className="text-sm text-muted-foreground">{project.type}</p>
                      </div>
                      <Button 
                        asChild 
                        variant="outline" 
                        size="sm"
                        className="shrink-0 gap-2 border-border/50 hover:border-primary/50 hover:bg-primary/10 transition-all duration-300"
                      >
                        <a href={project.link} target="_blank" rel="noopener noreferrer">
                          Live Site
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </Button>
                    </div>

                    {/* Description */}
                    <p className="text-muted-foreground leading-relaxed">
                      {project.description}
                    </p>

                    {/* Tech stack */}
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <Badge 
                          key={t} 
                          variant="secondary" 
                          className="bg-secondary/50 text-muted-foreground border border-border/50 hover:border-primary/30 transition-colors"
                        >
                          {t}
                        </Badge>
                      ))}
                    </div>

                    {/* Case Study Link */}
                    <div className="pt-2">
                      <Link 
                        href={`/case-study/${project.slug}`}
                        className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline group/link"
                      >
                        View Case Study
                        <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* More Projects */}
        <div className="mt-20">
          <div className="text-center space-y-4 mb-10">
            <h3 className="text-2xl sm:text-3xl font-bold">More Shopify Work</h3>
            <p className="text-muted-foreground">Additional projects where I developed stores from provided designs.</p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {moreProjects.map((project) => {
              const hasSlug = 'slug' in project && project.slug;
              const hasImage = 'image' in project && project.image;
              return (
                <div
                  key={project.title}
                  className="group relative rounded-xl bg-card/50 border border-border/50 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 overflow-hidden transition-all duration-300"
                >
                  {/* Project Screenshot */}
                  {hasImage && (
                    <div className="relative aspect-[16/10] bg-muted overflow-hidden">
                      <Image
                        src={project.image}
                        alt={`${project.title} screenshot`}
                        fill
                        className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                  )}
                  
                  {/* Content */}
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <h4 className="font-semibold group-hover:text-primary transition-colors duration-300">
                        {project.title}
                      </h4>
                      <a 
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.tech.map((t) => (
                        <span key={t} className="text-xs text-muted-foreground bg-secondary/50 px-2 py-0.5 rounded">
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-3">
                      <a 
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                      >
                        Live Site
                      </a>
                      {hasSlug && (
                        <>
                          <span className="text-border">|</span>
                          <Link 
                            href={`/case-study/${project.slug}`}
                            className="text-xs text-primary hover:underline"
                          >
                            Case Study
                          </Link>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
