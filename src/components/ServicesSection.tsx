import { TrendingUp, Target, Megaphone, Globe, BarChart3, Gem, RefreshCw } from "lucide-react";

const services = [
  {
    icon: Target,
    title: "Private Strategy Consultations",
    description: "One-on-one sessions with our senior strategists to craft a bespoke roadmap tailored to your business goals and market position.",
  },
  {
    icon: Gem,
    title: "Luxury Brand Development",
    description: "Elevate your brand identity to command premium pricing and attract high-value clientele through sophisticated positioning.",
  },
  {
    icon: TrendingUp,
    title: "High-Ticket Client Acquisition",
    description: "Proven systems to consistently attract and convert premium clients, building a sustainable pipeline of high-value opportunities.",
  },
  {
    icon: Megaphone,
    title: "Digital Marketing Mastery",
    description: "End-to-end digital campaigns across paid media, content strategy, and social presence that deliver measurable ROI.",
  },
  {
    icon: Globe,
    title: "SEO & Organic Growth",
    description: "Dominate search rankings with data-driven SEO strategies that position your brand as the undisputed authority in your niche.",
  },
  {
    icon: BarChart3,
    title: "Bespoke Growth Consulting",
    description: "Holistic business growth frameworks combining marketing, operations, and sales optimisation for transformational scale.",
  },
  {
    icon: RefreshCw,
    title: "Real Time Updates on Your Portal",
    description: "Stay informed with live dashboards and instant updates on your campaign performance, leads, and key metrics directly on your portal.",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="section-padding bg-card relative">
      <a
        href="#contact"
        className="absolute top-8 right-6 text-xs font-heading font-semibold uppercase tracking-wider text-primary bg-primary/10 hover:bg-primary/20 border border-primary/30 hover:border-primary/50 rounded-sm px-3 py-1.5 transition-colors"
      >
        Book a Call
      </a>
      <div className="container mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <p className="font-heading text-xs font-semibold uppercase tracking-[0.4em] text-secondary mb-4">
            Our Expertise
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mb-6">
            Elite Services for{" "}
            <span className="text-gradient-gold">Ambitious Brands</span>
          </h2>
          <div className="gold-divider mt-6" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group relative p-8 bg-background rounded-sm border border-border hover:border-secondary/40 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-secondary/10"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 rounded-sm gradient-gold flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <service.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-heading text-xl font-bold text-primary mb-3">
                {service.title}
              </h3>
              <p className="font-body text-muted-foreground leading-relaxed">
                {service.description}
              </p>
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-secondary to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
