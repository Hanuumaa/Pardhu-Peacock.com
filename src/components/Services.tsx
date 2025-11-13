import { Card, CardContent } from "@/components/ui/card";
import { FileText, Briefcase, Target, Users, GraduationCap, BarChart } from "lucide-react";

export const Services = () => {
  const services = [
    {
      icon: FileText,
      title: "Resume Optimization",
      description: "ATS-friendly resumes tailored to your career goals. Over 98% of companies use ATS systems – we ensure your resume passes.",
    },
    {
      icon: Briefcase,
      title: "Portfolio Building",
      description: "Professional online portfolio showcasing your projects, skills, and accomplishments to impress employers.",
    },
    {
      icon: Target,
      title: "Job Application Management",
      description: "End-to-end management of your applications. We find and apply to promising jobs on your behalf.",
    },
    {
      icon: Users,
      title: "Interview Coaching",
      description: "Personalized mock interviews and feedback sessions. Proper coaching increases offer rates by up to 50%.",
    },
    {
      icon: GraduationCap,
      title: "Live & On-Demand Training",
      description: "Job-oriented skills development across IT, business, design, marketing, and more industries.",
    },
    {
      icon: BarChart,
      title: "Job Tracking Dashboard",
      description: "Track all applications in one place. See submissions, interview schedules, and progress toward offers.",
    },
  ];

  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Our Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Complete career support from profile to placement
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card 
                key={index} 
                className="group hover:shadow-hover transition-all duration-300 border-border hover:border-primary/50"
              >
                <CardContent className="p-8 space-y-4">
                  <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
