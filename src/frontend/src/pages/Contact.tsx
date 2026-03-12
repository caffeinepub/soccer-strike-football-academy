import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useCreateMessage } from "@/hooks/useQueries";
import { Clock, Loader2, Mail, MapPin, Phone } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

const contactInfo = [
  {
    icon: MapPin,
    label: "Address",
    value: "Malad, West, Mumbai - 400095",
  },
  { icon: Phone, label: "Phone", value: "8655264020" },
  { icon: Mail, label: "Email", value: "info@soccerstrike.ac" },
  {
    icon: Clock,
    label: "Hours",
    value: "Tue & Thu: 6:00 PM - 7:00 PM",
  },
];

export default function Contact() {
  const createMessage = useCreateMessage();
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all required fields.");
      return;
    }
    try {
      await createMessage.mutateAsync({
        id: crypto.randomUUID(),
        name: form.name,
        email: form.email,
        subject: form.subject || "General Enquiry",
        message: form.message,
        isRead: false,
        timestamp: new Date().toISOString(),
      });
      toast.success("Message sent! We'll get back to you soon.");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      toast.error("Failed to send message. Please try again.");
    }
  };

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
              Get In Touch
            </Badge>
            <h1 className="font-display font-black text-5xl text-white mb-4">
              Contact <span className="text-secondary">Us</span>
            </h1>
            <p className="text-white/70 text-lg max-w-xl mx-auto">
              Have questions? We'd love to hear from you. Send us a message and
              we'll respond as soon as possible.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Card className="shadow-royal">
                <CardContent className="p-8">
                  <h2 className="font-display font-bold text-2xl text-foreground mb-6">
                    Send a Message
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name">Name *</Label>
                        <Input
                          id="name"
                          value={form.name}
                          onChange={(e) =>
                            setForm({ ...form, name: e.target.value })
                          }
                          placeholder="Your name"
                          data-ocid="contact.name_input"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={form.email}
                          onChange={(e) =>
                            setForm({ ...form, email: e.target.value })
                          }
                          placeholder="you@example.com"
                          data-ocid="contact.email_input"
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="subject">Subject</Label>
                      <Input
                        id="subject"
                        value={form.subject}
                        onChange={(e) =>
                          setForm({ ...form, subject: e.target.value })
                        }
                        placeholder="e.g. Enrollment Inquiry"
                        data-ocid="contact.subject_input"
                      />
                    </div>
                    <div>
                      <Label htmlFor="message">Message *</Label>
                      <Textarea
                        id="message"
                        value={form.message}
                        onChange={(e) =>
                          setForm({ ...form, message: e.target.value })
                        }
                        placeholder="Your message..."
                        rows={5}
                        data-ocid="contact.message_textarea"
                        required
                      />
                    </div>
                    <Button
                      type="submit"
                      disabled={createMessage.isPending}
                      className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 font-bold"
                      data-ocid="contact.submit_button"
                    >
                      {createMessage.isPending ? (
                        <>
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />{" "}
                          Sending...
                        </>
                      ) : (
                        "Send Message"
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>

            {/* Info */}
            <motion.div
              initial={{ opacity: 0, x: 32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div>
                <h2 className="font-display font-bold text-2xl text-foreground mb-6">
                  Academy Information
                </h2>
                <div className="space-y-4">
                  {contactInfo.map((item) => (
                    <div key={item.label} className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <item.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <div className="font-semibold text-sm text-foreground">
                          {item.label}
                        </div>
                        <div className="text-muted-foreground text-sm">
                          {item.value}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <Card className="bg-primary text-primary-foreground">
                <CardContent className="p-6">
                  <h3 className="font-display font-bold text-secondary text-lg mb-2">
                    Want to visit?
                  </h3>
                  <p className="text-primary-foreground/80 text-sm mb-4">
                    Come see our facilities in person! We offer free trial
                    sessions. Contact us to schedule your visit.
                  </p>
                  <Badge className="bg-secondary text-secondary-foreground">
                    Free Trial Sessions Available
                  </Badge>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
