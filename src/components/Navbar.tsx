import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Trophy, User, Shield, LogOut } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

const Navbar = () => {
  const { user, isAdmin, signOut, loading } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate("/"); // logout success -> home page
    } catch (error) {
      console.error("Error during sign out:", error);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <Trophy className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              ProKabadi
            </span>
          </Link>

          <div className="flex items-center space-x-4">
            {/* Prediction button - visible always */}
            <a
              href="https://vmanikandan1142-prokabadi-final-app-qz4t2d.streamlit.app/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="outline">Prediction</Button>
            </a>

            {!loading && (
              <>
                {user ? (
                  <>
                    {/* Teams button => visible for both user & admin */}
                    <Link to="/teams">
                      <Button variant="ghost">Teams</Button>
                    </Link>

                    {isAdmin && (
                      <Link to="/admin/dashboard">
                        <Button variant="outline" className="gap-2">
                          <Shield className="h-4 w-4" />
                          Admin Dashboard
                        </Button>
                      </Link>
                    )}

                    <Button
                      onClick={handleSignOut}
                      variant="outline"
                      className="gap-2"
                    >
                      <LogOut className="h-4 w-4" />
                      Sign Out
                    </Button>
                  </>
                ) : (
                  <>
                    <Link to="/login">
                      <Button variant="outline" className="gap-2">
                        <User className="h-4 w-4" />
                        User Login
                      </Button>
                    </Link>
                    <Link to="/admin/login">
                      <Button className="gap-2">
                        <Shield className="h-4 w-4" />
                        Admin
                      </Button>
                    </Link>
                  </>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
