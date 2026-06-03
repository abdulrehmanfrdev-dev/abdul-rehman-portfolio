import { Github, ExternalLink, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const reactProjects = [
  {
    title: "Chai React",
    github: "https://github.com/rehman-0307748/Chai_React",
    description:
      "React practice project collection covering components, props, state, React Router, Context API, Redux, localStorage todo apps, password generator, currency converter, and Tailwind UI practice.",
    tech: ["React.js", "Tailwind CSS", "Redux", "React Router"],
    color: "from-amber-500/10 to-orange-500/5",
    initial: "CR",
  },
  {
    title: "Play With Text",
    github: "https://github.com/rehman-0307748/play-with-text",
    description:
      "React text utility app created to practice component structure, state handling, user input handling, and interactive front-end features.",
    tech: ["React.js", "JavaScript", "CSS"],
    color: "from-cyan-500/10 to-blue-500/5",
    initial: "PT",
  },
];

export function ReactProjects() {
  return (
    <section className="py-24 md:py-32 relative">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center space-y-4 mb-16">
          <p className="text-sm font-medium text-primary tracking-wider uppercase">Code Projects</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">React / Front-End Projects</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base sm:text-lg">
            Personal projects showcasing my React.js and modern front-end development skills.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {reactProjects.map((project) => (
            <div
              key={project.title}
              className="group relative rounded-xl bg-card/30 border border-border/50 hover:border-primary/30 overflow-hidden transition-all duration-500"
            >
              {/* Preview area */}
              <div className={`aspect-[2/1] bg-gradient-to-br ${project.color} flex items-center justify-center p-6 relative`}>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(56,189,248,0.05),transparent_70%)]" />
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-500">
                  <span className="text-2xl font-bold gradient-text">{project.initial}</span>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-semibold group-hover:text-primary transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">Personal Project</p>
                  </div>
                  <Button 
                    asChild 
                    variant="outline" 
                    size="sm"
                    className="shrink-0 gap-2 border-border/50 hover:border-primary/50 hover:bg-primary/10 transition-all duration-300"
                  >
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <Github className="w-4 h-4" />
                      Code
                    </a>
                  </Button>
                </div>
                
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {project.description}
                </p>
                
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
              </div>
            </div>
          ))}
        </div>

        {/* GitHub Profile Link */}
        <div className="mt-12 text-center">
          <Button 
            asChild 
            variant="outline" 
            size="lg" 
            className="gap-2 border-border/50 hover:border-primary/50 hover:bg-primary/10 transition-all duration-300"
          >
            <a
              href="https://github.com/rehman-0307748?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="w-5 h-5" />
              View All Repositories
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
