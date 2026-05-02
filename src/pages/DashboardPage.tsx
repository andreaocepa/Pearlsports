import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import { 
  LayoutDashboard, 
  FileText, 
  Users, 
  Settings, 
  LogOut, 
  BarChart3, 
  PlusCircle,
  Clock
} from 'lucide-react';
import { toast } from 'react-hot-toast';

export function DashboardPage() {
  const [user, setUser] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(true);
  const navigate = useNavigate();

  React.useEffect(() => {
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        navigate('/login');
      } else {
        setUser(user);
      }
      setLoading(false);
    };

    checkUser();
  }, [navigate]);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    toast.success('Signed out');
    navigate('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-off-white">
        <div className="w-8 h-8 border-4 border-pearl-red border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-off-white flex">
      {/* Sidebar */}
      <aside className="w-64 bg-night-black text-white shrink-0 hidden md:flex flex-col">
        <div className="p-6 border-b border-white/5">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-pearl-red" />
            <span className="font-bold tracking-tight">Pearlsport</span>
          </Link>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <Link to="/dashboard" className="flex items-center gap-3 px-4 py-2.5 bg-pearl-red text-white rounded-lg text-sm font-medium">
            <LayoutDashboard className="w-4 h-4" />
            <span>Overview</span>
          </Link>
          <a href="#" className="flex items-center gap-3 px-4 py-2.5 text-white/60 hover:text-white hover:bg-white/5 rounded-lg text-sm font-medium transition-all">
            <FileText className="w-4 h-4" />
            <span>Articles</span>
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-2.5 text-white/60 hover:text-white hover:bg-white/5 rounded-lg text-sm font-medium transition-all">
            <Users className="w-4 h-4" />
            <span>Staff</span>
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-2.5 text-white/60 hover:text-white hover:bg-white/5 rounded-lg text-sm font-medium transition-all">
            <BarChart3 className="w-4 h-4" />
            <span>Analytics</span>
          </a>
        </nav>

        <div className="p-4 border-t border-white/5">
          <button 
            onClick={handleSignOut}
            className="w-full flex items-center gap-3 px-4 py-2.5 text-white/40 hover:text-pearl-red transition-colors text-sm font-medium"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <header className="bg-white h-16 border-b border-gray-200 flex items-center justify-between px-8">
          <h1 className="text-sm font-bold uppercase tracking-wider text-night-black">Dashboard Overview</h1>
          <div className="flex items-center gap-4">
            <span className="text-xs text-muted-grey font-medium">{user?.email}</span>
            <div className="w-8 h-8 rounded-full bg-gray-100 border border-gray-200" />
          </div>
        </header>

        <div className="p-8 space-y-8">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
               <div className="absolute top-0 right-0 p-3 text-pearl-red/10">
                 <FileText className="w-12 h-12" />
               </div>
               <p className="text-[10px] font-bold uppercase tracking-widest text-muted-grey mb-1">Total Articles</p>
               <h2 className="text-3xl font-bold">124</h2>
               <p className="text-xs text-green-600 font-medium mt-2">+12 this week</p>
            </div>
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
               <div className="absolute top-0 right-0 p-3 text-pearl-red/10">
                 <Users className="w-12 h-12" />
               </div>
               <p className="text-[10px] font-bold uppercase tracking-widest text-muted-grey mb-1">Active Readers</p>
               <h2 className="text-3xl font-bold">8.6k</h2>
               <p className="text-xs text-green-600 font-medium mt-2">+5% from yesterday</p>
            </div>
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
               <div className="absolute top-0 right-0 p-3 text-pearl-red/10">
                 <Clock className="w-12 h-12" />
               </div>
               <p className="text-[10px] font-bold uppercase tracking-widest text-muted-grey mb-1">Average Read Time</p>
               <h2 className="text-3xl font-bold">4m 20s</h2>
               <p className="text-xs text-muted-grey font-medium mt-2">Consistent performance</p>
            </div>
          </div>

          {/* Recent Activity */}
          <section className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-sm font-bold uppercase tracking-wider text-night-black">Recent Activity</h3>
              <button className="flex items-center gap-2 bg-night-black text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-neutral-800 transition-colors">
                <PlusCircle className="w-4 h-4" />
                <span>New Article</span>
              </button>
            </div>
            <div className="divide-y divide-gray-100">
              {[1, 2, 3].map((i) => (
                <div key={i} className="p-4 flex items-center gap-4 hover:bg-off-white transition-colors cursor-pointer group">
                  <div className="w-12 h-12 rounded bg-gray-100 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-night-black truncate group-hover:text-pearl-red transition-colors">
                      {i === 1 ? 'Lira FC Clinches Dramatic Win' : i === 2 ? 'Lango Regional Athletics Championships' : 'Boxing Showdown in Gulu'}
                    </h4>
                    <p className="text-xs text-muted-grey mt-0.5">Published by Staff Editor · 2 hours ago</p>
                  </div>
                  <div className="px-3 py-1 bg-green-100 text-green-700 text-[10px] font-bold rounded-full">
                    PUBLISHED
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
