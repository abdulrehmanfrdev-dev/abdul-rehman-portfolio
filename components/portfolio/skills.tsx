const skillGroups = [
  {
    title: "Shopify",
    skills: ["Liquid", "Theme Editor", "Section Schema", "Blocks", "Theme Customization"],
  },
  {
    title: "Front-End",
    skills: ["HTML", "CSS", "JavaScript", "React.js"],
  },
  {
    title: "Styling",
    skills: ["Tailwind CSS", "Bootstrap", "Flexbox", "CSS Grid"],
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "VS Code", "Vercel", "Figma"],
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32 relative">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center space-y-4 mb-16">
          <p className="text-sm font-medium text-primary tracking-wider uppercase">Expertise</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">Skills & Tools</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base sm:text-lg">
            Technologies and tools I use to build responsive, clean, and professional websites.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {skillGroups.map((group, index) => (
            <div
              key={group.title}
              className="group relative p-6 rounded-xl bg-card/30 border border-border/50 hover:border-primary/30 hover:bg-card/50 transition-all duration-300"
            >
              {/* Background number */}
              <span className="absolute top-4 right-4 text-5xl font-bold text-border/20 group-hover:text-primary/10 transition-colors duration-500">
                {String(index + 1).padStart(2, '0')}
              </span>
              
              <div className="relative">
                <h3 className="text-lg font-semibold mb-4 text-primary">{group.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span 
                      key={skill} 
                      className="px-3 py-1.5 text-sm bg-secondary/50 text-muted-foreground border border-border/50 rounded-lg hover:border-primary/30 hover:text-foreground transition-all duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
