import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react';
import { 
  Menu, X, ChevronDown, Gamepad2, MonitorPlay, 
  Trophy, Users, Star, Clock, Zap, Target, 
  MapPin, Phone, Mail, CheckCircle2
} from 'lucide-react';

const Instagram = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);

const Facebook = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
);

const Twitter = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
);

const fadeIn = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, ease: "easeOut" }
};

const staggerContainer = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true },
  transition: { staggerChildren: 0.1 }
};

const SectionDivider = () => (
  <div className="section-divider w-full" aria-hidden="true" />
);

const Navbar = ({ activeSection }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-dark-900/80 backdrop-blur-md py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-brand-500 rounded-xl flex items-center justify-center">
              <Gamepad2 className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-display font-bold text-white tracking-tight">
              Zorba
              <span className="text-brand-500">.</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-brand-400 ${
                  activeSection === link.name.toLowerCase() ? 'text-brand-500' : 'text-slate-300'
                }`}
              >
                {link.name}
              </a>
            ))}
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              className="bg-brand-500 text-white px-6 py-2.5 rounded-full font-medium hover:bg-brand-600 transition-colors"
            >
              Book Now
            </motion.a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-300 hover:text-white p-2 min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-dark-800 border-t border-dark-700 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`block text-base font-medium min-h-[44px] flex items-center ${
                    activeSection === link.name.toLowerCase() ? 'text-brand-500' : 'text-slate-300'
                  }`}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-dark-900/90 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1600861194942-f883de0dfe96?q=80&w=2069&auto=format&fit=crop" 
          alt="Premium Gaming Setup at Zorba" 
          className="w-full h-full object-cover"
          fetchpriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-transparent to-dark-900/50 z-20" />
        <div className="absolute inset-0 grain-overlay z-30" />
      </div>

      <div className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 mb-8"
        >
          <Zap className="w-4 h-4" />
          <span className="text-sm font-medium">Ahmedabad's Premium Gaming Destination</span>
        </motion.div>

        <motion.h1 
          className="text-3xl sm:text-5xl lg:text-7xl font-serif font-bold text-white mb-6 leading-tight italic"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
          }}
        >
          {['Level', 'Up', 'Your', 'Gaming', 'Experience'].map((word, i) => (
            <motion.span
              key={i}
              className="inline-block mr-4 last:mr-0"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 }
              }}
            >
              {word === 'Experience' ? <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-accent-500">{word}</span> : word}
            </motion.span>
          ))}
        </motion.h1>

        <motion.p 
          {...fadeIn}
          className="text-base sm:text-lg lg:text-xl text-slate-300 max-w-2xl mb-10"
        >
          Immerse yourself in high-end PC gaming, latest consoles, and an unmatched competitive atmosphere at Vastrapur.
        </motion.p>

        <motion.div 
          {...fadeIn}
          className="flex flex-col sm:flex-row gap-4 mb-16"
        >
          <motion.a
            whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(139, 92, 246, 0.4)" }}
            whileTap={{ scale: 0.95 }}
            href="#pricing"
            className="px-10 py-4 bg-brand-500 hover:bg-brand-600 text-white rounded-full font-semibold text-lg transition-all flex items-center justify-center min-h-[44px]"
          >
            View Pricing
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.05)" }}
            whileTap={{ scale: 0.95 }}
            href="tel:+919722129122"
            className="px-10 py-4 bg-transparent hover:bg-dark-700 text-white border-2 border-slate-700 rounded-full font-semibold text-lg transition-all flex items-center justify-center min-h-[44px]"
          >
            Call Now
          </motion.a>
        </motion.div>

        {/* Stats Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 w-full max-w-4xl"
        >
          {[
            { icon: <MonitorPlay />, label: "High-End PCs", value: "40+" },
            { icon: <Gamepad2 />, label: "PS5 Consoles", value: "10+" },
            { icon: <Users />, label: "Active Gamers", value: "5000+" },
            { icon: <Star />, label: "Google Rating", value: "4.9/5" },
          ].map((stat, i) => (
            <div key={i} className="flex flex-col items-center p-4 rounded-2xl bg-dark-800/50 backdrop-blur border border-dark-700">
              <div className="text-brand-400 mb-2">{stat.icon}</div>
              <div className="text-2xl sm:text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-xs sm:text-sm text-slate-400 font-medium">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 text-slate-400"
        >
          <ChevronDown className="w-8 h-8" />
        </motion.div>
      </div>
    </section>
  );
};

const Counter = ({ end, duration = 2000, suffix = "" }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [end, duration]);

  return <span>{count}{suffix}</span>;
};

const About = () => {
  return (
    <section id="about" className="py-16 sm:py-24 bg-dark-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-10 lg:gap-16 items-center">
          <motion.div 
            {...fadeIn}
            className="w-full md:w-1/2"
          >
            <div className="relative aspect-square sm:aspect-video lg:aspect-[4/5] rounded-3xl overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1593305841991-05c297ba4575?q=80&w=1957&auto=format&fit=crop" 
                alt="Gamers playing at Zorba Game Zone" 
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 border-2 border-brand-500/20 rounded-3xl m-4 pointer-events-none"></div>
              <div className="absolute bottom-8 right-8 bg-brand-500 text-white p-6 rounded-2xl shadow-xl backdrop-blur-sm">
                <div className="text-4xl font-bold mb-1"><Counter end={5} suffix="+" /></div>
                <div className="text-sm font-medium text-brand-100">Years of Gaming<br/>Excellence</div>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            {...fadeIn}
            className="w-full md:w-1/2 space-y-6 sm:space-y-8"
          >
            <div>
              <h2 className="text-brand-500 font-medium tracking-wide uppercase text-sm mb-2">Our Story</h2>
              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white leading-tight mb-6">
                More than just a cafe. A community for <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-accent-500">real gamers</span>.
              </h3>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-6">
                Located in the heart of Vastrapur, Zorba Game Zone was built by gamers, for gamers. We provide a top-tier environment where casual players and esports enthusiasts alike can thrive.
              </p>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
                With cutting-edge hardware, ergonomic seating, and lightning-fast internet, every detail is optimized for your performance and comfort. Join our community and elevate your game.
              </p>
            </div>

            {/* Trust Badges */}
            <div className="pt-8 border-t border-dark-700 flex flex-wrap gap-8 items-center">
              <div className="flex items-center gap-2 text-slate-300 font-medium">
                <Target className="w-5 h-5 text-brand-500" /> Professional Gear
              </div>
              <div className="flex items-center gap-2 text-slate-300 font-medium">
                <Zap className="w-5 h-5 text-brand-500" /> Zero Latency
              </div>
              <div className="flex items-center gap-2 text-slate-300 font-medium">
                <Clock className="w-5 h-5 text-brand-500" /> 24/7 Access
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "PC Gaming Setup",
      desc: "RTX 40-series GPUs, 240Hz monitors, and mechanical peripherals for the ultimate competitive edge.",
      icon: <MonitorPlay className="w-8 h-8" />,
      tags: ["Esports Ready", "240Hz", "RTX 4080"]
    },
    {
      title: "Console Lounge",
      desc: "Relax on plush sofas with our PS5 setups, perfect for FIFA, fighting games, and couch co-op.",
      icon: <Gamepad2 className="w-8 h-8" />,
      tags: ["PS5", "4K TV", "Multiplayer"],
      popular: true
    },
    {
      title: "Tournaments",
      desc: "Weekly LAN events and esports tournaments with prize pools for Valorant, CS2, and FIFA.",
      icon: <Trophy className="w-8 h-8" />,
      tags: ["Prize Pool", "Community", "Live Stream"]
    }
  ];

  return (
    <section id="services" className="py-16 sm:py-24 bg-dark-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 {...fadeIn} className="text-brand-500 font-medium tracking-wide uppercase text-sm mb-2">What We Offer</motion.h2>
          <motion.h3 {...fadeIn} className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white mb-6">Premium Gaming Facilities</motion.h3>
          <motion.p {...fadeIn} className="text-slate-300 text-lg">Everything you need to dominate the leaderboard or just chill with friends.</motion.p>
        </div>

        <motion.div 
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, i) => (
            <motion.div
              key={i}
              variants={fadeIn}
              whileHover={{ y: -8, scale: 1.02 }}
              className="relative bg-dark-900 border border-dark-700 p-8 rounded-2xl transition-all hover:border-brand-500/50 hover:shadow-[0_0_30px_rgba(139,92,246,0.15)] will-change-transform"
            >
              {service.popular && (
                <div className="absolute top-0 right-8 -translate-y-1/2">
                  <span className="bg-brand-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    Most Popular
                  </span>
                </div>
              )}
              <div className="w-16 h-16 bg-dark-800 rounded-xl flex items-center justify-center text-brand-400 mb-6">
                {service.icon}
              </div>
              <h4 className="text-2xl font-bold text-white mb-4">{service.title}</h4>
              <p className="text-slate-400 mb-8 leading-relaxed">
                {service.desc}
              </p>
              <div className="flex flex-wrap gap-2">
                {service.tags.map((tag, j) => (
                  <span key={j} className="text-xs font-medium text-brand-300 bg-brand-500/10 px-3 py-1 rounded-full border border-brand-500/20">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const Pricing = () => {
  const plans = [
    {
      name: "Basic Access",
      price: "100",
      period: "/hour",
      desc: "Perfect for quick sessions",
      features: ["Standard PC Setup", "144Hz Monitor", "Basic Member Support"],
      cta: "Book Now"
    },
    {
      name: "Pro Gamer",
      price: "800",
      period: "/10 hours",
      desc: "Best value for regulars",
      features: ["Premium VIP Setup", "240Hz Monitor", "Priority Booking", "Free 1 Beverage"],
      cta: "Get VIP Pass",
      highlight: true
    },
    {
      name: "Console Pass",
      price: "150",
      period: "/hour",
      desc: "Chill on the couch",
      features: ["PS5 Access", "2 Controllers", "4K Display", "Latest Games Library"],
      cta: "Book Couch"
    }
  ];

  return (
    <section id="pricing" className="py-16 sm:py-24 bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 {...fadeIn} className="text-brand-500 font-medium tracking-wide uppercase text-sm mb-2">Pricing Plans</motion.h2>
          <motion.h3 {...fadeIn} className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white mb-6">Play More, Pay Less</motion.h3>
          <motion.p {...fadeIn} className="text-slate-300 text-lg">Choose the perfect package for your gaming needs. All packages include access to our high-speed network.</motion.p>
        </div>

        <motion.div 
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center"
        >
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              variants={fadeIn}
              className={`relative bg-dark-800 rounded-3xl p-8 border ${
                plan.highlight 
                  ? 'border-brand-500 shadow-[0_0_40px_rgba(139,92,246,0.2)] md:scale-105 z-10' 
                  : 'border-dark-700'
              }`}
            >
              {plan.highlight && (
                <div className="absolute top-0 inset-x-0 flex justify-center -translate-y-1/2">
                  <span className="bg-brand-500 text-white text-sm font-bold px-4 py-1.5 rounded-full">
                    Best Value
                  </span>
                </div>
              )}
              <div className="text-center mb-8">
                <h4 className="text-xl font-bold text-white mb-2">{plan.name}</h4>
                <p className="text-slate-400 text-sm mb-6">{plan.desc}</p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-2xl font-bold text-slate-300">₹</span>
                  <span className="text-5xl font-display font-bold text-white">{plan.price}</span>
                  <span className="text-slate-400">{plan.period}</span>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                {plan.features.map((feature, j) => (
                  <div key={j} className="flex items-center gap-3">
                    <CheckCircle2 className={`w-5 h-5 ${plan.highlight ? 'text-brand-400' : 'text-slate-500'}`} />
                    <span className="text-slate-300 text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={`w-full py-4 rounded-xl font-medium text-sm transition-colors min-h-[44px] ${
                  plan.highlight
                    ? 'bg-brand-500 hover:bg-brand-600 text-white'
                    : 'bg-dark-700 hover:bg-dark-600 text-white'
                }`}
              >
                {plan.cta}
              </motion.button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const Gallery = () => {
  const images = [
    {
      url: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070&auto=format&fit=crop",
      alt: "Retro and Modern Gaming Fusion"
    },
    {
      url: "https://images.unsplash.com/photo-1624138784614-87fd1b6528f8?q=80&w=2066&auto=format&fit=crop",
      alt: "Esports Arena Setup"
    },
    {
      url: "https://images.unsplash.com/photo-1542751110-97427bbecf20?q=80&w=2069&auto=format&fit=crop",
      alt: "Pro Gaming Gear"
    },
    {
      url: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=2070&auto=format&fit=crop",
      alt: "Community Gaming Session"
    }
  ];

  return (
    <section id="gallery" className="py-16 sm:py-24 bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 {...fadeIn} className="text-brand-500 font-medium tracking-wide uppercase text-sm mb-2">Inside Zorba</motion.h2>
          <motion.h3 {...fadeIn} className="text-3xl sm:text-4xl font-display font-bold text-white mb-4">Our Gallery</motion.h3>
        </div>

        <motion.div 
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {images.map((img, i) => (
            <motion.div
              key={i}
              variants={fadeIn}
              whileHover={{ scale: 1.02 }}
              className="relative aspect-video rounded-2xl overflow-hidden group"
            >
              <img 
                src={img.url} 
                alt={img.alt} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <p className="text-white font-medium">{img.alt}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const SocialProof = () => {
  const testimonials = [
    {
      name: "Rahul M.",
      text: "Best gaming zone in Vastrapur hands down. The PCs are incredibly fast, no lag during intense Valorant matches. The chairs are super comfortable for long sessions.",
      rating: 5
    },
    {
      name: "Aisha K.",
      text: "Love the PS5 lounge setup! It's our go-to spot for weekend FIFA tournaments with friends. The vibe is always energetic and the staff is super friendly.",
      rating: 5
    },
    {
      name: "Karan P.",
      text: "Ping is amazing, never had an issue. It's clean, well-maintained, and the community here is great. Highly recommend to any serious gamer in Ahmedabad.",
      rating: 5
    }
  ];

  return (
    <section className="py-16 sm:py-24 bg-dark-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 {...fadeIn} className="text-3xl sm:text-4xl font-display font-bold text-white mb-4">What Gamers Say</motion.h2>
          <motion.p {...fadeIn} className="text-slate-400 text-lg">Join 5,000+ satisfied players.</motion.p>
        </div>

        <motion.div 
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              variants={fadeIn}
              className="bg-dark-900 border border-dark-700 p-8 rounded-2xl"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(t.rating)].map((_, j) => (
                  <Star key={j} className="w-5 h-5 fill-brand-500 text-brand-500" />
                ))}
              </div>
              <p className="text-slate-300 leading-relaxed mb-6 italic">"{t.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-dark-700 flex items-center justify-center text-brand-400 font-bold text-sm">
                  {t.name.charAt(0)}
                </div>
                <span className="text-white font-medium">{t.name}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-16 sm:py-24 bg-dark-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-12 lg:gap-16">
          <motion.div {...fadeIn} className="w-full md:w-1/2">
            <h2 className="text-brand-500 font-medium tracking-wide uppercase text-sm mb-2">Contact Us</h2>
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white mb-6">Ready to play?</h3>
            <p className="text-slate-300 text-lg mb-10">
              Book your station, ask a question, or just say hi. We're always here for the community.
            </p>

            <div className="space-y-6">
              <a href="https://maps.google.com/?q=203,+Sandesh+Press+Rd,+Vastrapur,+Ahmedabad" target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 p-4 rounded-xl hover:bg-dark-800 transition-colors group">
                <div className="w-12 h-12 bg-dark-800 group-hover:bg-brand-500/10 rounded-full flex items-center justify-center shrink-0 transition-colors">
                  <MapPin className="w-6 h-6 text-brand-400" />
                </div>
                <div>
                  <h4 className="text-white font-medium text-lg mb-1">Visit Us</h4>
                  <p className="text-slate-400">203, Sandesh Press Rd, Vastrapur<br/>Ahmedabad, Gujarat 380054</p>
                </div>
              </a>
              
              <a href="tel:+919722129122" className="flex items-start gap-4 p-4 rounded-xl hover:bg-dark-800 transition-colors group">
                <div className="w-12 h-12 bg-dark-800 group-hover:bg-brand-500/10 rounded-full flex items-center justify-center shrink-0 transition-colors">
                  <Phone className="w-6 h-6 text-brand-400" />
                </div>
                <div>
                  <h4 className="text-white font-medium text-lg mb-1">Call Us</h4>
                  <p className="text-slate-400">+91 97221 29122</p>
                </div>
              </a>

              <a href="mailto:hello@zorbagamezone.com" className="flex items-start gap-4 p-4 rounded-xl hover:bg-dark-800 transition-colors group">
                <div className="w-12 h-12 bg-dark-800 group-hover:bg-brand-500/10 rounded-full flex items-center justify-center shrink-0 transition-colors">
                  <Mail className="w-6 h-6 text-brand-400" />
                </div>
                <div>
                  <h4 className="text-white font-medium text-lg mb-1">Email Us</h4>
                  <p className="text-slate-400">hello@zorbagamezone.com</p>
                </div>
              </a>
            </div>
          </motion.div>

          <motion.div {...fadeIn} className="w-full md:w-1/2">
            <div className="bg-dark-800 p-8 rounded-3xl border border-dark-700">
              <h4 className="text-2xl font-bold text-white mb-6">Send a Message</h4>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-slate-300">Name</label>
                    <input type="text" className="w-full bg-dark-900 border border-dark-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors" placeholder="John Doe" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-slate-300">Phone</label>
                    <input type="tel" className="w-full bg-dark-900 border border-dark-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors" placeholder="+91 00000 00000" />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-300">Email</label>
                  <input type="email" className="w-full bg-dark-900 border border-dark-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors" placeholder="john@example.com" />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-300">Message</label>
                  <textarea rows="4" className="w-full bg-dark-900 border border-dark-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors resize-none" placeholder="How can we help you?"></textarea>
                </div>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => alert('Form submission handled here.')}
                  className="w-full py-4 bg-brand-500 hover:bg-brand-600 text-white rounded-xl font-medium text-center cursor-pointer transition-colors mt-6"
                >
                  Send Message
                </motion.div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-dark-950 pt-20 pb-10 border-t border-dark-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8 mb-16">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-brand-500 rounded-xl flex items-center justify-center">
                <Gamepad2 className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-display font-bold text-white tracking-tight">
                Zorba<span className="text-brand-500">.</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm mb-8">
              Ahmedabad's premium gaming destination. Top-tier hardware, blazing fast internet, and a community of passionate gamers. Level up your game with us.
            </p>
            <div className="flex items-center gap-4">
              <a href="https://www.instagram.com/zorba_game_zone" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-dark-800 flex items-center justify-center text-slate-400 hover:bg-brand-500 hover:text-white transition-all">
                <Instagram className="w-5 h-5" />
                <span className="sr-only">Instagram</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-dark-800 flex items-center justify-center text-slate-400 hover:bg-brand-500 hover:text-white transition-all">
                <Facebook className="w-5 h-5" />
                <span className="sr-only">Facebook</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-dark-800 flex items-center justify-center text-slate-400 hover:bg-brand-500 hover:text-white transition-all">
                <Twitter className="w-5 h-5" />
                <span className="sr-only">Twitter</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#home" className="text-slate-400 hover:text-brand-400 transition-colors text-sm">Home</a></li>
              <li><a href="#about" className="text-slate-400 hover:text-brand-400 transition-colors text-sm">About Us</a></li>
              <li><a href="#services" className="text-slate-400 hover:text-brand-400 transition-colors text-sm">Services & Setup</a></li>
              <li><a href="#pricing" className="text-slate-400 hover:text-brand-400 transition-colors text-sm">Pricing Plans</a></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Contact Details</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-slate-400 text-sm">
                <MapPin className="w-5 h-5 shrink-0 text-brand-500" />
                <span>203, Sandesh Press Rd, Vastrapur, Ahmedabad, Gujarat 380054</span>
              </li>
              <li className="flex items-center gap-3 text-slate-400 text-sm">
                <Phone className="w-5 h-5 shrink-0 text-brand-500" />
                <a href="tel:+919722129122" className="hover:text-white transition-colors">+91 97221 29122</a>
              </li>
              <li className="flex items-center gap-3 text-slate-400 text-sm">
                <Mail className="w-5 h-5 shrink-0 text-brand-500" />
                <a href="mailto:hello@zorbagamezone.com" className="hover:text-white transition-colors">hello@zorbagamezone.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-dark-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-xs">
            © {new Date().getFullYear()} Zorba Game Zone. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-xs text-slate-500">
            <a href="#" className="hover:text-slate-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    document.querySelectorAll('section[id]').forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-dark-900 selection:bg-brand-500 selection:text-white font-sans text-slate-200">
      <Navbar activeSection={activeSection} />
      <main>
        <Hero />
        <SectionDivider />
        <About />
        <SectionDivider />
        <Services />
        <SectionDivider />
        <Pricing />
        <SectionDivider />
        <Gallery />
        <SectionDivider />
        <SocialProof />
        <SectionDivider />
        <Contact />
      </main>
      <Footer />
      <Analytics />
    </div>
  );
}

export default App;
