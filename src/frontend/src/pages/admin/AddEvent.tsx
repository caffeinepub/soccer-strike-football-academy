import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useCreateEvent } from "@/hooks/useQueries";
import { CalendarPlus, Loader2 } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { EventCategory } from "../../backend";

export default function AddEvent() {
  const createEvent = useCreateEvent();
  const [form, setForm] = useState({
    title: "",
    description: "",
    date: "",
    location: "",
    category: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.date || !form.location || !form.category) {
      toast.error("Please fill in all required fields.");
      return;
    }
    try {
      await createEvent.mutateAsync({
        id: crypto.randomUUID(),
        title: form.title,
        description: form.description,
        date: form.date,
        location: form.location,
        category: form.category as EventCategory,
      });
      toast.success("Event created successfully!");
      setForm({
        title: "",
        description: "",
        date: "",
        location: "",
        category: "",
      });
    } catch {
      toast.error("Failed to create event.");
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-display font-black text-3xl text-foreground">
          Add Event
        </h1>
        <p className="text-muted-foreground text-sm">
          Create a new event for the academy calendar.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-xl"
      >
        <Card className="shadow-royal">
          <CardHeader>
            <CardTitle className="font-display flex items-center gap-2">
              <CalendarPlus className="h-5 w-5 text-primary" />
              New Event Details
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="title">Event Title *</Label>
                <Input
                  id="title"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. Summer Training Camp"
                  data-ocid="add_event.title_input"
                  required
                />
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  placeholder="Event description..."
                  rows={3}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="date">Date *</Label>
                  <Input
                    id="date"
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label>Category *</Label>
                  <Select
                    value={form.category}
                    onValueChange={(v) => setForm({ ...form, category: v })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value={EventCategory.training}>
                        Training
                      </SelectItem>
                      <SelectItem value={EventCategory.match}>Match</SelectItem>
                      <SelectItem value={EventCategory.tournament}>
                        Tournament
                      </SelectItem>
                      <SelectItem value={EventCategory.camp}>Camp</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label htmlFor="location">Location *</Label>
                <Input
                  id="location"
                  value={form.location}
                  onChange={(e) =>
                    setForm({ ...form, location: e.target.value })
                  }
                  placeholder="e.g. Main Academy Ground"
                  required
                />
              </div>
              <Button
                type="submit"
                disabled={createEvent.isPending}
                className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 font-bold"
                data-ocid="add_event.submit_button"
              >
                {createEvent.isPending ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />{" "}
                    Creating...
                  </>
                ) : (
                  "Create Event"
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
