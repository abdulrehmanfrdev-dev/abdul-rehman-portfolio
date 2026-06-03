import { Check } from "lucide-react";

const ethics = [
  "I represent my work honestly",
  "I respect provided Figma designs and client ownership",
  "I keep client work confidential",
  "I write clean and maintainable code",
  "I test responsive layouts before delivery",
  "I communicate clearly with clients and teams",
  "I avoid false claims about project results",
];

export function Ethics() {
  return (
    <section className="py-24 md:py-32 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/10 via-secondary/5 to-transparent" />
      
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center space-y-4 mb-12">
          <p className="text-sm font-medium text-primary tracking-wider uppercase">Values</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">Professional Ethics</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Principles that guide my work and client relationships.
          </p>
        </div>

        {/* Ethics list */}
        <div className="p-8 rounded-2xl bg-card/30 border border-border/50">
          <ul className="space-y-4">
            {ethics.map((item, index) => (
              <li 
                key={item} 
                className="flex items-start gap-4 group"
              >
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mt-0.5">
                  <Check className="w-3.5 h-3.5 text-primary" />
                </span>
                <span className="text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
