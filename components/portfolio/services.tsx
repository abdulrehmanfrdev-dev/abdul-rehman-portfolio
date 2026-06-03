import { ShoppingBag, RefreshCw, Code2, Figma, ArrowUpRight } from "lucide-react";

const services = [
  {
    icon: ShoppingBag,
    title: "Shopify Development",
    subtitle: "Figma to Shopify",
    description: "I develop responsive Shopify storefronts from provided Figma designs using Liquid, HTML, CSS, and JavaScript.",
    features: [
      "Figma to Shopify development",
      "Custom theme sections & blocks",
      "Product & collection pages",
      "Responsive layouts",
    ],
  },
  {
    icon: RefreshCw,
    title: "Website Redesign",
    subtitle: "UI Improvements",
    description: "I improve existing website layouts, fix spacing, typography, and enhance mobile responsiveness.",
    features: [
      "Layout improvements",
      "Spacing & typography fixes",
      "Mobile responsiveness",
      "Professional polish",
    ],
  },
  {
    icon: Code2,
    title: "Front-End Development",
    subtitle: "React & Modern Web",
    description: "I build modern React.js websites with responsive layouts, component-based UI, and clean code.",
    features: [
      "React.js applications",
      "Tailwind CSS layouts",
      "Component-based architecture",
      "GitHub & Vercel deployment",
    ],
  },
  {
    icon: Figma,
    title: "UI Design",
    subtitle: "Figma Layouts",
    description: "I create clean, development-ready Figma layouts for websites and landing pages.",
    features: [
      "Website UI design",
      "Landing page design",
      "Dev-ready structure",
      "Modern aesthetics",
    ],
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 md:py-32 relative">
      {/* Subtle background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/5 to-transparent" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center space-y-4 mb-16">
          <p className="text-sm font-medium text-primary tracking-wider uppercase">Services</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">What I Do</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base sm:text-lg">
            I specialize in converting designs into functional, responsive websites with clean code and attention to detail.
          </p>
        </div>

        {/* Service cards grid */}
        <div className="grid md:grid-cols-2 gap-5">
          {services.map(({ icon: Icon, title, subtitle, description, features }, index) => (
            <div
              key={title}
              className="group relative p-6 sm:p-8 rounded-xl bg-card/50 border border-border/50 hover:border-primary/30 hover:bg-card/80 transition-all duration-500"
            >
              {/* Number indicator */}
              <span className="absolute top-6 right-6 text-6xl font-bold text-border/30 group-hover:text-primary/10 transition-colors duration-500">
                {String(index + 1).padStart(2, '0')}
              </span>
              
              {/* Icon */}
              <div className="relative w-12 h-12 rounded-lg bg-secondary/50 border border-border/50 flex items-center justify-center mb-6 group-hover:border-primary/30 group-hover:bg-primary/10 transition-all duration-300">
                <Icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
              </div>
              
              {/* Content */}
              <div className="relative space-y-4">
                <div>
                  <h3 className="text-xl font-semibold group-hover:text-primary transition-colors duration-300">{title}</h3>
                  <p className="text-sm text-muted-foreground">{subtitle}</p>
                </div>
                
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {description}
                </p>
                
                <ul className="space-y-2 pt-2">
                  {features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm text-muted-foreground">
                      <ArrowUpRight className="w-3 h-3 text-primary/60" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
