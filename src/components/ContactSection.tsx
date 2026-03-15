import { useState, FormEvent } from "react";
import { toast } from "sonner";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    businessName: "",
    message: "",
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    toast.success("Thank you! We'll be in touch within 24 hours to schedule your discovery call.");
    setFormData({ fullName: "", email: "", phone: "", businessName: "", message: "" });
  };

  return (
    <section id="contact" className="section-padding gradient-navy relative">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <p className="font-heading text-xs font-semibold uppercase tracking-[0.4em] text-secondary mb-4">
              Start Here
            </p>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary-foreground mb-6">
              Ready to <span className="text-gradient-gold">Elevate</span> Your Business?
            </h2>
            <div className="gold-divider !mx-0 mb-8" />
            <p className="font-body text-primary-foreground/70 leading-relaxed mb-8">
              Schedule a complimentary discovery call to explore how our bespoke strategies
              can transform your business growth trajectory. Limited availability — we accept
              only a select number of new clients each quarter.
            </p>
            <div className="space-y-4">
              {["Complimentary 30-minute strategy session", "No obligation, fully confidential", "Actionable insights you can implement immediately"].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-secondary flex-shrink-0" />
                  <span className="font-body text-primary-foreground/70">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-primary/40 backdrop-blur border border-secondary/20 rounded-sm p-8 space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="font-heading text-xs font-semibold uppercase tracking-wider text-primary-foreground/80 mb-2 block">
                  Full Name *
                </label>
                <input
                  required
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full bg-primary/50 border border-secondary/20 rounded-sm px-4 py-3 text-primary-foreground font-body placeholder:text-primary-foreground/30 focus:border-secondary/50 focus:outline-none transition-colors"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="font-heading text-xs font-semibold uppercase tracking-wider text-primary-foreground/80 mb-2 block">
                  Email Address *
                </label>
                <input
                  required
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-primary/50 border border-secondary/20 rounded-sm px-4 py-3 text-primary-foreground font-body placeholder:text-primary-foreground/30 focus:border-secondary/50 focus:outline-none transition-colors"
                  placeholder="your@email.com"
                />
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="font-heading text-xs font-semibold uppercase tracking-wider text-primary-foreground/80 mb-2 block">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-primary/50 border border-secondary/20 rounded-sm px-4 py-3 text-primary-foreground font-body placeholder:text-primary-foreground/30 focus:border-secondary/50 focus:outline-none transition-colors"
                  placeholder="+44 7XXX XXXXXX"
                />
              </div>
              <div>
                <label className="font-heading text-xs font-semibold uppercase tracking-wider text-primary-foreground/80 mb-2 block">
                  Business Name
                </label>
                <input
                  type="text"
                  value={formData.businessName}
                  onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                  className="w-full bg-primary/50 border border-secondary/20 rounded-sm px-4 py-3 text-primary-foreground font-body placeholder:text-primary-foreground/30 focus:border-secondary/50 focus:outline-none transition-colors"
                  placeholder="Your company"
                />
              </div>
            </div>
            <div>
              <label className="font-heading text-xs font-semibold uppercase tracking-wider text-primary-foreground/80 mb-2 block">
                Message
              </label>
              <textarea
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-primary/50 border border-secondary/20 rounded-sm px-4 py-3 text-primary-foreground font-body placeholder:text-primary-foreground/30 focus:border-secondary/50 focus:outline-none transition-colors resize-none"
                placeholder="Tell us about your goals..."
              />
            </div>
            <button type="submit" className="btn-premium w-full text-center">
              Book My Free Discovery Call
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
