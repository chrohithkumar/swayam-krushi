// import { useState, useEffect } from "react";
// import { useLocation } from "wouter";
// import { Menu, X, Phone } from "lucide-react";
// import { motion, AnimatePresence } from "framer-motion";
// import { Button } from "../ui/button";

// const navLinks = [
//   { name: "Home", href: "/" },
//   { name: "Services", href: "#services" },
//   { name: "Portfolio", href: "#portfolio" },
//   { name: "Contact", href: "#contact" },
// ];

// export function Navbar() {
//   const [isScrolled, setIsScrolled] = useState(false);
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [location, setLocation] = useLocation();

//   useEffect(() => {
//     const handleScroll = () => setIsScrolled(window.scrollY > 50);
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   const handleNavClick = (href) => {
//     console.log('side=nav bar clicked..!')
//     console.log(href,'hreffffff')
//     setMobileMenuOpen(false);
//     if (href.startsWith("#")) {
//       if (location !== "/") {
//         setLocation("/");
//         setTimeout(() => {
//           document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
//         }, 100);
//       } else {
//         document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
//       }
//     } else {
//       setLocation(href);
//       window.scrollTo({ top: 0, behavior: "smooth" });
//     }
//   };

//   return (
//     <header
//       className={`fixed top-0 z-50 w-full transition-all duration-300 ${
//         isScrolled
//           ? "bg-[#050816]/80 backdrop-blur-xl border-b border-white/10 py-4 shadow-lg shadow-black/50"
//           : "bg-transparent py-6"
//       }`}
//     >
//       <div className="container mx-auto px-4 md:px-6">
//         <div className="flex items-center justify-between">
//           <button onClick={() => handleNavClick("/")} className="flex items-center gap-3 cursor-pointer group">
//             <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold text-xl shadow-[0_0_15px_rgba(244,180,0,0.5)] transition-transform group-hover:scale-105">
//               S
//             </div>
//             <div className="flex flex-col text-left">
//               <span className="font-bold text-lg md:text-xl tracking-tight leading-none text-white">
//                 SWAYAMKRUSHI
//               </span>
//               <span className="text-[0.6rem] md:text-xs text-white/60 font-medium tracking-widest uppercase mt-1">
//                 Digital Solutions
//               </span>
//             </div>
//           </button>

//           <nav className="hidden md:flex items-center gap-8">
//             {navLinks.map((link) => (
//               <button
//                 key={link.name}
//                 onClick={() => handleNavClick(link.href)}
//                 className="text-sm font-medium text-white/70 hover:text-primary transition-colors"
//               >
//                 {link.name}
//               </button>
//             ))}
//             <Button
//               onClick={() => handleNavClick("#contact")}
//               className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-full px-6 shadow-[0_0_20px_rgba(244,180,0,0.3)] hover:shadow-[0_0_30px_rgba(244,180,0,0.5)] transition-all"
//             >
//               Get Free Consultation
//             </Button>
//           </nav>

//           <button
//             className="md:hidden text-white p-2"
//             onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//           >
//             {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
//           </button>
//         </div>
//       </div>

//       <AnimatePresence>
//         {mobileMenuOpen && (
//           <motion.div
//             initial={{ opacity: 0, height: 0 }}
//             animate={{ opacity: 1, height: "auto" }}
//             exit={{ opacity: 0, height: 0 }}
//             className="md:hidden bg-[#050816]/95 backdrop-blur-xl border-b border-white/10 overflow-hidden"
//           >
//             <div className="flex flex-col items-center gap-4 py-8 px-4">
//               {navLinks.map((link) => (
//                 <button
//                   key={link.name}
//                   onClick={() => handleNavClick(link.href)}
//                   className="text-lg font-medium text-white/80 hover:text-primary w-full py-3 text-center border-b border-white/5"
//                 >
//                   {link.name}
//                 </button>
//               ))}
//               <div className="flex flex-col gap-4 w-full mt-4">
//                 <a href="tel:9618039057" className="flex items-center justify-center gap-2 text-white/80 py-2">
//                   <Phone size={18} className="text-primary" />
//                   <span>9618039057</span>
//                 </a>
//                 <Button
//                   onClick={() => handleNavClick("#contact")}
//                   className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-full py-6 text-lg shadow-[0_0_20px_rgba(244,180,0,0.3)]"
//                 >
//                   Get Free Consultation
//                 </Button>
//               </div>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </header>
//   );
// }

import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Menu, X, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "../ui/button";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "#services" },
  { name: "Portfolio", href: "#portfolio" },
  { name: "Contact", href: "#contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location, setLocation] = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToId = (href, attempts = 0) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else if (attempts < 20) {
      setTimeout(() => scrollToId(href, attempts + 1), 50);
    }
  };

  const handleNavClick = (href) => {
    const wasMobileMenuOpen = mobileMenuOpen;
    setMobileMenuOpen(false);

    const runNav = () => {
      if (href.startsWith("#")) {
        if (location !== "/") {
          setLocation("/");
          scrollToId(href);
        } else {
          scrollToId(href);
        }
      } else {
        setLocation(href);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };

    if (wasMobileMenuOpen) {
      // Wait for the mobile menu's exit animation to finish
      // before scrolling, so it doesn't get visually swallowed.
      setTimeout(runNav, 300);
    } else {
      runNav();
    }
  };

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? "bg-[#050816]/80 backdrop-blur-xl border-b border-white/10 py-4 shadow-lg shadow-black/50"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          <button onClick={() => handleNavClick("/")} className="flex items-center gap-3 cursor-pointer group">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold text-xl shadow-[0_0_15px_rgba(244,180,0,0.5)] transition-transform group-hover:scale-105">
              S
            </div>
            <div className="flex flex-col text-left">
              <span className="font-bold text-lg md:text-xl tracking-tight leading-none text-white">
                SWAYAMKRUSHI
              </span>
              <span className="text-[0.6rem] md:text-xs text-white/60 font-medium tracking-widest uppercase mt-1">
                Digital Solutions
              </span>
            </div>
          </button>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.href)}
                className="text-sm font-medium text-white/70 hover:text-primary transition-colors"
              >
                {link.name}
              </button>
            ))}
            <Button
              onClick={() => handleNavClick("#contact")}
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-full px-6 shadow-[0_0_20px_rgba(244,180,0,0.3)] hover:shadow-[0_0_30px_rgba(244,180,0,0.5)] transition-all"
            >
              Get Free Consultation
            </Button>
          </nav>

          <button
            className="md:hidden text-white p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#050816]/95 backdrop-blur-xl border-b border-white/10 overflow-hidden"
          >
            <div className="flex flex-col items-center gap-4 py-8 px-4">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleNavClick(link.href)}
                  className="text-lg font-medium text-white/80 hover:text-primary w-full py-3 text-center border-b border-white/5"
                >
                  {link.name}
                </button>
              ))}
              <div className="flex flex-col gap-4 w-full mt-4">
                <a href="tel:9618039057" className="flex items-center justify-center gap-2 text-white/80 py-2">
                  <Phone size={18} className="text-primary" />
                  <span>9618039057</span>
                </a>
                <Button
                  onClick={() => handleNavClick("#contact")}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-full py-6 text-lg shadow-[0_0_20px_rgba(244,180,0,0.3)]"
                >
                  Get Free Consultation
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}