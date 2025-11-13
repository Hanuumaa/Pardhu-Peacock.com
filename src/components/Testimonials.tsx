import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";

export const Testimonials = () => {
  const testimonials = [
    {
      name: "Alex M.",
      role: "Software Engineer at TechCorp",
      year: "Class of 2024",
      quote: "Peacock Jobs took all the stress out of my job search. I uploaded my profile, and they handled my resume and applications behind the scenes. Before I knew it, I had multiple interview offers. The support and coaching I received gave me the confidence to ace those interviews and land a software engineer role right after graduation!",
      avatar: "AM",
    },
    {
      name: "Serena W.",
      role: "Marketing Analyst at MarketGuru Inc.",
      year: "",
      quote: "As a marketing graduate, I felt overwhelmed trying to break into the industry. Peacock Jobs built me a stunning portfolio and even applied to marketing analyst jobs on my behalf. Their interview coaching was a game-changer – I walked into my first real interview feeling prepared and self-assured. I'm now happily employed in a field I love!",
      avatar: "SW",
    },
    {
      name: "Daniel K.",
      role: "UX Designer at Creative Studio",
      year: "",
      quote: "Balancing my senior year coursework with job hunting was tough. Peacock Jobs was a life-saver: they kept my job applications moving and provided training sessions that sharpened my skills in UX design. The dashboard let me track everything easily. By the time I graduated, I had an offer in hand. I can't recommend their hands-on approach enough.",
      avatar: "DK",
    },
  ];

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Success Stories
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Hear from students who kick-started their careers with Peacock Jobs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index}
              className="hover:shadow-hover transition-all duration-300 border-border"
            >
              <CardContent className="p-8 space-y-6">
                <Quote className="w-10 h-10 text-primary/20" />
                
                <p className="text-foreground leading-relaxed italic">
                  "{testimonial.quote}"
                </p>

                <div className="flex items-center gap-4 pt-4 border-t border-border">
                  <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground font-bold">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.role}
                    </div>
                    {testimonial.year && (
                      <div className="text-xs text-muted-foreground">
                        {testimonial.year}
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
