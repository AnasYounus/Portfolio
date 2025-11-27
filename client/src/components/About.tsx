import { motion } from "framer-motion";
import { personalInfo } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";


export default function About() {
  const philosophyPoints = [
    "Clean, maintainable code architecture",
    "User-centric design approach",
    "Scalable and secure solutions",
    "Continuous learning and adaptation"
  ];

  return (
    <section id="about" className="section-padding bg-secondary/20">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto"
        >
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-foreground">
                Professional Bio
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {personalInfo.bio}
              </p>
              <p className="text-muted-foreground leading-relaxed">
                {personalInfo.experience}
              </p>
              
              <div className="pt-4">
                <h4 className="text-lg font-semibold mb-4">My Development Philosophy</h4>
                <ul className="space-y-3">
                  {philosophyPoints.map((point, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                      <span className="text-foreground/80">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary to-accent opacity-20 blur-3xl rounded-full" />
              <Card className="glass-panel border-primary/10 relative overflow-hidden">
                <CardContent className="p-8 flex flex-col items-center text-center space-y-6">
                  {/* Profile Image Circle */}
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary to-accent p-1">
                    <div className="w-full h-full rounded-full overflow-hidden bg-background">
                      <img 
                      src="/profile.jpg" className="w-full h-full object-cover" />
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-2xl font-bold">{personalInfo.name}</h3>
                    <p className="text-primary font-medium mt-1">Full Stack Developer</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 w-full pt-4 border-t border-border/50">
                    <div className="text-center">
                      <p className="text-3xl font-bold text-foreground">5+</p>
                      <p className="text-sm text-muted-foreground">Years Experience</p>
                    </div>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-foreground">50+</p>
                      <p className="text-sm text-muted-foreground">Projects Completed</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
