import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import type { Easing } from "framer-motion";
import { Dumbbell, Bot, TrendingUp, Target, ChevronRight, Zap } from "lucide-react";
import heroImage from "@/assets/hero-gym.jpg";

const features = [
  {
    icon: Target,
    title: "Personalized Plans",
    description: "AI-crafted workout routines tailored to your body, goals, and fitness level.",
  },
  {
    icon: Bot,
    title: "AI Fitness Coach",
    description: "Chat with our intelligent assistant for real-time guidance, tips, and motivation.",
  },
  {
    icon: TrendingUp,
    title: "Progress Tracking",
    description: "Monitor your gains with detailed workout logs and performance analytics.",
  },
  {
    icon: Zap,
    title: "Smart Recommendations",
    description: "Get exercise suggestions that evolve as you get stronger.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as Easing },
  }),
};

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="container flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <Dumbbell className="h-7 w-7 text-primary" />
            <span className="font-heading text-xl font-bold tracking-tight">AB-Gym</span>
          </Link>
          <div className="flex items-center gap-3">
            <Button variant="ghost" asChild>
              <Link to="/login">Log in</Link>
            </Button>
            <Button variant="hero" asChild>
              <Link to="/signup">Get Started</Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative flex min-h-screen items-center overflow-hidden pt-16">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Modern gym interior" className="h-full w-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/40" />
        </div>
        <div className="container relative z-10">
          <motion.div
            className="max-w-2xl"
            initial="hidden"
            animate="visible"
          >
            <motion.p
              custom={0}
              variants={fadeUp}
              className="mb-4 font-heading text-sm font-semibold uppercase tracking-[0.2em] text-primary"
            >
              AI-Powered Fitness
            </motion.p>
            <motion.h1
              custom={1}
              variants={fadeUp}
              className="mb-6 font-heading text-5xl font-bold leading-tight tracking-tight md:text-7xl"
            >
              Train Smarter.{" "}
              <span className="text-gradient">Get Stronger.</span>
            </motion.h1>
            <motion.p
              custom={2}
              variants={fadeUp}
              className="mb-8 max-w-lg text-lg text-muted-foreground"
            >
              AB-Gym uses artificial intelligence to create personalized workout plans, 
              track your progress, and coach you to your best physique.
            </motion.p>
            <motion.div custom={3} variants={fadeUp} className="flex flex-wrap gap-4">
              <Button variant="hero" size="lg" asChild>
                <Link to="/signup">
                  Start Free <ChevronRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="heroOutline" size="lg" asChild>
                <Link to="/login">I have an account</Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-border py-24">
        <div className="container">
          <motion.div
            className="mb-16 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-heading text-3xl font-bold md:text-4xl">
              Everything You Need to <span className="text-gradient">Level Up</span>
            </h2>
            <p className="mx-auto mt-4 max-w-md text-muted-foreground">
              Powered by AI. Built for results. Designed for you.
            </p>
          </motion.div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="glass-card group rounded-xl p-6 transition-all hover:border-primary/30"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 font-heading text-lg font-semibold">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border py-24">
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card mx-auto max-w-2xl rounded-2xl p-12"
          >
            <Dumbbell className="mx-auto mb-6 h-12 w-12 text-primary animate-pulse-glow" />
            <h2 className="mb-4 font-heading text-3xl font-bold">Ready to Transform?</h2>
            <p className="mb-8 text-muted-foreground">
              Join AB-Gym today and let AI guide your fitness journey.
            </p>
            <Button variant="hero" size="lg" asChild>
              <Link to="/signup">Create Free Account <ChevronRight className="ml-1" /></Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Dumbbell className="h-4 w-4 text-primary" />
            <span className="font-heading font-semibold">AB-Gym</span>
          </div>
          <p>© 2026 AB-Gym. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
