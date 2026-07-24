import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";

export function Footer() {
  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[#050816] text-white/70 pt-20 pb-10 border-t border-white/10 relative overflow-hidden">
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_bottom_center,rgba(7,26,82,0.5),transparent_50%)] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <button onClick={() => scrollTo("body")} className="flex items-center gap-3 cursor-pointer text-left">
              <div className="w-10 h-10 rounded-lg bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl shadow-[0_0_15px_rgba(244,180,0,0.5)]">
                S
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg leading-none tracking-tight text-white">SWAYAMKRUSHI</span>
                <span className="text-[0.6rem] uppercase tracking-widest text-white/60 font-medium mt-1">Digital Solutions</span>
              </div>
            </button>
            <p className="text-sm leading-relaxed max-w-xs">
              Transforming Ideas into Digital Success. We build modern websites, mobile applications, and digital marketing campaigns that help businesses grow online.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-lg text-white mb-6">Our Services</h3>
            <ul className="space-y-4 text-sm">
              {["Website Development", "Mobile App Development", "Digital Marketing", "Poster Designing"].map((s) => (
                <li key={s}>
                  <button onClick={() => scrollTo("#services")} className="hover:text-primary transition-colors flex items-center gap-2 group">
                    <ArrowRight className="w-3 h-3 text-primary transition-transform group-hover:translate-x-1" />
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg text-white mb-6">Quick Links</h3>
            <ul className="space-y-4 text-sm">
              <li><button onClick={() => scrollTo("body")} className="hover:text-primary transition-colors">Home</button></li>
              <li><button onClick={() => scrollTo("#portfolio")} className="hover:text-primary transition-colors">Portfolio</button></li>
              <li><button onClick={() => scrollTo("#process")} className="hover:text-primary transition-colors">Our Process</button></li>
              <li><button onClick={() => scrollTo("#faq")} className="hover:text-primary transition-colors">FAQ</button></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg text-white mb-6">Contact Us</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <a href="tel:9618039057" className="hover:text-primary transition-colors">9618039057</a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <a href="mailto:contact@swayamkrushi.com" className="hover:text-primary transition-colors">contact@swayamkrushi.com</a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <span>Andhra Pradesh / Telangana, India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-medium">
          <p>© {new Date().getFullYear()} Swayamkrushi Digital Solutions. All rights reserved.</p>
          <span className="text-white/40">Premium Digital Agency</span>
        </div>
      </div>
    </footer>
  );
}
