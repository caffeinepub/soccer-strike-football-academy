import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useEvents } from "@/hooks/useQueries";
import { CalendarDays, MapPin } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const categoryColors: Record<string, string> = {
  training: "bg-primary text-primary-foreground",
  match: "bg-secondary text-secondary-foreground",
  tournament: "bg-green-600 text-white",
  camp: "bg-orange-500 text-white",
};

const SAMPLE_EVENTS = [
  {
    id: "e1",
    title: "Summer Intensive Training Camp",
    date: "2026-07-10",
    description:
      "5-day camp for players aged 8–18. Covering technical skills, tactical awareness, and match fitness.",
    category: "camp",
    location: "Main Academy Ground",
  },
  {
    id: "e2",
    title: "Regional Under-16 Championship",
    date: "2026-08-05",
    description:
      "Competitive tournament against top regional academies. Scouted by professional clubs.",
    category: "tournament",
    location: "City Stadium, East Wing",
  },
  {
    id: "e3",
    title: "Friday Evening Match Practice",
    date: "2026-06-21",
    description:
      "Weekly match sessions open to all enrolled players. Build match fitness and competitive instincts.",
    category: "match",
    location: "Training Pitch B",
  },
  {
    id: "e4",
    title: "Advanced Midfield Masterclass",
    date: "2026-06-28",
    description:
      "Specialist session on positional play, pressing, and transitional movements for midfielders.",
    category: "training",
    location: "Coaching Suite 1",
  },
  {
    id: "e5",
    title: "Junior Academy Open Day",
    date: "2026-07-01",
    description:
      "Free trial day for new players aged 5–10. Meet our coaches and experience the academy.",
    category: "camp",
    location: "Junior Pitch",
  },
  {
    id: "e6",
    title: "Inter-Academy Derby Match",
    date: "2026-07-18",
    description:
      "Friendly derby against Northside FC Academy. Come support the team!",
    category: "match",
    location: "Home Ground",
  },
];

export default function Events() {
  const { data: events, isLoading } = useEvents();
  const [activeTab, setActiveTab] = useState("all");

  const displayEvents = events && events.length > 0 ? events : SAMPLE_EVENTS;
  const filtered =
    activeTab === "all"
      ? displayEvents
      : displayEvents.filter((e) => e.category === activeTab);

  return (
    <div>
      {/* Hero */}
      <section className="bg-primary py-20">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Badge className="bg-secondary text-secondary-foreground mb-4">
              Calendar
            </Badge>
            <h1 className="font-display font-black text-5xl text-white mb-4">
              Events & <span className="text-secondary">Schedule</span>
            </h1>
            <p className="text-white/70 text-lg max-w-xl mx-auto">
              Stay up to date with training sessions, matches, camps, and
              tournaments.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 bg-muted">
        <div className="container mx-auto px-4">
          {/* Tabs */}
          <div className="flex justify-center mb-8">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList>
                {["all", "training", "match", "tournament", "camp"].map(
                  (cat) => (
                    <TabsTrigger
                      key={cat}
                      value={cat}
                      data-ocid="events.filter_tab"
                      className="capitalize"
                    >
                      {cat === "all"
                        ? "All Events"
                        : cat.charAt(0).toUpperCase() + cat.slice(1)}
                    </TabsTrigger>
                  ),
                )}
              </TabsList>
            </Tabs>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }, (_, i) => i).map((i) => (
                <Card key={`evt-sk-${i}`}>
                  <CardContent className="p-6">
                    <Skeleton
                      className="h-5 w-24 mb-3"
                      data-ocid="events.loading_state"
                    />
                    <Skeleton className="h-6 w-full mb-2" />
                    <Skeleton className="h-4 w-3/4" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-16" data-ocid="events.empty_state">
              <div className="text-5xl mb-4">📅</div>
              <h3 className="font-display font-bold text-xl text-foreground mb-2">
                No events scheduled
              </h3>
              <p className="text-muted-foreground">
                Check back soon for upcoming{" "}
                {activeTab !== "all" ? activeTab : ""} events.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((event, i) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                >
                  <Card className="h-full hover:shadow-royal transition-shadow">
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
                      <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                        {event.description}
                      </p>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <CalendarDays className="h-4 w-4 text-primary" />
                          {new Date(event.date).toLocaleDateString("en-US", {
                            dateStyle: "full",
                          })}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <MapPin className="h-4 w-4 text-primary" />
                          {event.location}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
