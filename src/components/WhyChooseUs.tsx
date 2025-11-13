import { Trophy, Zap, Sparkles } from "lucide-react";

export const WhyChooseUs = () => {
  const reasons = [
    {
      icon: Trophy,
      title: "Proven Track Record",
      description: "350+ students supported with an ~80% placement success rate. Our outcomes rival the best career programs.",
      stat: "80%",
      statLabel: "Success Rate",
    },
    {
      icon: Zap,
      title: "End-to-End Management",
      description: "Unlike piecemeal services, we're an all-in-one partner handling everything from resume to offer letter.",
      stat: "100%",
      statLabel: "Full Support",
    },
    {
      icon: Sparkles,
      title: "Training in Every Field",
      description: "We don't just get you a job; we help you become career-ready in your chosen domain with comprehensive training.",
      stat: "All",
      statLabel: "Industries",
    },
  ];

  return (
    <section className="py-24 bg-gradient-hero">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Why Choose Us
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Our unique value lies in proven results and comprehensive support
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div 
                key={index}
                className="bg-card rounded-2xl shadow-card p-8 space-y-6 hover:shadow-hover transition-all duration-300"
              >
                <div className="flex items-start justify-between">
                  <div className="w-16 h-16 rounded-xl bg-gradient-primary flex items-center justify-center">
                    <Icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                      {reason.stat}
                    </div>
                    <div className="text-sm text-muted-foreground">{reason.statLabel}</div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <h3 className="text-2xl font-bold text-foreground">
                    {reason.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
