import { FileCode, Layers, Code, Monitor, Sparkles, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: FileCode,
    number: "01",
    title: "Figma Review",
    description: "Receive design files and analyze requirements, structure, and components",
  },
  {
    icon: Layers,
    number: "02",
    title: "Theme Setup",
    description: "Set up Shopify theme architecture and organize section schema",
  },
  {
    icon: Code,
    number: "03",
    title: "Liquid Development",
    description: "Build custom sections with dynamic content using Liquid templating",
  },
  {
    icon: Monitor,
    number: "04",
    title: "Responsive CSS",
    description: "Implement pixel-perfect responsive layouts for all device sizes",
  },
  {
    icon: Sparkles,
    number: "05",
    title: "JavaScript",
    description: "Add interactive elements, animations, and functionality",
  },
  {
    icon: CheckCircle,
    number: "06",
    title: "Testing & Delivery",
    description: "Cross-browser testing, quality assurance, and final handoff",
  },
];

export function DevelopmentProcess() {
  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/10 via-secondary/5 to-transparent" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center space-y-4 mb-16">
          <p className="text-sm font-medium text-primary tracking-wider uppercase">Workflow</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">Development Process</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base sm:text-lg">
            My structured approach to converting designs into fully functional Shopify stores.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Desktop Timeline Line */}
          <div className="hidden lg:block absolute top-[72px] left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
          
          {/* Steps Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-6">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={step.number} className="relative group">
                  {/* Desktop connector dot */}
                  <div className="hidden lg:flex absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-background border-2 border-border group-hover:border-primary items-center justify-center transition-colors duration-300">
                    <div className="w-2 h-2 rounded-full bg-primary/50 group-hover:bg-primary transition-colors duration-300" />
                  </div>
                  
                  {/* Card */}
                  <div className="h-full p-5 lg:pt-10 rounded-xl bg-card/30 border border-border/50 group-hover:border-primary/30 group-hover:bg-card/50 transition-all duration-300">
                    {/* Icon */}
                    <div className="w-10 h-10 rounded-lg bg-secondary/50 border border-border/50 flex items-center justify-center mb-4 group-hover:border-primary/30 group-hover:bg-primary/10 transition-all duration-300">
                      <Icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
                    </div>
                    
                    {/* Number */}
                    <span className="text-xs font-mono text-primary/60 group-hover:text-primary transition-colors duration-300">
                      Step {step.number}
                    </span>
                    
                    {/* Title */}
                    <h3 className="text-base font-semibold mt-1 mb-2 group-hover:text-primary transition-colors duration-300">
                      {step.title}
                    </h3>
                    
                    {/* Description */}
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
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
