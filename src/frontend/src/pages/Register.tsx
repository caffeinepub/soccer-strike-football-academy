import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useInternetIdentity } from "@/hooks/useInternetIdentity";
import { useCreatePlayer, useSaveProfile } from "@/hooks/useQueries";
import { useNavigate } from "@tanstack/react-router";
import { Loader2, UserPlus } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { PlayerStatus, Position } from "../backend";

export default function Register() {
  const navigate = useNavigate();
  const { identity, login, isLoggingIn } = useInternetIdentity();
  const isAuthenticated = !!identity;
  const createPlayer = useCreatePlayer();
  const saveProfile = useSaveProfile();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    age: "",
    position: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated) {
      login();
      return;
    }
    if (!form.name || !form.email || !form.position || !form.age) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setIsSubmitting(true);
    try {
      const now = new Date().toISOString();
      const id = crypto.randomUUID();
      await Promise.all([
        saveProfile.mutateAsync({
          name: form.name,
          email: form.email,
          phone: form.phone || undefined,
          age: BigInt(Number.parseInt(form.age)),
          joinDate: now,
          role: "user",
          position: form.position as Position,
        }),
        createPlayer.mutateAsync({
          id,
          name: form.name,
          email: form.email,
          phone: form.phone || "",
          age: BigInt(Number.parseInt(form.age)),
          position: form.position as Position,
          status: PlayerStatus.pending,
          joinDate: now,
        }),
      ]);
      toast.success(
        "Registration successful! Your application is under review.",
      );
      navigate({ to: "/" });
    } catch {
      toast.error("Registration failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-muted py-16">
      <div className="container mx-auto px-4 max-w-lg">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-center mb-8">
            <Badge className="bg-primary/10 text-primary mb-3">Join Us</Badge>
            <h1 className="font-display font-black text-4xl text-foreground mb-2">
              Register for the <span className="text-primary">Academy</span>
            </h1>
            <p className="text-muted-foreground">
              {!isAuthenticated
                ? "Connect your Internet Identity first, then complete your player profile."
                : "Complete your player profile below."}
            </p>
          </div>

          <Card className="shadow-royal">
            <CardHeader>
              <CardTitle className="font-display flex items-center gap-2">
                <UserPlus className="h-5 w-5 text-primary" />
                Player Registration
              </CardTitle>
              <CardDescription>
                {!isAuthenticated
                  ? "Step 1: Connect with Internet Identity. Step 2: Fill your profile."
                  : "You're connected! Fill in your details below."}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {!isAuthenticated ? (
                <div className="text-center py-6">
                  <div className="text-5xl mb-4">🔐</div>
                  <p className="text-muted-foreground mb-6 text-sm">
                    Internet Identity provides secure, passwordless
                    authentication on the Internet Computer.
                  </p>
                  <Button
                    onClick={login}
                    disabled={isLoggingIn}
                    className="bg-primary text-primary-foreground hover:bg-primary/90 w-full font-semibold"
                  >
                    {isLoggingIn ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />{" "}
                        Connecting...
                      </>
                    ) : (
                      "Connect with Internet Identity"
                    )}
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      placeholder="e.g. Marcus Johnson"
                      required
                      data-ocid="register.name_input"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      placeholder="you@example.com"
                      required
                      data-ocid="register.email_input"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="phone">Phone</Label>
                      <Input
                        id="phone"
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                        placeholder="+1 555 0000"
                      />
                    </div>
                    <div>
                      <Label htmlFor="age">Age *</Label>
                      <Input
                        id="age"
                        type="number"
                        min="5"
                        max="50"
                        value={form.age}
                        onChange={(e) =>
                          setForm({ ...form, age: e.target.value })
                        }
                        placeholder="e.g. 16"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <Label>Preferred Position *</Label>
                    <Select
                      value={form.position}
                      onValueChange={(v) => setForm({ ...form, position: v })}
                    >
                      <SelectTrigger data-ocid="register.position_select">
                        <SelectValue placeholder="Select position" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value={Position.goalkeeper}>
                          Goalkeeper
                        </SelectItem>
                        <SelectItem value={Position.defender}>
                          Defender
                        </SelectItem>
                        <SelectItem value={Position.midfielder}>
                          Midfielder
                        </SelectItem>
                        <SelectItem value={Position.forward}>
                          Forward
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 font-bold"
                    data-ocid="register.submit_button"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />{" "}
                        Submitting...
                      </>
                    ) : (
                      "Submit Registration"
                    )}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
