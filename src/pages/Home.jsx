import { useEffect, useRef, useState } from "react";
import { useLocation } from "wouter";
import { motion, useInView } from "framer-motion";
import emailjs from "@emailjs/browser";

import {
  ArrowRight, Globe, Smartphone, Megaphone, Image as ImageIcon,
  MapPin, CheckCircle2, Zap, HeartHandshake, ShieldCheck,
  Headset, Layers, Star, Plus, Server, Code2, Database,
  Terminal, MonitorSmartphone, Mail, MessageSquare, Phone
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "../components/ui/accordion";
import { useCounter } from "../hooks/use-counter";

import heroImg from "../assets/images/hero.png";
import puredropImg from "../assets/images/puredrop.png";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

function AnimatedCounter({ end, suffix = "", text }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { count, setInView } = useCounter(end, 2000);

  useEffect(() => {
    if (isInView) setInView(true);
  }, [isInView, setInView]);

  return (
    <div ref={ref} className="flex flex-col items-center text-center p-6 glass-card border border-white/5 bg-white/5 relative overflow-hidden group">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <h4 className="text-5xl md:text-6xl font-bold text-white mb-2 relative z-10 flex items-center">
        {count}<span className="text-primary">{suffix}</span>
      </h4>
      <p className="text-white/60 font-medium tracking-wide uppercase text-sm relative z-10">{text}</p>
    </div>
  );
}

export default function Home() {
  const [location] = useLocation();

  // useEffect(() => {
  //   const path = location.replace("/", "");
  //   if (path) {
  //     setTimeout(() => {
  //       const el = document.getElementById(path);
  //       if (el) el.scrollIntoView({ behavior: "smooth" });
  //     }, 500);
  //   } else {
  //     window.scrollTo({ top: 0, behavior: "smooth" });
  //   }
  // }, [location]);

  useEffect(() => {
    if (location === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [location]);

  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [Email, setEmail] = useState("");

  // const handleSubmit = async (e) => {
  //   e.preventDefault();

  //   if (!name.trim() || !phone.trim() || !Email.trim() || !service.trim()) {
  //     alert("Please fill all fields before submitting.");
  //     return;
  //   }

  //   try {
  //     await emailjs.send(
  //       "service_5rg8f9p",
  //       "template_rjtv1sp",
  //       {
  //         name,
  //         phone,
  //         email: Email,
  //         service,
  //       },
  //       "VnVC2P73LH6ngd2EB"
  //     );

  //     alert("Message Sent Successfully!");

  //     setName("");
  //     setPhone("");
  //     setEmail("");
  //     setService("");
  //   } catch (error) {
  //     console.error(error);
  //     alert("Something went wrong.");
  //   }
  // };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim() || !phone.trim() || !Email.trim() || !service.trim()) {
      alert("Please fill all fields before submitting.");
      return;
    }

    try {
      // 1. Notify yourself (business owner)
      await emailjs.send(
        "service_5rg8f9p",
        "template_a7u0rnf",   // ← your "Contact Us" notification template ID
        { name, phone, email: Email, service },
        "VnVC2P73LH6ngd2EB"
      );

      // 2. Auto-reply confirmation to the visitor
      await emailjs.send(
        "service_5rg8f9p",
        "template_rjtv1sp",   // ← your "Auto-Reply" template ID
        { name, phone, email: Email, service, title: service },
        "VnVC2P73LH6ngd2EB"
      );

      alert("Message Sent Successfully!");

      setName("");
      setPhone("");
      setEmail("");
      setService("");
    } catch (error) {
      console.error(error);
      alert("Something went wrong.");
    }
  };

  return (
    <div className="w-full bg-[#050816] text-white">

      {/* 1. HERO */}
      <section className="relative min-h-[100dvh] flex items-center pt-20 overflow-hidden" id="hero">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[#050816]/80 mix-blend-multiply z-10" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#050816]/50 to-[#050816] z-20" />
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#071A52] rounded-full mix-blend-screen filter blur-[100px] opacity-50 animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#0B4F9C] rounded-full mix-blend-screen filter blur-[100px] opacity-40 animate-pulse" style={{ animationDelay: "2s" }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full mix-blend-screen filter blur-[120px] opacity-30" />
          <img src={heroImg} alt="Digital dashboards" className="w-full h-full object-cover object-center opacity-40" />
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-30">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="space-y-8">
              <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-white/10 bg-white/5 mx-auto">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-sm font-semibold tracking-wider text-white/90 uppercase">Swayamkrushi Digital Solutions</span>
              </motion.div>
              <motion.h1 variants={fadeInUp} className="text-4xl md:text-7xl lg:text-8xl font-bold leading-[1.1] tracking-tight">
                Transforming Ideas into <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-primary/80">Digital Success</span>
              </motion.h1>
              <motion.p variants={fadeInUp} className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto leading-relaxed">
                We build premium modern websites, mobile applications, digital marketing campaigns, and branding solutions that help forward-thinking businesses grow online.
              </motion.p>
              <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <Button size="lg" onClick={() => scrollTo("#contact")} className="w-full sm:w-auto h-14 px-8 text-base font-semibold rounded-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_20px_rgba(244,180,0,0.3)] hover:shadow-[0_0_40px_rgba(244,180,0,0.5)] transition-all">
                  Get Free Consultation
                </Button>
                <Button size="lg" variant="outline" onClick={() => scrollTo("#portfolio")} className="w-full sm:w-auto h-14 px-8 text-base font-semibold rounded-full bg-transparent border-white/20 text-white hover:bg-white/10 hover:border-white/30 backdrop-blur-sm transition-all">
                  View Portfolio
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. SERVICES */}
      <section className="py-32 relative" id="services">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-primary font-bold tracking-widest uppercase text-sm mb-3">Our Expertise</h2>
            <h3 className="text-4xl md:text-5xl font-bold">Comprehensive Digital Solutions</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Globe, title: "Website Development", desc: "Responsive business sites, E-Commerce platforms, School, Hospital, and Management Systems built with modern tech.", color: "from-blue-500/20" },
              { icon: Smartphone, title: "Mobile App Development", desc: "Native and cross-platform mobile applications for Android and iOS that deliver exceptional user experiences.", color: "from-purple-500/20" },
              { icon: Megaphone, title: "Digital Marketing", desc: "Data-driven SEO, Google Ads, Facebook & Instagram marketing to generate high-quality leads.", color: "from-pink-500/20" },
              { icon: ImageIcon, title: "Poster Designing", desc: "Eye-catching festival, business, political, and offer posters crafted for maximum social media engagement.", color: "from-orange-500/20" },
              { icon: MapPin, title: "Google Business Profile", desc: "Complete map listing, business verification, and local SEO to dominate your local market search results.", color: "from-green-500/20" },
            ].map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="glass-card p-8 group hover:-translate-y-2 transition-all duration-300 relative overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-[#071A52] border border-white/10 flex items-center justify-center mb-6 shadow-inner group-hover:scale-110 group-hover:border-primary/50 transition-all duration-300">
                    <service.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h4 className="text-xl font-bold mb-4">{service.title}</h4>
                  <p className="text-white/60 leading-relaxed">{service.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE US */}
      <section className="py-32 relative bg-[#071A52]/30 border-y border-white/5" id="why-us">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
              <motion.h2 variants={fadeInUp} className="text-primary font-bold tracking-widest uppercase text-sm mb-3">Why Choose Us</motion.h2>
              <motion.h3 variants={fadeInUp} className="text-4xl md:text-5xl font-bold mb-6">Excellence in every line of code</motion.h3>
              <motion.p variants={fadeInUp} className="text-white/60 text-lg mb-12 leading-relaxed">
                We don't just build websites; we engineer digital experiences that drive growth. Our commitment to quality, security, and performance sets us apart.
              </motion.p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { icon: Zap, text: "Fast Delivery" },
                  { icon: HeartHandshake, text: "Affordable Pricing" },
                  { icon: MonitorSmartphone, text: "Responsive Design" },
                  { icon: ShieldCheck, text: "Secure Development" },
                  { icon: Headset, text: "Premium Support" },
                  { icon: Terminal, text: "Modern Technology" },
                ].map((item, i) => (
                  <motion.div variants={fadeInUp} key={i} className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <span className="font-semibold text-white/90">{item.text}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:ml-10">
              <AnimatedCounter end={1} suffix="+" text="Years Experience" />
              <AnimatedCounter end={20} suffix="+" text="Projects Completed" />
              <div className="sm:col-span-2">
                <AnimatedCounter end={100} suffix="%" text="Client Satisfaction" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PORTFOLIO */}
      <section className="py-32 relative" id="portfolio">
        <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full mix-blend-screen filter blur-[100px] opacity-30 pointer-events-none" />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-primary font-bold tracking-widest uppercase text-sm mb-3">Selected Work</h2>
              <h3 className="text-4xl md:text-5xl font-bold">Featured Projects</h3>
            </div>
            <Button variant="outline" className="rounded-full border-white/20 text-white hover:bg-white/10 backdrop-blur-sm self-start md:self-auto">
              View All Work
            </Button>
          </div>

          <div className="space-y-12">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="glass-card overflow-hidden border border-white/10 rounded-[2rem] flex flex-col lg:flex-row group"
            >
              <div className="lg:w-1/2 p-8 md:p-12 flex flex-col justify-center relative">
                <div className="absolute inset-0 bg-gradient-to-br from-[#071A52]/50 to-transparent z-0" />
                <div className="relative z-10">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-primary border border-primary/30 text-xs font-bold uppercase tracking-wider mb-6">
                    Featured Case Study
                  </div>
                  <h4 className="text-3xl md:text-4xl font-bold mb-4">PureDrop Water Management</h4>
                  <p className="text-white/60 mb-8 leading-relaxed">
                    A comprehensive SaaS dashboard for water plant owners. Features include real-time delivery tracking, customer management, automated billing, and detailed reporting analytics.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-10">
                    {["React", ".NET", "SQL Server", "REST APIs", "Tailwind"].map(tech => (
                      <span key={tech} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-medium text-white/80">{tech}</span>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-4">
                    <a href="https://bskwater.vercel.app/login"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button className="rounded-full bg-white text-[#050816] hover:bg-white/90 font-semibold">
                        View Project
                      </Button>
                    </a>
                    {/* <Button className="rounded-full bg-white text-[#050816] hover:bg-white/90 font-semibold" >View Project</Button> */}
                    <Button variant="outline" className="rounded-full border-white/20 hover:bg-white/10 text-white">Read Case Study</Button>
                  </div>
                </div>
              </div>
              <div className="lg:w-1/2 relative bg-[#071A52]/20 p-8 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(11,79,156,0.3),transparent_70%)]" />
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="relative z-10 w-full max-w-lg rounded-xl overflow-hidden shadow-2xl border border-white/10"
                >
                  <img src={puredropImg} alt="PureDrop Dashboard" className="w-full h-auto" />
                </motion.div>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[1, 2].map((i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="glass-card p-10 border border-white/5 rounded-3xl flex flex-col items-center justify-center text-center relative overflow-hidden min-h-[300px]"
                >
                  <div className="absolute inset-0 bg-[#071A52]/20 opacity-50" />
                  <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-6 relative z-10">
                    <Plus className="w-6 h-6 text-white/40" />
                  </div>
                  <h5 className="text-xl font-bold text-white/50 relative z-10">New Project in Development</h5>
                  <p className="text-white/30 text-sm mt-2 relative z-10">Details coming soon</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. PROCESS */}
      <section className="py-32 relative bg-black/20" id="process">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-primary font-bold tracking-widest uppercase text-sm mb-3">How We Work</h2>
            <h3 className="text-4xl md:text-5xl font-bold">A Proven Process for Success</h3>
          </div>
          <div className="max-w-5xl mx-auto">
            <div className="relative border-l-2 border-white/10 ml-6 md:ml-0 md:border-l-0">
              <div className="hidden md:block absolute top-1/2 left-0 w-full h-[2px] bg-white/10 -translate-y-1/2" />
              <div className="grid grid-cols-1 md:grid-cols-7 gap-12 md:gap-4 relative">
                {[
                  { step: "01", title: "Discover", desc: "Requirement discussion" },
                  { step: "02", title: "Plan", desc: "Strategy & architecture" },
                  { step: "03", title: "Design", desc: "UI/UX & wireframes" },
                  { step: "04", title: "Develop", desc: "Coding & integration" },
                  { step: "05", title: "Test", desc: "QA & bug fixing" },
                  { step: "06", title: "Launch", desc: "Deployment & setup" },
                  { step: "07", title: "Support", desc: "Maintenance" },
                ].map((phase, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="relative pl-10 md:pl-0 md:text-center"
                  >
                    <div className="absolute left-[-41px] md:left-1/2 top-0 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 w-8 h-8 rounded-full bg-[#050816] border-2 border-primary flex items-center justify-center z-10 shadow-[0_0_10px_rgba(244,180,0,0.5)]">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                    </div>
                    <div className="md:pt-16 md:pb-16 flex flex-col h-full justify-between">
                      <div className={`md:absolute md:w-full ${i % 2 === 0 ? 'md:bottom-[calc(50%+2rem)]' : 'md:top-[calc(50%+2rem)]'}`}>
                        <div className="text-primary font-bold text-xl mb-1">{phase.step}</div>
                        <h4 className="font-bold text-white mb-1">{phase.title}</h4>
                        <p className="text-xs text-white/50 leading-tight">{phase.desc}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. TECHNOLOGIES */}
      <section className="py-24 relative overflow-hidden" id="tech">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h3 className="text-2xl font-bold text-white/80">Powered by modern technology</h3>
          </div>
          <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
            {[
              { name: "React", icon: Code2 },
              { name: "React Native", icon: Smartphone },
              { name: ".NET / ASP.NET", icon: Server },
              { name: "SQL Server", icon: Database },
              { name: "JavaScript", icon: Terminal },
              { name: "HTML/CSS", icon: Globe },
              { name: "Tailwind CSS", icon: Layers },
              { name: "Bootstrap", icon: Layers },
              { name: "Git/GitHub", icon: Code2 },
            ].map((tech, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-2 px-5 py-3 rounded-full glass-card border border-white/10 bg-white/5 hover:bg-white/10 transition-colors"
              >
                <tech.icon className="w-4 h-4 text-primary" />
                <span className="text-sm font-semibold text-white/80">{tech.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS */}
      <section className="py-32 relative bg-[#071A52]/20" id="testimonials">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-primary font-bold tracking-widest uppercase text-sm mb-3">Client Feedback</h2>
            <h3 className="text-4xl md:text-5xl font-bold">Trusted by Businesses</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: "Rahul S.", role: "Founder, EduTech Platform", content: "Swayamkrushi completely transformed our digital presence. The website is blazing fast and the design is world-class. Worth every penny." },
              { name: "Priya M.", role: "CEO, PureDrop Solutions", content: "The water management dashboard they built for us saved hundreds of hours of manual work. Incredible technical expertise and great support." },
              { name: "Anand V.", role: "Marketing Director", content: "Their digital marketing and poster designs gave our brand the premium look we were struggling to achieve. Highly recommended agency." },
            ].map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-8 border border-white/10 relative"
              >
                <div className="flex gap-1 mb-6">
                  {[1, 2, 3, 4, 5].map(star => (
                    <Star key={star} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-white/80 leading-relaxed mb-8 italic">"{testimonial.content}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0B4F9C] to-[#071A52] flex items-center justify-center font-bold text-lg border border-white/20">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h5 className="font-bold text-white">{testimonial.name}</h5>
                    <p className="text-xs text-white/50">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ */}
      <section className="py-32 relative" id="faq">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-primary font-bold tracking-widest uppercase text-sm mb-3">Common Questions</h2>
            <h3 className="text-4xl md:text-5xl font-bold">Frequently Asked Questions</h3>
          </div>
          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4">
              {[
                { q: "How long does it take to build a website?", a: "A basic business website takes 1–2 weeks. Complex e-commerce or custom web apps take 3–6 weeks depending on features and content readiness." },
                { q: "What is the cost of website development?", a: "Costs vary based on your requirements. We offer affordable packages starting from budget-friendly options to premium custom builds. Contact us for a free quote." },
                { q: "Do you provide website maintenance after launch?", a: "Yes! We offer ongoing maintenance packages including updates, security monitoring, backups, and performance optimization." },
                { q: "Can you redesign my existing website?", a: "Absolutely. We specialize in transforming outdated websites into modern, high-performance digital experiences while preserving your brand identity." },
                { q: "Do you work with clients outside Andhra Pradesh/Telangana?", a: "Yes, we work with clients across India and internationally. All our processes are remote-friendly." },
              ].map((faq, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="glass-card border border-white/10 rounded-2xl px-6 overflow-hidden">
                  <AccordionTrigger className="text-left font-semibold text-white/90 hover:text-primary py-6 hover:no-underline">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-white/60 leading-relaxed pb-6">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* 9. CONTACT */}
      <section className="py-32 relative bg-[#071A52]/20 border-t border-white/5" id="contact">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-primary font-bold tracking-widest uppercase text-sm mb-3">Get In Touch</h2>
            <h3 className="text-4xl md:text-5xl font-bold">Let's Build Something Amazing</h3>
            <p className="text-white/60 mt-6 text-lg leading-relaxed">
              Ready to transform your digital presence? Reach out and get a free consultation.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
            <div className="space-y-8">
              {[
                { icon: Phone, label: "Call / WhatsApp", value: "9618039057", href: "tel:9618039057" },
                { icon: Mail, label: "Email Us", value: "contact@swayamkrushi.com", href: "mailto:contact@swayamkrushi.com" },
                { icon: MessageSquare, label: "WhatsApp", value: "Chat on WhatsApp", href: "https://wa.me/919618039057" },
                { icon: MapPin, label: "Location", value: "Andhra Pradesh / Telangana, India", href: null },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-6"
                >
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-white/40 text-sm font-medium uppercase tracking-wider">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} className="text-white font-semibold text-lg hover:text-primary transition-colors">{item.value}</a>
                    ) : (
                      <p className="text-white font-semibold text-lg">{item.value}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card p-8 border border-white/10 rounded-3xl"
            >
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-white/60 text-sm font-medium mb-2 block">Your Name</label>
                    <Input placeholder="John Doe" className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-primary/50" value={name}
                      onChange={(e) => setName(e.target.value)} />
                  </div>
                  <div>
                    <label className="text-white/60 text-sm font-medium mb-2 block">Phone Number</label>
                    <Input placeholder="9876543210" className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-primary/50" value={phone}
                      onChange={(e) => setPhone(e.target.value)} />
                  </div>
                </div>
                <div>
                  <label className="text-white/60 text-sm font-medium mb-2 block">Email Address</label>
                  <Input type="email" placeholder="you@example.com" className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-primary/50" value={Email}
                    onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div>
                  <label className="text-white/60 text-sm font-medium mb-2 block">What do you need?</label>
                  <Textarea placeholder="Tell us about your project..." className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-primary/50 min-h-[120px]" value={service}
                    onChange={(e) => setService(e.target.value)} />
                </div>
                <Button type="submit" className="w-full h-14 text-base font-semibold rounded-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_20px_rgba(244,180,0,0.3)] hover:shadow-[0_0_40px_rgba(244,180,0,0.5)] transition-all">
                  Send Message <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

    </div>
  );
}
