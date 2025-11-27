import { Code2, Github, Linkedin, Twitter, Mail } from "lucide-react";
import { personalInfo } from "@/lib/data";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t border-border/50 py-12">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-primary/10 text-primary">
              <Code2 className="w-6 h-6" />
            </div>
            <span className="text-xl font-display font-bold">{personalInfo.name}</span>
          </div>

          <div className="flex items-center gap-4">
           {/* <a href="#" className="p-2 rounded-full bg-secondary/50 text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all">
              <Github className="w-5 h-5" />
            </a>*/}
            <a href="https://www.linkedin.com/in/anas-younus-a078b2138/" className="p-2 rounded-full bg-secondary/50 text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all">
              <Linkedin className="w-5 h-5" />
            </a>
           {/*  <a href="#" className="p-2 rounded-full bg-secondary/50 text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all">
              <Twitter className="w-5 h-5" />
            </a>*/}
            <a href={`mailto:${personalInfo.email}`} className="p-2 rounded-full bg-secondary/50 text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all">
              <Mail className="w-5 h-5" />
            </a>
          </div>

          <div className="text-sm text-muted-foreground">
            &copy; {currentYear} {personalInfo.name}. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
