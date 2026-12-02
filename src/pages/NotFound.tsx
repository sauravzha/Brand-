import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <main className="flex-1 flex items-center justify-center py-28">
        <div className="container px-4 text-center max-w-lg mx-auto space-y-6">
          <p className="font-mono text-7xl sm:text-8xl font-bold text-primary tabular-nums">404</p>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-display text-foreground">
            Page not found
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            The route <code className="font-mono text-foreground">{location.pathname}</code> does not exist. Return to the main studio page to continue.
          </p>
          <div className="pt-2">
            <Link to="/">
              <Button className="btn-studio-primary h-11 px-6 rounded-xl text-sm">
                <Home className="mr-2 w-4 h-4" />
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default NotFound;
