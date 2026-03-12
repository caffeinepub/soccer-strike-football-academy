import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Award, Heart, Star, Target, Users, Zap } from "lucide-react";
import { motion } from "motion/react";

const values = [
  {
    icon: Target,
    title: "Excellence",
    desc: "We push every player to reach their maximum potential through focused, structured training.",
  },
  {
    icon: Heart,
    title: "Passion",
    desc: "Football is more than a sport — it's a way of life. We instill love for the game in every session.",
  },
  {
    icon: Users,
    title: "Teamwork",
    desc: "Champions are built through trust, collaboration, and respect for teammates and opponents.",
  },
  {
    icon: Award,
    title: "Discipline",
    desc: "Success on the pitch starts with discipline in daily habits, mindset, and preparation.",
  },
  {
    icon: Star,
    title: "Growth",
    desc: "Continuous improvement in skills, fitness, and football intelligence defines our coaching philosophy.",
  },
  {
    icon: Zap,
    title: "Innovation",
    desc: "We use modern methods and data-driven insights to deliver cutting-edge training programs.",
  },
];

const coaches = [
  {
    name: "Nooruddin Shaikh",
    role: "Head Coach",
    position: "Former Professional Forward",
    exp: "10 years",
  },
  {
    name: "Juneid Shaikh",
    role: "Goalkeeping Coach",
    position: "Goalkeeping Specialist",
    exp: "8 years",
  },
  {
    name: "Amil Nazir Khan",
    role: "Fitness & Conditioning",
    position: "AFFA D-Licensed",
    exp: "5 years",
  },
  {
    name: "Nikhat Ansar Khan",
    role: "Youth Development",
    position: "Junior Academy Specialist",
    exp: "3 years",
  },
];

export default function About() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-primary py-20">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="bg-secondary text-secondary-foreground mb-4">
              Our Story
            </Badge>
            <h1 className="font-display font-black text-5xl text-white mb-4">
              About <span className="text-secondary">Soccer Strike</span>
            </h1>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">
              Over 8 years of developing players, building character, and
              creating champions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Badge className="bg-primary/10 text-primary mb-3">
                Est. 2018
              </Badge>
              <h2 className="font-display font-black text-4xl text-foreground mb-6">
                A Legacy of <span className="text-primary">Champions</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Soccer Strike Football Academy was founded in 2018 with a
                singular vision: to create an environment where passionate young
                players could grow into complete footballers. From humble
                beginnings with just one training ground and 20 players, we've
                grown into one of the region's most respected academies.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Over the years, we've produced players who've gone on to
                represent national teams, play in professional leagues, and
                serve as coaches and mentors themselves — carrying the Soccer
                Strike ethos forward.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our holistic approach addresses not just technical and tactical
                skills, but physical fitness, mental resilience, and character
                development. We believe a great footballer is, first and
                foremost, a great person.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-primary rounded-xl p-6 text-center">
                  <div className="font-display font-black text-4xl text-secondary">
                    500+
                  </div>
                  <div className="text-primary-foreground/70 text-sm mt-1">
                    Players Trained
                  </div>
                </div>
                <div className="bg-secondary rounded-xl p-6 text-center">
                  <div className="font-display font-black text-4xl text-secondary-foreground">
                    30+
                  </div>
                  <div className="text-secondary-foreground/70 text-sm mt-1">
                    Trophies Won
                  </div>
                </div>
                <div className="bg-secondary rounded-xl p-6 text-center">
                  <div className="font-display font-black text-4xl text-secondary-foreground">
                    5+
                  </div>
                  <div className="text-secondary-foreground/70 text-sm mt-1">
                    Expert Coaches
                  </div>
                </div>
                <div className="bg-primary rounded-xl p-6 text-center">
                  <div className="font-display font-black text-4xl text-secondary">
                    8+
                  </div>
                  <div className="text-primary-foreground/70 text-sm mt-1">
                    Years Excellence
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="bg-primary/10 text-primary mb-3">
              What We Stand For
            </Badge>
            <h2 className="font-display font-black text-4xl text-foreground">
              Our <span className="text-primary">Mission & Values</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((val, i) => (
              <motion.div
                key={val.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <Card className="h-full hover:shadow-royal transition-shadow">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <val.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-display font-bold text-lg text-foreground mb-2">
                      {val.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {val.desc}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Coaching Staff */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="bg-primary/10 text-primary mb-3">The Team</Badge>
            <h2 className="font-display font-black text-4xl text-foreground">
              Meet Our <span className="text-primary">Coaches</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {coaches.map((coach, i) => (
              <motion.div
                key={coach.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="text-center hover:shadow-royal transition-shadow">
                  <CardContent className="p-6">
                    <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 text-3xl">
                      ⚽
                    </div>
                    <h3 className="font-display font-bold text-foreground">
                      {coach.name}
                    </h3>
                    <Badge className="bg-secondary text-secondary-foreground mt-1 mb-2 text-xs">
                      {coach.role}
                    </Badge>
                    <p className="text-muted-foreground text-xs">
                      {coach.position}
                    </p>
                    <p className="text-muted-foreground text-xs mt-1">
                      {coach.exp} experience
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-primary py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display font-black text-4xl text-white mb-2">
              Why Choose <span className="text-secondary">Soccer Strike?</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "World-Class Facilities",
                desc: "Full-size pitches, gym, video analysis room, and modern changing facilities.",
              },
              {
                title: "Proven Methodology",
                desc: "UEFA-aligned curriculum adapted for all age groups and skill levels.",
              },
              {
                title: "Small Group Sizes",
                desc: "Maximum 15 players per coach ratio ensures individual attention and rapid progress.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/10 rounded-xl p-6 text-center"
              >
                <h3 className="font-display font-bold text-secondary text-xl mb-3">
                  {item.title}
                </h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
