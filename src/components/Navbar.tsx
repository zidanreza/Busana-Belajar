import { Link, useLocation } from "react-router-dom";
import { BookOpen, Upload, FileText, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const location = useLocation();
  
  const isActive = (path: string) => location.pathname === path;
  
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center space-x-2">
          <img 
            src="/Frame 36 (1).png"     
            alt="Logo"
            className="h-10 w-13 object-cover"
          />
          <span className="font-bold text-xl">Busana Belajar</span>
        </Link>

        
        <div className="flex items-center gap-2">
          <Button
            variant={isActive("/") ? "default" : "ghost"}
            size="sm"
            asChild
          >
            <Link to="/" className="flex items-center gap-2">
              <Home className="h-4 w-4" />
              <span className="hidden sm:inline">Beranda</span>
            </Link>
          </Button>
          
          <Button
            variant={isActive("/materi") ? "default" : "ghost"}
            size="sm"
            asChild
          >
            <Link to="/materi" className="flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              <span className="hidden sm:inline">Materi</span>
            </Link>
          </Button>
          
          <Button
            variant={isActive("/upload") ? "default" : "ghost"}
            size="sm"
            asChild
          >
            <Link to="/upload" className="flex items-center gap-2">
              <Upload className="h-4 w-4" />
              <span className="hidden sm:inline">Upload</span>
            </Link>
          </Button>
          
          <Button
            variant={isActive("/laporan") ? "default" : "ghost"}
            size="sm"
            asChild
          >
            <Link to="/laporan" className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              <span className="hidden sm:inline">Laporan</span>
            </Link>
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
