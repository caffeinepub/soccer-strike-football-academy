import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useInternetIdentity } from "@/hooks/useInternetIdentity";
import { useIsAdmin } from "@/hooks/useQueries";
import { useNavigate } from "@tanstack/react-router";
import { Loader2, Shield } from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";

export default function Login() {
  const navigate = useNavigate();
  const { identity, login, isLoggingIn, isLoginSuccess } =
    useInternetIdentity();
  const isAuthenticated = !!identity;
  const { data: isAdmin } = useIsAdmin();

  useEffect(() => {
    if (isAuthenticated && isLoginSuccess) {
      if (isAdmin) {
        navigate({ to: "/admin" });
      } else {
        navigate({ to: "/" });
      }
    }
  }, [isAuthenticated, isLoginSuccess, isAdmin, navigate]);

  return (
    <div className="min-h-screen bg-muted flex items-center justify-center py-16">
      <div className="container mx-auto px-4 max-w-md">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="shadow-royal">
            <CardContent className="p-8 text-center">
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <Shield className="h-10 w-10 text-primary" />
              </div>
              <Badge className="bg-primary/10 text-primary mb-4">
                Secure Login
              </Badge>
              <h1 className="font-display font-black text-3xl text-foreground mb-3">
                Welcome Back
              </h1>
              <p className="text-muted-foreground text-sm mb-8 leading-relaxed">
                Soccer Strike uses <strong>Internet Identity</strong> for
                secure, passwordless authentication. No username or password
                required.
              </p>

              {isAuthenticated ? (
                <div data-ocid="login.success_state">
                  <div className="text-green-600 font-semibold mb-4">
                    ✅ You're already logged in!
                  </div>
                  <Button
                    onClick={() => navigate({ to: "/" })}
                    className="w-full bg-primary text-primary-foreground"
                  >
                    Go to Home
                  </Button>
                </div>
              ) : (
                <Button
                  onClick={login}
                  disabled={isLoggingIn}
                  size="lg"
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-bold"
                  data-ocid="login.submit_button"
                >
                  {isLoggingIn ? (
                    <>
                      <Loader2 className="h-5 w-5 mr-2 animate-spin" />{" "}
                      Connecting...
                    </>
                  ) : (
                    "Login with Internet Identity"
                  )}
                </Button>
              )}

              <div className="mt-6 p-4 bg-muted rounded-lg text-left">
                <h4 className="font-semibold text-sm text-foreground mb-2">
                  🔒 What is Internet Identity?
                </h4>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li>• Passwordless, secure authentication</li>
                  <li>• No personal data stored on-chain</li>
                  <li>• Works via device biometrics or security keys</li>
                  <li>• Part of the Internet Computer ecosystem</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
