import { CheckCircle } from "lucide-react";

export const About = () => {
  const features = [
    "Submit your profile once – we handle the rest",
    "Resume optimization and portfolio refinement",
    "Continuous job monitoring and applications",
    "Real-time dashboard tracking",
    "Personalized interview coaching",
    "Full placement support until you're hired",
  ];

  return (
    <section id="about" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              How It Works
            </h2>
            <p className="text-xl text-muted-foreground">
              Peacock Jobs makes launching a career straightforward
            </p>
          </div>

          <div className="bg-card rounded-2xl shadow-card p-8 md:p-12 space-y-8">
            <p className="text-lg leading-relaxed text-foreground">
              When you sign up, we immediately get to work — optimizing your resume, refining your portfolio, 
              and identifying best-fit job openings on the market. We continuously monitor new vacancies and 
              apply to relevant positions on your behalf, ensuring you never miss an opportunity.
            </p>

            <p className="text-lg leading-relaxed text-foreground">
              You'll receive updates through our dashboard as applications progress, interviews are requested, 
              or offers come in. We also provide personalized interview coaching and full placement support to 
              maximize your chances of success.
            </p>

            <div className="grid md:grid-cols-2 gap-4 pt-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <span className="text-foreground">{feature}</span>
                </div>
              ))}
            </div>

            <div className="bg-gradient-hero rounded-xl p-6 mt-8 border-l-4 border-primary">
              <p className="text-lg font-semibold text-foreground">
                You focus on learning – we'll handle your hiring.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
