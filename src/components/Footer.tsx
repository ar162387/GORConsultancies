const Footer = () => {
  return (
    <footer className="bg-primary py-16 px-6">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <span className="font-heading text-2xl font-bold text-gradient-gold">GOR</span>
            <span className="font-heading text-sm font-medium tracking-[0.3em] uppercase text-primary-foreground/60 ml-2">
              Consultancies
            </span>
            <p className="font-body text-primary-foreground/50 mt-4 leading-relaxed">
              Premium marketing & business growth consultancy for your business. Based in Tyne and Wear, serving ambitious businesses nationwide.
            </p>
          </div>
          <div>
            <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-secondary mb-4">Quick Links</h4>
            <nav className="flex flex-col gap-2">
              {["Services", "Results", "Testimonials", "About", "Contact"].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="font-body text-sm text-primary-foreground/50 hover:text-secondary transition-colors"
                >
                  {link}
                </a>
              ))}
            </nav>
          </div>
          <div>
            <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-secondary mb-4">Contact</h4>
            <div className="space-y-2 font-body text-sm text-primary-foreground/50">
              <p>Tyne and Wear, United Kingdom</p>
              <p>Gorconsultancies@gmail.com</p>
            </div>
          </div>
        </div>
        <div className="border-t border-secondary/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-body text-xs text-primary-foreground/40">
            © 2021 GOR Consultancies. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service"].map((link) => (
              <a key={link} href="#" className="font-body text-xs text-primary-foreground/40 hover:text-secondary transition-colors">
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
