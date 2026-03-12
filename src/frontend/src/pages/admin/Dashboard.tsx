import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useMarkMessageAsRead,
  useMessages,
  useStats,
} from "@/hooks/useQueries";
import {
  CalendarDays,
  CheckCircle,
  Mail,
  MessageSquare,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";

export default function AdminDashboard() {
  const { data: stats, isLoading: statsLoading } = useStats();
  const { data: messages, isLoading: messagesLoading } = useMessages();
  const markRead = useMarkMessageAsRead();

  const handleMarkRead = async (id: string) => {
    try {
      await markRead.mutateAsync(id);
      toast.success("Message marked as read.");
    } catch {
      toast.error("Failed to mark message.");
    }
  };

  const sortedMessages = messages
    ? [...messages].sort((a, b) =>
        a.isRead === b.isRead ? 0 : a.isRead ? 1 : -1,
      )
    : [];

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-display font-black text-3xl text-foreground">
          Dashboard
        </h1>
        <p className="text-muted-foreground text-sm">
          Overview of Soccer Strike Academy
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {statsLoading
          ? Array.from({ length: 3 }, (_, i) => i).map((i) => (
              <Card key={`stat-skeleton-${i}`} data-ocid="admin.loading_state">
                <CardContent className="p-6">
                  <Skeleton className="h-8 w-20 mb-2" />
                  <Skeleton className="h-4 w-32" />
                </CardContent>
              </Card>
            ))
          : [
              {
                label: "Total Players",
                value: stats?.totalPlayers?.toString() ?? "0",
                icon: Users,
                color: "text-primary",
              },
              {
                label: "Total Events",
                value: stats?.totalEvents?.toString() ?? "0",
                icon: CalendarDays,
                color: "text-primary",
              },
              {
                label: "Unread Messages",
                value: stats?.unreadMessages?.toString() ?? "0",
                icon: MessageSquare,
                color: "text-destructive",
              },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="hover:shadow-royal transition-shadow">
                  <CardContent className="p-6 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <stat.icon className={`h-6 w-6 ${stat.color}`} />
                    </div>
                    <div>
                      <div className="font-display font-black text-3xl text-foreground">
                        {stat.value}
                      </div>
                      <div className="text-muted-foreground text-sm">
                        {stat.label}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
      </div>

      {/* Messages */}
      <Card>
        <CardHeader>
          <CardTitle className="font-display flex items-center gap-2">
            <Mail className="h-5 w-5 text-primary" />
            Recent Messages
          </CardTitle>
        </CardHeader>
        <CardContent>
          {messagesLoading ? (
            <div className="space-y-3">
              {Array.from({ length: 4 }, (_, i) => i).map((i) => (
                <Skeleton key={`msg-skeleton-${i}`} className="h-14 w-full" />
              ))}
            </div>
          ) : sortedMessages.length === 0 ? (
            <div
              className="text-center py-8 text-muted-foreground"
              data-ocid="admin.messages_empty_state"
            >
              No messages yet.
            </div>
          ) : (
            <div className="space-y-2">
              {sortedMessages.slice(0, 10).map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-start justify-between p-4 rounded-lg border transition-colors ${
                    !msg.isRead
                      ? "bg-secondary/10 border-secondary/30"
                      : "bg-background border-border"
                  }`}
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-sm text-foreground">
                        {msg.name}
                      </span>
                      {!msg.isRead && (
                        <Badge className="bg-secondary text-secondary-foreground text-xs">
                          New
                        </Badge>
                      )}
                    </div>
                    <div className="text-xs text-muted-foreground truncate">
                      {msg.subject} — {msg.email}
                    </div>
                    <div className="text-xs text-muted-foreground line-clamp-1 mt-1">
                      {msg.message}
                    </div>
                  </div>
                  {!msg.isRead && (
                    <button
                      type="button"
                      onClick={() => handleMarkRead(msg.id)}
                      className="ml-3 flex-shrink-0 text-primary hover:text-primary/70 transition-colors"
                      title="Mark as read"
                    >
                      <CheckCircle className="h-5 w-5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
