import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useUpcomingEvents } from "@/hooks/useQueries";
import { Link } from "@tanstack/react-router";
import { ChevronRight, Clock, Shield, Star, Trophy, Users } from "lucide-react";
import { motion } from "motion/react";

const stats = [
  { icon: Users, value: "500+", label: "Players Trained" },
  { icon: Clock, value: "8+", label: "Years Experience" },
  { icon: Trophy, value: "30+", label: "Trophies Won" },
  { icon: Star, value: "5+", label: "Expert Coaches" },
];

const categoryColors: Record<string, string> = {
  training: "bg-primary text-primary-foreground",
  match: "bg-secondary text-secondary-foreground",
  tournament: "bg-green-600 text-white",
  camp: "bg-orange-500 text-white",
};

export default function Home() {
  const { data: events, isLoading } = useUpcomingEvents();

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[520px] md:h-[600px] overflow-hidden">
        <img
          src="/assets/generated/hero-banner.dim_1200x500.jpg"
          alt="Soccer Strike Academy"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/75" />
        <div className="relative z-10 h-full flex items-center">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <Badge className="bg-secondary text-secondary-foreground mb-4 text-sm font-semibold px-3 py-1">
                ⚽ Welcome to Excellence
              </Badge>
              <h1 className="font-display font-black text-4xl md:text-6xl text-white leading-tight mb-4 max-w-3xl">
                Soccer Strike{" "}
                <span className="text-secondary">Football Academy</span>
              </h1>
              <p className="text-white/80 text-lg md:text-xl mb-8 max-w-xl font-body">
                Developing Champions On and Off the Pitch
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/register">
                  <Button
                    size="lg"
                    data-ocid="home.register_button"
                    className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-bold text-base px-8"
                  >
                    Register Now <ChevronRight className="ml-1 h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/about">
                  <Button
                    size="lg"
                    variant="outline"
                    data-ocid="home.learn_more_button"
                    className="border-white text-white hover:bg-white/10 font-bold text-base px-8"
                  >
                    Learn More
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-secondary">
        <div className="container mx-auto px-4 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center text-center py-2"
              >
                <stat.icon className="h-6 w-6 text-secondary-foreground/70 mb-1" />
                <div className="font-display font-black text-3xl text-secondary-foreground">
                  {stat.value}
                </div>
                <div className="text-secondary-foreground/70 text-sm font-body">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Teaser */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Badge className="bg-primary/10 text-primary mb-3">
                Our Story
              </Badge>
              <h2 className="font-display font-black text-4xl text-foreground mb-4">
                More Than Just a{" "}
                <span className="text-primary">Football Club</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Founded over 8 years ago, Soccer Strike Football Academy has
                been shaping the next generation of football stars. Our holistic
                approach combines world-class coaching with strong values,
                discipline, and teamwork.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                We welcome players of all ages and skill levels — from beginners
                taking their first kick to aspiring professionals aiming for the
                top.
              </p>
              <Link to="/about">
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold">
                  Discover Our Story <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="aspect-video rounded-xl overflow-hidden shadow-royal">
                <img
                  src="/assets/generated/gallery-training.dim_600x400.jpg"
                  alt="Academy Training"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-secondary rounded-xl p-4 shadow-lg">
                <div className="font-display font-black text-2xl text-secondary-foreground">
                  8+
                </div>
                <div className="text-secondary-foreground/70 text-xs font-body">
                  Years of Excellence
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="bg-primary/10 text-primary mb-3">What's On</Badge>
            <h2 className="font-display font-black text-4xl text-foreground">
              Upcoming <span className="text-primary">Events</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {isLoading
              ? Array.from({ length: 3 }, (_, i) => i).map((i) => (
                  <Card key={`evt-sk-${i}`} data-ocid="events.loading_state">
                    <CardContent className="p-6">
                      <Skeleton className="h-5 w-20 mb-3" />
                      <Skeleton className="h-6 w-full mb-2" />
                      <Skeleton className="h-4 w-3/4 mb-2" />
                      <Skeleton className="h-4 w-1/2" />
                    </CardContent>
                  </Card>
                ))
              : (events && events.length > 0
                  ? events.slice(0, 3)
                  : SAMPLE_EVENTS
                ).map((event, i) => (
                  <motion.div
                    key={event.id || i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <Card className="hover:shadow-royal transition-shadow h-full">
                      <CardContent className="p-6">
                        <Badge
                          className={`text-xs mb-3 ${categoryColors[event.category] || "bg-muted"}`}
                        >
                          {event.category.charAt(0).toUpperCase() +
                            event.category.slice(1)}
                        </Badge>
                        <h3 className="font-display font-bold text-lg text-foreground mb-2">
                          {event.title}
                        </h3>
                        <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
                          {event.description}
                        </p>
                        <div className="text-sm text-muted-foreground">
                          <div>
                            📅{" "}
                            {new Date(event.date).toLocaleDateString("en-US", {
                              dateStyle: "medium",
                            })}
                          </div>
                          <div className="mt-1">📍 {event.location}</div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/events">
              <Button
                variant="outline"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground font-semibold"
              >
                View All Events <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-20">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Shield className="h-12 w-12 text-secondary mx-auto mb-4" />
            <h2 className="font-display font-black text-4xl text-white mb-4">
              Ready to Join the <span className="text-secondary">Academy?</span>
            </h2>
            <p className="text-white/70 text-lg mb-8 max-w-md mx-auto">
              Take the first step toward becoming a champion. Register today and
              start your journey.
            </p>
            <Link to="/register">
              <Button
                size="lg"
                className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-bold text-base px-10"
              >
                Register Now
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

const SAMPLE_EVENTS = [
  {
    id: "s1",
    title: "Summer Training Camp 2026",
    description:
      "Intensive 5-day training camp covering all aspects of the game for players aged 8–18.",
    date: "2026-07-15",
    location: "Main Academy Ground",
    category: "camp",
  },
  {
    id: "s2",
    title: "Inter-Academy Championship",
    description:
      "Annual tournament featuring top academies from the region. Showcase your skills!",
    date: "2026-08-02",
    location: "City Stadium",
    category: "tournament",
  },
  {
    id: "s3",
    title: "Friday Night Training Match",
    description:
      "Weekly match practice open to all enrolled players. Competitive yet fun atmosphere.",
    date: "2026-06-20",
    location: "Training Pitch B",
    category: "match",
  },
];
