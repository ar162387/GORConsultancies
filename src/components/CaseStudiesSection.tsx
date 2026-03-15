const stats = [
  { value: "£2.4M+", label: "Revenue Generated for Clients" },
  { value: "340%", label: "Average ROI Increase" },
  { value: "85+", label: "Premium Brands Transformed" },
  { value: "91%", label: "Client Retention Rate" },
];

const caseStudies = [
  {
    category: "Luxury E-Commerce",
    title: "From £30K to £180K Monthly Revenue",
    roi: "500% ROI",
    description: "Complete digital transformation for a premium lifestyle brand, implementing our high-ticket acquisition system and luxury brand positioning framework.",
    metrics: ["6x Revenue Growth", "£45 → £12 Cost Per Acquisition", "3.2x Average Order Value Increase"],
  },
  {
    category: "Professional Services",
    title: "Scaling a Boutique Law Firm",
    roi: "420% ROI",
    description: "Strategic repositioning and lead generation system that transformed a local practice into a regionally dominant firm attracting high-net-worth clients.",
    metrics: ["£500K New Revenue in 12 Months", "72% Increase in Premium Enquiries", "Top 3 Google Rankings Achieved"],
  },
  {
    category: "SaaS Technology",
    title: "B2B SaaS Market Domination",
    roi: "380% ROI",
    description: "End-to-end marketing strategy overhaul that positioned a growing SaaS company as the market leader in their vertical within 8 months.",
    metrics: ["200% Increase in Qualified Leads", "40% Reduction in Churn", "£1.2M ARR Growth"],
  },
];

const CaseStudiesSection = () => {
  return (
    <section id="results" className="section-padding gradient-navy relative">
      <a
        href="#contact"
        className="absolute top-8 right-6 text-xs font-heading font-semibold uppercase tracking-wider text-secondary hover:text-secondary/80 border border-secondary/50 hover:border-secondary rounded-sm px-3 py-1.5 transition-colors"
      >
        Book a Call
      </a>
      <div className="container mx-auto">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-24">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-heading text-3xl md:text-5xl font-bold text-gradient-gold mb-2">
                {stat.value}
              </p>
              <p className="font-body text-sm text-primary-foreground/60 uppercase tracking-wider">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Case Studies */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-heading text-xs font-semibold uppercase tracking-[0.4em] text-secondary mb-4">
            Proven Results
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary-foreground mb-6">
            Client <span className="text-gradient-gold">Success Stories</span>
          </h2>
          <div className="gold-divider mt-6" />
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {caseStudies.map((study) => (
            <div
              key={study.title}
              className="group bg-primary/40 backdrop-blur border border-secondary/10 rounded-sm p-8 hover:border-secondary/30 transition-all duration-500 hover:-translate-y-2"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-heading text-xs font-semibold uppercase tracking-wider text-secondary/80">
                  {study.category}
                </span>
                <span className="font-heading text-sm font-bold text-gradient-gold">
                  {study.roi}
                </span>
              </div>
              <h3 className="font-heading text-xl font-bold text-primary-foreground mb-3">
                {study.title}
              </h3>
              <p className="font-body text-primary-foreground/60 mb-6 leading-relaxed">
                {study.description}
              </p>
              <ul className="space-y-2">
                {study.metrics.map((metric) => (
                  <li key={metric} className="flex items-center gap-2 text-sm text-primary-foreground/70">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary flex-shrink-0" />
                    {metric}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudiesSection;
