import { useState, useEffect, FormEvent } from "react";
import { X } from "lucide-react";
import { toast } from "sonner";

const LeadPopup = () => {
  const [open, setOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    businessName: "",
    service: "",
  });

  useEffect(() => {
    if (dismissed) return;
    const onScroll = () => {
      const scrollPercent = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
      if (scrollPercent >= 0.25 && !dismissed) {
        setOpen(true);
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [dismissed]);

  const handleClose = () => {
    setOpen(false);
    setDismissed(true);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    toast.success("Thank you! We'll be in touch shortly with your free audit.");
    handleClose();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-primary/60 backdrop-blur-sm" onClick={handleClose} />
      <div className="relative bg-card border border-secondary/30 rounded-sm p-8 max-w-md w-full shadow-2xl shadow-secondary/10 animate-scale-in">
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Close popup"
        >
          <X size={20} />
        </button>

        <div className="text-center mb-6">
          <p className="font-heading text-xs font-semibold uppercase tracking-[0.3em] text-secondary mb-3">
            Exclusive Offer
          </p>
          <h3 className="font-heading text-2xl font-bold text-primary mb-2">
            Get Your <span className="text-gradient-gold">Free Audit</span>
          </h3>
          <p className="font-body text-sm text-muted-foreground">
            Discover untapped growth opportunities in your business
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            required
            type="text"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            className="w-full bg-background border border-border rounded-sm px-4 py-3 font-body text-foreground placeholder:text-muted-foreground/50 focus:border-secondary/50 focus:outline-none transition-colors"
          />
          <input
            required
            type="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full bg-background border border-border rounded-sm px-4 py-3 font-body text-foreground placeholder:text-muted-foreground/50 focus:border-secondary/50 focus:outline-none transition-colors"
          />
          <input
            type="tel"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full bg-background border border-border rounded-sm px-4 py-3 font-body text-foreground placeholder:text-muted-foreground/50 focus:border-secondary/50 focus:outline-none transition-colors"
          />
          <input
            type="text"
            placeholder="Business Name"
            value={formData.businessName}
            onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
            className="w-full bg-background border border-border rounded-sm px-4 py-3 font-body text-foreground placeholder:text-muted-foreground/50 focus:border-secondary/50 focus:outline-none transition-colors"
          />
          <select
            value={formData.service}
            onChange={(e) => setFormData({ ...formData, service: e.target.value })}
            className="w-full bg-background border border-border rounded-sm px-4 py-3 font-body text-foreground focus:border-secondary/50 focus:outline-none transition-colors"
          >
            <option value="">What do you need?</option>
            <option value="website">Website</option>
            <option value="seo">SEO</option>
            <option value="digital-marketing">Digital Marketing</option>
            <option value="full-system">Full Marketing System</option>
          </select>
          <button type="submit" className="btn-premium w-full text-center">
            Get My Free Audit
          </button>
        </form>
      </div>
    </div>
  );
};

export default LeadPopup;
