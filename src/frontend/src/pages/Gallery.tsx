import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useGalleryItems } from "@/hooks/useQueries";
import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { GalleryItem } from "../backend";

const SAMPLE_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    title: "Training Sessions",
    description: "Players honing their skills in daily drills.",
    imageUrl: "/assets/generated/gallery-training.dim_600x400.jpg",
    category: "training",
  },
  {
    id: "g2",
    title: "Match Day",
    description: "Intense match action from our competitive fixtures.",
    imageUrl: "/assets/generated/gallery-match.dim_600x400.jpg",
    category: "match",
  },
  {
    id: "g3",
    title: "Tournaments",
    description: "Trophy celebrations from regional tournaments.",
    imageUrl: "/assets/generated/gallery-tournament.dim_600x400.jpg",
    category: "tournament",
  },
  {
    id: "g4",
    title: "Morning Warm-Up",
    description: "Pre-session warm-up routines on the main pitch.",
    imageUrl: "/assets/generated/gallery-training.dim_600x400.jpg",
    category: "training",
  },
  {
    id: "g5",
    title: "Cup Final",
    description: "The academy lifts the regional cup.",
    imageUrl: "/assets/generated/gallery-match.dim_600x400.jpg",
    category: "match",
  },
  {
    id: "g6",
    title: "Summer Camp",
    description: "Highlights from our summer training camp.",
    imageUrl: "/assets/generated/gallery-tournament.dim_600x400.jpg",
    category: "camp",
  },
];

export default function Gallery() {
  const { data: items, isLoading } = useGalleryItems();
  const [activeTab, setActiveTab] = useState("all");
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  const displayItems = items && items.length > 0 ? items : SAMPLE_ITEMS;
  const categories = [
    "all",
    ...Array.from(new Set(displayItems.map((i) => i.category))),
  ];
  const filtered =
    activeTab === "all"
      ? displayItems
      : displayItems.filter((i) => i.category === activeTab);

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
              Photo Gallery
            </Badge>
            <h1 className="font-display font-black text-5xl text-white mb-4">
              Our <span className="text-secondary">Gallery</span>
            </h1>
            <p className="text-white/70 text-lg max-w-xl mx-auto">
              Moments of brilliance, hard work, and triumph from Soccer Strike
              Academy.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 bg-muted">
        <div className="container mx-auto px-4">
          {/* Filter Tabs */}
          <div className="flex justify-center mb-8">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList>
                {categories.map((cat) => (
                  <TabsTrigger
                    key={cat}
                    value={cat}
                    data-ocid="gallery.filter_tab"
                    className="capitalize"
                  >
                    {cat === "all"
                      ? "All"
                      : cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>

          {/* Grid */}
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }, (_, i) => i).map((i) => (
                <Skeleton
                  key={i}
                  className="aspect-video rounded-xl"
                  data-ocid="gallery.loading_state"
                />
              ))}
            </div>
          ) : (
            <AnimatePresence mode="popLayout">
              <motion.div
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                layout
              >
                {filtered.map((item, i) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ delay: i * 0.05 }}
                    className="cursor-pointer group rounded-xl overflow-hidden shadow hover:shadow-royal transition-shadow"
                    onClick={() => setSelected(item)}
                  >
                    <div className="aspect-video relative">
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/40 transition-colors flex items-end p-4">
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                          <Badge className="bg-secondary text-secondary-foreground text-xs capitalize">
                            {item.category}
                          </Badge>
                          <div className="font-display font-bold text-white mt-1">
                            {item.title}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </section>

      {/* Lightbox */}
      <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
        <DialogContent className="max-w-3xl p-0 overflow-hidden">
          {selected && (
            <div>
              <img
                src={selected.imageUrl}
                alt={selected.title}
                className="w-full max-h-[70vh] object-cover"
              />
              <div className="p-6">
                <Badge className="bg-secondary text-secondary-foreground capitalize mb-2">
                  {selected.category}
                </Badge>
                <h3 className="font-display font-bold text-xl text-foreground">
                  {selected.title}
                </h3>
                <p className="text-muted-foreground text-sm mt-1">
                  {selected.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 bg-black/50 text-white rounded-full p-1 hover:bg-black/70"
                data-ocid="gallery.close_button"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
