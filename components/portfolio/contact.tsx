import { Mail, Linkedin, Github, MapPin, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-secondary/10 via-transparent to-transparent" />
      
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-8">
          {/* Section label */}
          <p className="text-sm font-medium text-primary tracking-wider uppercase">Get in Touch</p>
          
          {/* Main heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance">
            Have a Figma design or Shopify store that needs development?
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Let&apos;s build a clean, responsive, and professional website together.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <Button 
              asChild 
              size="lg" 
              className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all duration-300"
            >
              <a href="mailto:abdulrehman.frdev@gmail.com">
                <Mail className="w-5 h-5" />
                Email Me
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </Button>
            <Button 
              asChild 
              variant="outline" 
              size="lg" 
              className="gap-2 border-border/50 hover:border-primary/50 hover:bg-primary/10 transition-all duration-300"
            >
              <a
                href="https://linkedin.com/in/abdulrehmanpasha48"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin className="w-5 h-5" />
                LinkedIn
              </a>
            </Button>
          </div>

          {/* Contact info */}
          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-6 sm:gap-8 pt-8">
            <a
              href="mailto:abdulrehman.frdev@gmail.com"
              className="flex items-center justify-center gap-2 text-muted-foreground hover:text-primary transition-colors duration-300"
            >
              <Mail className="w-4 h-4" />
              <span className="text-sm">abdulrehman.frdev@gmail.com</span>
            </a>
            <a
              href="https://github.com/rehman-0307748"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 text-muted-foreground hover:text-primary transition-colors duration-300"
            >
              <Github className="w-4 h-4" />
              <span className="text-sm">GitHub</span>
            </a>
            <span className="flex items-center justify-center gap-2 text-muted-foreground">
              <MapPin className="w-4 h-4" />
              <span className="text-sm">Lahore, Pakistan</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
