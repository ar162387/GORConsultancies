import { Shield, Award, Clock, RefreshCw } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="section-padding bg-background">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="font-heading text-xs font-semibold uppercase tracking-[0.4em] text-secondary mb-4">
              About GOR Consultancies
            </p>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mb-6">
              Your Growth Partner, <span className="text-gradient-gold">Your Online Presence</span>
            </h2>
            <div className="gold-divider !mx-0 mb-8" />
            <p className="font-body text-muted-foreground leading-relaxed mb-6">
              At GOR Consultancies, we believe that exceptional businesses deserve exceptional strategy.
              Based in Tyne and Wear, we serve a select portfolio of ambitious brands who refuse to settle for ordinary.
            </p>
            <p className="font-body text-muted-foreground leading-relaxed mb-8">
              Our approach combines decades of marketing expertise with innovative, holistic business growth strategies.
              We don't offer cookie-cutter solutions — every engagement is a bespoke partnership designed to deliver
              transformational, measurable results.
            </p>
            <a href="#contact" className="btn-premium inline-block">
              Begin Your Transformation
            </a>
          </div>

          <div className="space-y-6">
            {[
              {
                icon: Shield,
                title: "Exclusive & Private",
                desc: "We maintain a deliberately small client roster to ensure every brand receives our undivided strategic attention and premium service.",
              },
              {
                icon: Award,
                title: "Proven Track Record",
                desc: "Over £2.4M generated for clients with a 98% retention rate. Our results speak louder than any pitch.",
              },
              {
                icon: Clock,
                title: "Long-Term Partnership",
                desc: "We're invested in your sustained growth. Our frameworks are built for compounding returns, not quick fixes.",
              },
              {
                icon: RefreshCw,
                title: "Real Time Updates on Your Portal",
                desc: "Stay informed with live dashboards and instant updates on your campaign performance and key metrics directly on your portal.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex gap-5 p-6 bg-card border border-border rounded-sm hover:border-secondary/30 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-sm gradient-gold flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold text-primary mb-1">{item.title}</h3>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
