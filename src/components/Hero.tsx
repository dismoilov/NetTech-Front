import { ArrowRight, Network, Shield, Server, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-bg.jpg";
import { useLanguage } from "@/contexts/LanguageContext";

const Hero = () => {
  const { t } = useLanguage();
  const features = [
    { icon: Network, text: t.hero.features[0] },
    { icon: Shield, text: t.hero.features[1] },
    { icon: Server, text: t.hero.features[2] },
    { icon: Zap, text: t.hero.features[3] },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 md:pt-16">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="NetTech Hero Background"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-background/80" />
      </div>

      {/* Animated gradient overlay */}
      <div className="absolute inset-0 gradient-hero opacity-50 z-0" />

      {/* Content */}
      <div className="container mx-auto px-4 z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 mb-8 mt-4 animate-fade-in-up">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm font-medium text-primary">{t.hero.title}
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in-up [animation-delay:0.1s] opacity-0">
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              NetTech
            </span>
            <br />
            <span className="text-foreground">
              {t.hero.tagline}
            </span>
          </h1>

          {/* Description */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto animate-fade-in-up [animation-delay:0.2s] opacity-0">
            {t.hero.subtitle}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-fade-in-up [animation-delay:0.3s] opacity-0">
            <Link to="/contact">
              <Button size="lg" className="bg-gradient-primary text-black shadow-glow hover:opacity-90 transition-smooth group">
                <span className="group-hover:text-white transition-smooth">{t.hero.cta1}</span>
                <ArrowRight className="ml-2 w-5 h-5 group-hover:text-white transition-smooth" />
              </Button>
            </Link>
            <Link to="/services">
              <Button size="lg" variant="outline" className="border-primary/20">
                {t.hero.cta2}
              </Button>
            </Link>
          </div>

          {/* Feature Pills */}
          <div className="flex flex-wrap gap-4 justify-center mt-4 animate-fade-in-up [animation-delay:0.4s] opacity-0">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-card/50 backdrop-blur-sm border border-border shadow-card hover:shadow-elegant transition-smooth hover:scale-105"
              >
                <feature.icon className="w-5 h-5 text-primary" />
                <span className="font-medium text-sm">{feature.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating decoration */}
      <div className="absolute top-1/4 right-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 left-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl animate-float [animation-delay:1s]" />
    </section>
  );
};

export default Hero;