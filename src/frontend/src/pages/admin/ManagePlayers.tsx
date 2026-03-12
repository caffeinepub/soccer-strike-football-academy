import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  useApprovePlayer,
  usePlayers,
  useRejectPlayer,
} from "@/hooks/useQueries";
import { CheckCircle, Loader2, XCircle } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { PlayerStatus } from "../../backend";

const statusColors: Record<string, string> = {
  pending: "bg-orange-100 text-orange-700",
  approved: "bg-green-100 text-green-700",
  rejected: "bg-red-100 text-red-700",
};

export default function ManagePlayers() {
  const { data: players, isLoading } = usePlayers();
  const approvePlayer = useApprovePlayer();
  const rejectPlayer = useRejectPlayer();
  const [activeTab, setActiveTab] = useState("all");
  const [loadingId, setLoadingId] = useState<string | null>(null);

  const filtered = players
    ? activeTab === "all"
      ? players
      : players.filter((p) => p.status === activeTab)
    : [];

  const handleApprove = async (id: string) => {
    setLoadingId(id);
    try {
      await approvePlayer.mutateAsync(id);
      toast.success("Player approved.");
    } catch {
      toast.error("Failed to approve player.");
    } finally {
      setLoadingId(null);
    }
  };

  const handleReject = async (id: string) => {
    setLoadingId(id);
    try {
      await rejectPlayer.mutateAsync(id);
      toast.success("Player rejected.");
    } catch {
      toast.error("Failed to reject player.");
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-display font-black text-3xl text-foreground">
          Manage Players
        </h1>
        <p className="text-muted-foreground text-sm">
          Review and manage player registrations.
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-4">
        <TabsList>
          {["all", "pending", "approved", "rejected"].map((tab) => (
            <TabsTrigger key={tab} value={tab} className="capitalize">
              {tab === "all"
                ? "All Players"
                : tab.charAt(0).toUpperCase() + tab.slice(1)}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl border border-border bg-card overflow-hidden"
      >
        {isLoading ? (
          <div className="p-6 space-y-3" data-ocid="players.loading_state">
            {Array.from({ length: 5 }, (_, i) => i).map((i) => (
              <Skeleton key={`player-skeleton-${i}`} className="h-12 w-full" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div
            className="p-12 text-center text-muted-foreground"
            data-ocid="players.empty_state"
          >
            <div className="text-4xl mb-3">👥</div>
            <div className="font-semibold">No players found</div>
          </div>
        ) : (
          <div className="overflow-x-auto" data-ocid="players.table">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Position</TableHead>
                  <TableHead>Age</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Join Date</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((player, i) => (
                  <TableRow key={player.id} data-ocid={`players.item.${i + 1}`}>
                    <TableCell className="font-medium">{player.name}</TableCell>
                    <TableCell className="text-muted-foreground text-sm">
                      {player.email}
                    </TableCell>
                    <TableCell className="capitalize">
                      {player.position}
                    </TableCell>
                    <TableCell>{player.age.toString()}</TableCell>
                    <TableCell>
                      <Badge
                        className={`text-xs capitalize ${statusColors[player.status] || ""}`}
                      >
                        {player.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {new Date(player.joinDate).toLocaleDateString()}
                    </TableCell>
                    <TableCell className="text-right">
                      {player.status === PlayerStatus.pending && (
                        <div className="flex justify-end gap-2">
                          <Button
                            size="sm"
                            onClick={() => handleApprove(player.id)}
                            disabled={loadingId === player.id}
                            data-ocid={`players.approve_button.${i + 1}`}
                            className="bg-green-600 hover:bg-green-700 text-white h-8 px-3"
                          >
                            {loadingId === player.id ? (
                              <Loader2 className="h-3 w-3 animate-spin" />
                            ) : (
                              <>
                                <CheckCircle className="h-3 w-3 mr-1" /> Approve
                              </>
                            )}
                          </Button>
                          <Button
                            size="sm"
                            onClick={() => handleReject(player.id)}
                            disabled={loadingId === player.id}
                            data-ocid={`players.reject_button.${i + 1}`}
                            className="bg-destructive hover:bg-destructive/90 text-destructive-foreground h-8 px-3"
                          >
                            <XCircle className="h-3 w-3 mr-1" /> Reject
                          </Button>
                        </div>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </motion.div>
    </div>
  );
}
