import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Victoria Ashworth",
    role: "CEO, Ashworth & Partners",
    quote: "GOR Consultancies transformed our entire market position. Within 6 months, we went from struggling to attract premium clients to having a waiting list. Their strategic vision is unparalleled.",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop&crop=face",
  },
  {
    name: "James Thornton",
    role: "Founder, Thornton Developments",
    quote: "The ROI from working with GOR has been extraordinary. Every pound invested has returned tenfold. They don't just consult — they become an extension of your leadership team.",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
  },
  {
    name: "Sarah Mitchell",
    role: "Director, Mitchell Luxury Interiors",
    quote: "From our very first strategy session, it was clear GOR operates on a completely different level. Their bespoke approach delivered results that exceeded every projection we had.",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop&crop=face",
  },
];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="section-padding bg-card relative">
      <a
        href="#contact"
        className="absolute top-8 right-6 text-xs font-heading font-semibold uppercase tracking-wider text-primary bg-primary/10 hover:bg-primary/20 border border-primary/30 hover:border-primary/50 rounded-sm px-3 py-1.5 transition-colors"
      >
        Book a Call
      </a>
      <div className="container mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <p className="font-heading text-xs font-semibold uppercase tracking-[0.4em] text-secondary mb-4">
            Client Testimonials
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mb-6">
            What Our <span className="text-gradient-gold">Clients Say</span>
          </h2>
          <div className="gold-divider mt-6" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-background border border-border p-8 rounded-sm hover:border-secondary/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-secondary/5"
            >
              <div className="flex gap-1 mb-6">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />
                ))}
              </div>
              <blockquote className="font-body text-muted-foreground leading-relaxed mb-8 italic">
                "{t.quote}"
              </blockquote>
              <div className="flex items-center gap-4">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-secondary/30 shrink-0"
                />
                <div>
                  <p className="font-heading text-sm font-bold text-primary">{t.name}</p>
                  <p className="font-body text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
