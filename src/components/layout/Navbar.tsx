import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Search, Menu, X, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="bg-night-black h-14 w-full flex items-center sticky top-0 z-50 px-6 border-b border-pearl-red/20 shrink-0" id="main-nav">
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-2 group" id="nav-logo">
            <div className="w-3 h-3 rounded-full bg-pearl-red" />
            <span className="text-white font-bold text-lg tracking-tight">Pearlsport</span>
          </Link>
          
          <div className="hidden md:flex gap-6 text-[13px] font-medium uppercase tracking-normal">
            <NavLink to="/" className={({ isActive }) => cn("transition-colors transition-colors", isActive ? "text-pearl-red" : "text-white/80 hover:text-white")}>Home</NavLink>
            <button className="text-white/80 hover:text-white flex items-center gap-1">Football</button>
            <button className="text-white/80 hover:text-white flex items-center gap-1">Sports</button>
            <NavLink to="/fixtures" className={({ isActive }) => cn("transition-colors", isActive ? "text-pearl-red" : "text-white/80 hover:text-white")}>Fixtures</NavLink>
            <NavLink to="/results" className={({ isActive }) => cn("transition-colors", isActive ? "text-pearl-red" : "text-white/80 hover:text-white")}>Results</NavLink>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white transition-colors" id="search-toggle">
            <Search className="w-4 h-4" />
          </button>
          <Link to="/login" className="bg-pearl-red text-white text-[11px] font-bold uppercase tracking-wider px-4 py-1.5 rounded-sm hover:bg-deep-red transition-colors">
            Dashboard
          </Link>
          
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white p-1" id="mobile-menu-toggle">
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-night-black border-t border-white/10 py-4 px-4 space-y-4" id="mobile-menu">
          <Link to="/" className="block text-xs font-medium uppercase tracking-wider" onClick={() => setIsOpen(false)}>Home</Link>
          <Link to="/football" className="block text-xs font-medium uppercase tracking-wider" onClick={() => setIsOpen(false)}>Football</Link>
          <Link to="/fixtures" className="block text-xs font-medium uppercase tracking-wider" onClick={() => setIsOpen(false)}>Fixtures</Link>
          <Link to="/results" className="block text-xs font-medium uppercase tracking-wider" onClick={() => setIsOpen(false)}>Results</Link>
        </div>
      )}
    </nav>
  );
}
