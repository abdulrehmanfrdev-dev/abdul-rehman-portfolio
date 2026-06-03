"use client";

import Image from "next/image";
import { ArrowRight, Github, Linkedin, Mail, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

const badges = [
  "Shopify Developer",
  "Figma to Shopify",
  "React.js",
  "Front-End Developer",
];

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Premium gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-secondary/30" />
      
      {/* Subtle grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />
      
      {/* Glow effects */}
      <div className="absolute top-1/4 -right-32 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-glow" />
      <div className="absolute bottom-1/4 -left-32 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-glow delay-500" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 pt-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Status badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border/50 text-sm text-muted-foreground animate-fade-up">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Available for freelance work
            </div>

            {/* Main heading */}
            <div className="space-y-4 animate-fade-up delay-100">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight">
                <span className="text-muted-foreground font-normal">Hi, I&apos;m</span>
                <br />
                <span className="gradient-text">Abdul Rehman</span>
              </h1>
              
              <p className="text-xl sm:text-2xl text-foreground/90 font-medium">
                Shopify & Front-End Developer
              </p>
            </div>

            {/* Description */}
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl animate-fade-up delay-200">
              I develop responsive Shopify stores from Figma designs using Liquid, HTML, CSS, and JavaScript. I also build modern front-end projects with React.js, Tailwind CSS, and deploy via Vercel.
            </p>

            {/* Tech badges */}
            <div className="flex flex-wrap gap-2 animate-fade-up delay-300">
              {badges.map((badge) => (
                <span
                  key={badge}
                  className="px-3 py-1.5 text-xs font-medium rounded-md bg-secondary/80 text-muted-foreground border border-border/50 hover:border-primary/30 hover:text-foreground transition-colors"
                >
                  {badge}
                </span>
              ))}
            </div>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-4 pt-2 animate-fade-up delay-400">
              <Button 
                asChild 
                size="lg" 
                className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all duration-300"
              >
                <a href="#projects">
                  View Projects
                  <ArrowRight className="w-4 h-4" />
                </a>
              </Button>
              <Button 
                asChild 
                variant="outline" 
                size="lg"
                className="border-border/50 hover:border-primary/50 hover:bg-secondary/50 transition-all duration-300"
              >
                <a href="#contact">Contact Me</a>
              </Button>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-3 pt-4 animate-fade-up delay-500">
              <span className="text-sm text-muted-foreground">Find me on</span>
              <div className="flex items-center gap-2">
                <a
                  href="https://github.com/rehman-0307748"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg bg-secondary/50 border border-border/50 hover:border-primary/50 hover:bg-secondary transition-all duration-300"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href="https://linkedin.com/in/abdulrehmanpasha48"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg bg-secondary/50 border border-border/50 hover:border-primary/50 hover:bg-secondary transition-all duration-300"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="mailto:abdulrehman.frdev@gmail.com"
                  className="p-2.5 rounded-lg bg-secondary/50 border border-border/50 hover:border-primary/50 hover:bg-secondary transition-all duration-300"
                  aria-label="Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Content - Professional Photo & Project Mockups */}
          <div className="relative hidden lg:block animate-fade-in delay-300">
            <div className="relative">
              {/* Professional Photo */}
              <div className="relative w-80 h-80 mx-auto">
                {/* Glow behind photo */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-primary/10 rounded-full blur-2xl transform scale-110" />
                
                {/* Photo container */}
                <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-primary/20 shadow-2xl shadow-black/30">
                  <Image
                    src="/images/abdul-rehman.png"
                    alt="Abdul Rehman - Shopify & Front-End Developer"
                    fill
                    className="object-cover object-top"
                    priority
                  />
                </div>
                
                {/* Decorative ring */}
                <div className="absolute -inset-4 border-2 border-dashed border-primary/20 rounded-full animate-spin-slow" />
              </div>

              {/* Floating Project Cards */}
              {/* Left Card */}
              <div className="absolute top-8 -left-8 bg-card/90 backdrop-blur-sm rounded-xl border border-border/50 overflow-hidden shadow-xl transform -rotate-6 hover:rotate-0 transition-transform duration-500 w-36">
                <div className="flex items-center gap-1 px-2 py-1.5 bg-secondary/50 border-b border-border/50">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-500/60" />
                  <div className="w-1.5 h-1.5 rounded-full bg-yellow-500/60" />
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500/60" />
                </div>
                <div className="p-3 bg-gradient-to-br from-sky-500/10 to-blue-500/5">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded bg-primary/20 flex items-center justify-center">
                      <span className="text-[10px] font-bold text-primary">AD</span>
                    </div>
                    <div>
                      <p className="text-[10px] font-medium">ART DISCOUNT</p>
                      <p className="text-[8px] text-muted-foreground">Shopify Store</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Card */}
              <div className="absolute top-12 -right-4 bg-card/90 backdrop-blur-sm rounded-xl border border-border/50 overflow-hidden shadow-xl transform rotate-6 hover:rotate-0 transition-transform duration-500 w-36">
                <div className="flex items-center gap-1 px-2 py-1.5 bg-secondary/50 border-b border-border/50">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-500/60" />
                  <div className="w-1.5 h-1.5 rounded-full bg-yellow-500/60" />
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500/60" />
                </div>
                <div className="p-3 bg-gradient-to-br from-violet-500/10 to-purple-500/5">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded bg-primary/20 flex items-center justify-center">
                      <span className="text-[10px] font-bold text-primary">DV</span>
                    </div>
                    <div>
                      <p className="text-[10px] font-medium">DIVCHI</p>
                      <p className="text-[8px] text-muted-foreground">Shopify Store</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Stats Card */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-card/90 backdrop-blur-sm border border-border/50 px-6 py-3 rounded-xl shadow-lg">
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <p className="text-xl font-bold gradient-text">8+</p>
                    <p className="text-[10px] text-muted-foreground">Projects</p>
                  </div>
                  <div className="w-px h-8 bg-border/50" />
                  <div className="text-center">
                    <p className="text-xl font-bold gradient-text">2+</p>
                    <p className="text-[10px] text-muted-foreground">Years Exp</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <a href="#services" className="flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <span className="text-xs">Scroll</span>
            <ChevronDown className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
