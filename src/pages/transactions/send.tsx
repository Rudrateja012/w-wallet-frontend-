import { userApi } from "@/api/user.api";
import { SendMoneyForm } from "@/components/transactions/send-money-form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuthStore } from "@/store/auth-store";
import type { User } from "@/types/api.types";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { ArrowRight, Send, Users } from "lucide-react";
import { useState } from "react";

export default function SendMoneyPage() {
  const { user } = useAuthStore();
  const [selectedUpiId, setSelectedUpiId] = useState<string>("");

  // Fetch all users
  const { data: allUsersResponse, isLoading: isLoadingUsers } = useQuery({
    queryKey: ["allUsers"],
    queryFn: () => userApi.getAllUsers(),
  });

  const allUsers =
    allUsersResponse?.data?.filter((u) => u.upiId !== user?.upiId) || [];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-2 md:gap-3">
          <div className="flex h-8 w-8 md:h-10 md:w-10 items-center justify-center rounded-xl bg-primary/10">
            <Send className="h-5 w-5 md:h-6 md:w-6 text-primary" />
          </div>
          Send Money
        </h1>
        <p className="text-xs md:text-sm text-muted-foreground mt-1">
          Transfer money instantly to anyone with UPI
        </p>
      </motion.div>

      <div className="grid gap-4 md:gap-6 lg:grid-cols-2">
        {/* Send Money Form */}
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Send className="h-5 w-5" />
                New Transfer
              </CardTitle>
              <CardDescription>
                Enter recipient details and amount
              </CardDescription>
            </CardHeader>
            <CardContent>
              <SendMoneyForm selectedUpiId={selectedUpiId} />
            </CardContent>
          </Card>
        </motion.div>

        {/* All Users */}
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                All Users
              </CardTitle>
              <CardDescription>
                Quick access to send money to any user
              </CardDescription>
            </CardHeader>
            <CardContent className="max-h-[400px] overflow-y-auto">
              {isLoadingUsers ? (
                <div className="space-y-3">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <Skeleton className="h-10 w-10 rounded-full" />
                      <div className="flex-1">
                        <Skeleton className="h-4 w-32 mb-1" />
                        <Skeleton className="h-3 w-24" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : allUsers.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-8 text-center">
                  <div className="rounded-full bg-muted p-4 mb-3">
                    <Users className="h-6 w-6 text-muted-foreground" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    No users available
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {allUsers.map((u: User) => (
                    <div
                      key={u.id}
                      className={`flex items-center gap-3 rounded-lg border p-3 hover:bg-muted/50 transition-colors cursor-pointer group ${selectedUpiId === u.upiId ? "bg-primary/10 border-primary" : ""}`}
                      onClick={() => setSelectedUpiId(u.upiId)}
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold">
                        {u.name.charAt(0).toUpperCase()}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate" title={u.name}>
                          {u.name}
                        </p>
                        <p
                          className="text-xs text-muted-foreground truncate"
                          title={u.upiId}
                        >
                          {u.upiId}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {u.phoneNumber}
                        </p>
                      </div>
                      <ArrowRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}
